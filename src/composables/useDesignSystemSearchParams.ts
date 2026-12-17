import { ref } from 'vue'

/**
 * 官方预览页用 URL 查询参数切换风格 / 图标库 / 字体。
 * 本项目的「官方精选」页固定展示 Nova + Lucide + Geist，所以这里返回稳定的 ref 作为兼容层，
 * 让从官网原样搬来的卡片源码（如 isRounded、StyleOverview）不用改逻辑。
 */
const style = ref('nova')
const iconLibrary = ref('lucide')
const font = ref('geist')
const fontHeading = ref('inherit')

export function useDesignSystemSearchParams(_mode?: string) {
  return { style, iconLibrary, font, fontHeading }
}
