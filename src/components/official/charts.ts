import type { Component, PropType, VNode } from 'vue'
import { defineComponent, Fragment, h, onBeforeUnmount, onMounted, ref } from 'vue'

/**
 * 轻量图表兼容层：官方 /create 预览卡片从 @unovis/vue 引入 VisXYContainer / VisGroupedBar / VisDonut 等。
 * 本项目不安装 Unovis（会连带 three / leaflet / maplibre-gl，体积过大），这里用原生 SVG 实现卡片实际用到的子集：
 * 分组柱状图、堆叠柱状图、面积图、折线图、X 轴刻度、环形图。
 * 卡片模板保持官网原样，只把 import 指向这里。
 */

function getProp(p: Record<string, any> | null | undefined, ...keys: string[]) {
  if (!p) return undefined
  for (const key of keys) {
    if (p[key] !== undefined) return p[key]
  }
  return undefined
}

function flattenVNodes(nodes: VNode[]): VNode[] {
  const out: VNode[] = []
  for (const node of nodes) {
    if (node.type === Fragment && Array.isArray(node.children))
      out.push(...flattenVNodes(node.children as VNode[]))
    else
      out.push(node)
  }
  return out
}

function vnodeName(vnode: VNode) {
  const type = vnode.type as any
  return type?.name ?? type?.__name ?? ''
}

function useElementSize() {
  const el = ref<HTMLElement | null>(null)
  const width = ref(320)
  const height = ref(160)
  let observer: ResizeObserver | null = null

  onMounted(() => {
    const target = el.value
    if (!target) return
    const update = () => {
      const rect = target.getBoundingClientRect()
      if (rect.width > 0) width.value = Math.max(40, Math.round(rect.width))
      if (rect.height > 0) height.value = Math.max(24, Math.round(rect.height))
    }
    update()
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(update)
      observer.observe(target)
    }
  })

  onBeforeUnmount(() => observer?.disconnect())

  return { el, width, height }
}

function renderXAxis(
  axisProps: Record<string, any>,
  labels: { x: number, value: unknown, index: number }[],
  width: number,
  height: number,
) {
  const tickFormat = getProp(axisProps, 'tickFormat', 'tick-format') as ((value: any, index: number) => string) | undefined
  const numTicks = Number(getProp(axisProps, 'numTicks', 'num-ticks') ?? 0)
  const n = labels.length
  if (!n) return []
  const count = numTicks > 0 ? Math.min(numTicks, n) : n
  const ticks: VNode[] = []
  for (let k = 0; k < count; k++) {
    const index = count > 1 ? Math.round((k * (n - 1)) / (count - 1)) : 0
    const point = labels[index]
    if (!point) continue
    const raw = tickFormat ? tickFormat(point.value, index) : point.value
    const text = raw == null ? '' : String(raw)
    if (!text) continue
    ticks.push(h('text', {
      x: Math.min(width - 12, Math.max(12, point.x)),
      y: height - 3,
      'text-anchor': 'middle',
      'font-size': 10,
      'fill': 'var(--muted-foreground)',
    }, text))
  }
  return ticks
}

