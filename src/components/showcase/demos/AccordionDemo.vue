<script setup lang="ts">
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
</script>

<template>
  <Accordion type="single" collapsible default-value="nova" class="w-full max-w-md">
    <AccordionItem value="nova">
      <AccordionTrigger>Nova 和 new-york 风格有什么区别？</AccordionTrigger>
      <AccordionContent>
        Nova 整体更紧凑：默认按钮高度是 32px，卡片用 <code class="font-mono">ring-1 ring-foreground/10</code> 代替普通边框，
        危险操作则使用淡红色底，而不是实心红。
      </AccordionContent>
    </AccordionItem>
    <AccordionItem value="radius">
      <AccordionTrigger>圆角是怎么推导出来的？</AccordionTrigger>
      <AccordionContent>
        主题里只定义一个基准 <code class="font-mono">--radius: 0.625rem</code>，其余 sm / md / lg / xl 都由它按比例计算，
        因此改一个变量就能整体调整圆润程度。
      </AccordionContent>
    </AccordionItem>
    <AccordionItem value="base">
      <AccordionTrigger>为什么依赖里经常出现 reka-ui？</AccordionTrigger>
      <AccordionContent>
        shadcn-vue 并不重写交互逻辑：焦点管理、键盘导航、无障碍属性都交给 Reka UI，
        组件源码只负责把这些原语组合成 Nova 的视觉样式。
      </AccordionContent>
    </AccordionItem>
  </Accordion>
</template>
