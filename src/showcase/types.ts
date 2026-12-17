import type { Component } from 'vue'

export type CategoryId = 'basics' | 'forms' | 'display' | 'overlays' | 'conversation'

export interface CatalogEntry {
  name: string
  title: string
  dependencies: string[]
  registryDependencies: string[]
  fileCount: number
}

export interface CategoryMeta {
  id: CategoryId
  label: string
  en: string
  description: string
}

export interface ShowcaseMeta {
  /** 全局序号，与官网 registry 的字母顺序一致：01 ~ 68 */
  index: number
  /** 目录名，也是组件源码目录名：src/components/ui/<name> */
  name: string
  /** 官网展示标题，如 "Alert Dialog" */
  title: string
  /** 中文外观说明，一句话说清它是什么、有什么特点 */
  description: string
  category: CategoryId
  dependencies: string[]
  registryDependencies: string[]
  fileCount: number
  /** 是否在双列网格中占满整行 */
  wide: boolean
}

export interface ShowcaseItem extends ShowcaseMeta {
  demo: Component
}