export const VisXYContainer = defineComponent({
  name: 'VisXYContainer',
  props: {
    data: { type: Array as PropType<any[]>, default: () => [] },
    margin: { type: Object as PropType<Record<string, number>>, default: () => ({}) },
  },
  setup(props, { slots }) {
    const { el, width, height } = useElementSize()

    return () => {
      const w = width.value
      const boxH = height.value
      const data = props.data ?? []
      const nodes = flattenVNodes(slots.default?.() ?? [])

      const barProps = nodes.find(n => vnodeName(n) === 'VisGroupedBar')?.props ?? null
      const stackedProps = nodes.find(n => vnodeName(n) === 'VisStackedBar')?.props ?? null
      const areaNodes = nodes.filter(n => vnodeName(n) === 'VisArea')
      const lineNodes = nodes.filter(n => vnodeName(n) === 'VisLine')
      const axisProps = nodes.find(n => vnodeName(n) === 'VisAxis')?.props ?? null

      const margin = props.margin ?? {}
      const hasAxis = !!axisProps && getProp(axisProps, 'type') === 'x'
      const left = (margin.left ?? 0) + (barProps || stackedProps ? 2 : 0)
      const right = (margin.right ?? 0) + (barProps || stackedProps ? 2 : 0)
      const top = Math.max(margin.top ?? 0, 2)
      const bottomInset = hasAxis ? 18 : (margin.bottom ?? 0)
      const x0 = left
      const x1 = Math.max(left + 10, w - right)
      const y0 = top
      const y1 = Math.max(top + 10, boxH - bottomInset)

      const children: VNode[] = []
      const axisLabels: { x: number, value: unknown, index: number }[] = []
      const n = data.length

      if (barProps && n > 0) {
        const yFns = ((getProp(barProps, 'y') ?? []) as Array<(d: any, i: number) => number>)
        const colors = ((getProp(barProps, 'color') ?? []) as string[])
        const xFn = getProp(barProps, 'x') as ((d: any, i: number) => unknown) | undefined
        const rounded = Number(getProp(barProps, 'roundedCorners', 'rounded-corners') ?? 0)
        const barPadding = Number(getProp(barProps, 'barPadding', 'bar-padding') ?? 0.15)
        const values = data.map((d, i) => yFns.map(fn => Number(fn(d, i)) || 0))
        const max = Math.max(1, ...values.flat())
        const slotW = (x1 - x0) / n
        const groupW = slotW * (1 - Math.min(0.8, Math.max(0, barPadding)))
        const barW = groupW / Math.max(1, yFns.length)

        for (let i = 0; i < n; i++) {
          const groupX = x0 + i * slotW + (slotW - groupW) / 2
          for (let j = 0; j < yFns.length; j++) {
            const value = values[i]?.[j] ?? 0
            const barH = Math.max(0, (value / max) * (y1 - y0))
            const barX = groupX + j * barW
            children.push(h('rect', {
              x: barX + 0.5,
              y: y1 - barH,
              width: Math.max(1, barW - 1),
              height: barH,
              rx: Math.min(rounded, barW / 2, barH / 2 || rounded),
              fill: colors[j % Math.max(1, colors.length)] ?? 'var(--chart-2)',
            }))
          }
          axisLabels.push({
            x: x0 + i * slotW + slotW / 2,
            value: xFn ? xFn(data[i], i) : i,
            index: i,
          })
        }
      }

      if (stackedProps && n > 0) {
        const yFns = ((getProp(stackedProps, 'y') ?? []) as Array<(d: any, i: number) => number>)
        const colors = ((getProp(stackedProps, 'color') ?? []) as string[])
        const xFn = getProp(stackedProps, 'x') as ((d: any, i: number) => unknown) | undefined
        const fixedBarW = Number(getProp(stackedProps, 'barWidth', 'bar-width') ?? 0)
        const totals = data.map((d, i) => yFns.reduce((sum, fn) => sum + (Number(fn(d, i)) || 0), 0))
        const max = Math.max(1, ...totals)
        const slotW = (x1 - x0) / n
        const barW = fixedBarW > 0 ? Math.min(fixedBarW, slotW * 0.8) : slotW * 0.5

        for (let i = 0; i < n; i++) {
          const barX = x0 + i * slotW + (slotW - barW) / 2
          let stacked = 0
          for (let j = 0; j < yFns.length; j++) {
            const value = Number(yFns[j]!(data[i], i)) || 0
            const barH = (value / max) * (y1 - y0)
            children.push(h('rect', {
              x: barX,
              y: y1 - stacked - barH,
              width: barW,
              height: Math.max(0, barH),
              rx: Math.min(3, barW / 2),
              fill: colors[j % Math.max(1, colors.length)] ?? 'var(--chart-2)',
            }))
            stacked += barH
          }
          axisLabels.push({
            x: x0 + i * slotW + slotW / 2,
            value: xFn ? xFn(data[i], i) : i,
            index: i,
          })
        }
      }

      const seriesNodes = [...areaNodes, ...lineNodes]
      if (seriesNodes.length > 0 && n > 0) {
        const firstProps = seriesNodes[0]!.props ?? {}
        const xFn = getProp(firstProps, 'x') as ((d: any, i: number) => unknown) | undefined
        const allSeries = seriesNodes.map((node) => {
          const p = node.props ?? {}
          const yFn = getProp(p, 'y') as (d: any, i: number) => number
          return {
            kind: vnodeName(node),
            p,
            values: data.map((d, i) => Number(yFn(d, i)) || 0),
          }
        })
        const flat = allSeries.flatMap(s => s.values)
        const yMin = Math.min(...flat)
        const yMax = Math.max(...flat)
        const pad = (yMax - yMin) * 0.12 || 1
        const domainMin = yMin - pad
        const domainMax = yMax + pad
        const xRaw = data.map((d, i) => (xFn ? xFn(d, i) : i))
        const numericX = xRaw.every(v => typeof v === 'number')
        const xMin = numericX ? Math.min(...(xRaw as number[])) : 0
        const xMax = numericX ? Math.max(...(xRaw as number[])) : Math.max(1, n - 1)
        const toX = (i: number) => {
          if (numericX && xMax > xMin)
            return x0 + (((xRaw[i] as number) - xMin) / (xMax - xMin)) * (x1 - x0)
          return n > 1 ? x0 + (i / (n - 1)) * (x1 - x0) : (x0 + x1) / 2
        }
        const toY = (value: number) => y1 - ((value - domainMin) / (domainMax - domainMin)) * (y1 - y0)

        for (const series of allSeries) {
          const points = series.values.map((v, i) => ({ x: toX(i), y: toY(v) }))
          const color = String(getProp(series.p, 'color') ?? 'var(--chart-2)')
          if (series.kind === 'VisArea') {
            const opacity = Number(getProp(series.p, 'opacity') ?? 0.25)
            const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(' ')
            children.push(h('path', {
              d: `${line} L${points[points.length - 1]!.x.toFixed(2)} ${y1} L${points[0]!.x.toFixed(2)} ${y1} Z`,
              fill: color,
              'fill-opacity': opacity,
            }))
          }
          else {
            const lineWidth = Number(getProp(series.p, 'lineWidth', 'line-width') ?? 2)
            children.push(h('polyline', {
              points: points.map(p => `${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(' '),
              fill: 'none',
              stroke: color,
              'stroke-width': lineWidth,
              'stroke-linecap': 'round',
              'stroke-linejoin': 'round',
            }))
          }
        }
        for (let i = 0; i < n; i++) {
          axisLabels.push({ x: toX(i), value: xRaw[i], index: i })
        }
      }

      if (hasAxis && axisProps)
        children.push(...renderXAxis(axisProps, axisLabels, w, boxH))

      return h('div', {
        ref: el,
        class: 'relative h-full w-full min-h-0',
        'data-vis-xy-container': '',
      }, [
        h('svg', {
          viewBox: `0 0 ${w} ${boxH}`,
          width: '100%',
          height: '100%',
          class: 'block size-full overflow-visible',
          role: 'img',
          'aria-hidden': 'true',
        }, children),
      ])
    }
  },
})

export const VisGroupedBar = defineComponent({ name: 'VisGroupedBar', setup: () => () => null })
export const VisStackedBar = defineComponent({ name: 'VisStackedBar', setup: () => () => null })
export const VisArea = defineComponent({ name: 'VisArea', setup: () => () => null })
export const VisLine = defineComponent({ name: 'VisLine', setup: () => () => null })
export const VisAxis = defineComponent({ name: 'VisAxis', setup: () => () => null })
export const ChartTooltip = defineComponent({ name: 'ChartTooltip', setup: () => () => null })
export const ChartCrosshair = defineComponent({ name: 'ChartCrosshair', setup: () => () => null })

export const VisDonut = defineComponent({ name: 'VisDonut', setup: () => () => null })

export const VisSingleContainer = defineComponent({
  name: 'VisSingleContainer',
  props: {
    data: { type: Array as PropType<any[]>, default: () => [] },
    margin: { type: Object as PropType<Record<string, number>>, default: () => ({}) },
  },
  setup(props, { slots }) {
    const { el, width, height } = useElementSize()

    return () => {
      const w = width.value
      const boxH = height.value
      const data = props.data ?? []
      const nodes = flattenVNodes(slots.default?.() ?? [])
      const donutProps = nodes.find(n => vnodeName(n) === 'VisDonut')?.props ?? null
      const margin = props.margin ?? {}
      const cx = w / 2
      const cy = boxH / 2
      const inset = Math.max(margin.top ?? 0, margin.bottom ?? 0, 4)
      const outerRadius = Math.max(12, Math.min(w, boxH) / 2 - inset)
      const arcWidth = Number(getProp(donutProps, 'arcWidth', 'arc-width') ?? 20)
      const radius = Math.max(6, outerRadius - arcWidth / 2)
      const circumference = 2 * Math.PI * radius
      const valueFn = (getProp(donutProps, 'value') ?? ((d: any) => d.value)) as (d: any, i: number) => number
      const colorProp = getProp(donutProps, 'color')
      const values = data.map((d, i) => Math.max(0, Number(valueFn(d, i)) || 0))
      const total = values.reduce((sum, v) => sum + v, 0) || 1

      const children: VNode[] = []
      if (donutProps) {
        let offset = 0
        const segments = values.length
        const gap = segments > 1 ? 2 : 0
        for (let i = 0; i < segments; i++) {
          const fraction = values[i]! / total
          const length = Math.max(0, fraction * circumference - gap)
          const color = typeof colorProp === 'function'
            ? String(colorProp(data[i], i))
            : Array.isArray(colorProp)
              ? String(colorProp[i % colorProp.length])
              : 'var(--chart-2)'
          children.push(h('circle', {
            cx,
            cy,
            r: radius,
            fill: 'none',
            stroke: color,
            'stroke-width': arcWidth,
            'stroke-dasharray': `${length} ${circumference - length}`,
            'stroke-dashoffset': -offset * circumference,
            transform: `rotate(-90 ${cx} ${cy})`,
          }))
          offset += fraction
        }
      }

      const centralLabel = getProp(donutProps, 'centralLabel', 'central-label')
      const centralSubLabel = getProp(donutProps, 'centralSubLabel', 'central-sub-label')
      if (centralLabel) {
        children.push(h('text', {
          x: cx,
          y: cy - 2,
          'text-anchor': 'middle',
          'font-size': 24,
          'font-weight': 700,
          'fill': 'var(--foreground)',
        }, String(centralLabel)))
      }
      if (centralSubLabel) {
        children.push(h('text', {
          x: cx,
          y: cy + 18,
          'text-anchor': 'middle',
          'font-size': 11,
          'fill': 'var(--muted-foreground)',
        }, String(centralSubLabel)))
      }

      return h('div', {
        ref: el,
        class: 'relative h-full w-full min-h-0',
        'data-vis-single-container': '',
      }, [
        h('svg', {
          viewBox: `0 0 ${w} ${boxH}`,
          width: '100%',
          height: '100%',
          class: 'block size-full overflow-visible',
          role: 'img',
          'aria-hidden': 'true',
        }, children),
      ])
    }
  },
})

/** 与 @unovis/ts 的 Donut.selectors 对齐，官方卡片里只用来当 ChartTooltip 的触发键。 */
export const Donut = { selectors: { segment: 'segment' } }

/** 官方卡片用它生成 tooltip HTML 模板；本兼容层没有 hover tooltip，返回空字符串即可。 */
export function componentToString(_config: unknown, _component: Component, _props?: unknown): string {
  return ''
}
