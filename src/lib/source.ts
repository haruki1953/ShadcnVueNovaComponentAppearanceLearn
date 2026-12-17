export interface SourceFile {
  /** 文件名，例如 Accordion.vue、index.ts */
  name: string
  /** 原始源码文本 */
  content: string
}

/**
 * 懒加载式读取 src/components/ui 下的源码。
 * Vite 会为每个文件生成独立的 raw 模块，只有点击「查看源码」时才真正加载，不进入首屏包。
 */
const rawModules = import.meta.glob<string>('/src/components/ui/*/*.{vue,ts}', {
  query: '?raw',
  import: 'default',
})

const sourceCache = new Map<string, Promise<SourceFile[]>>()

export function loadComponentSources(name: string): Promise<SourceFile[]> {
  const cached = sourceCache.get(name)
  if (cached) return cached

  const prefix = `/src/components/ui/${name}/`
  const task = Promise.all(
    Object.entries(rawModules)
      .filter(([path]) => path.startsWith(prefix))
      .map(async ([path, loader]) => ({
        name: path.slice(prefix.length),
        content: await loader(),
      })),
  ).then((files) => {
    // index.ts 放最后，打开面板时先看组件实现
    return files.sort((a, b) => {
      const aIndex = a.name === 'index.ts' ? 1 : 0
      const bIndex = b.name === 'index.ts' ? 1 : 0
      return aIndex - bIndex || a.name.localeCompare(b.name)
    })
  })

  sourceCache.set(name, task)
  return task
}
