<script setup lang="ts">
import { FileCode2Icon } from '@lucide/vue'
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from '@/components/ui/code-block'

const code = `<script setup lang="ts">
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
<\/script>

<template>
  <Accordion type="single" collapsible class="w-full max-w-md">
    <AccordionItem value="nova">
      <AccordionTrigger>Nova 有什么特别？</AccordionTrigger>
      <AccordionContent>
        更紧凑的尺寸、柔和的中性色，以及统一的圆角推导。
      </AccordionContent>
    </AccordionItem>
  </Accordion>
</template>
`
</script>

<template>
  <div class="flex w-full max-w-2xl flex-col items-center gap-3">
    <CodeBlock class="bg-background/85 w-full shadow-xs" size="sm">
      <CodeBlockHeader class="border-b border-border/70 bg-muted/25 pb-2.5">
        <CodeBlockTitle class="flex items-center gap-1.5 font-mono text-xs">
          <FileCode2Icon class="text-muted-foreground size-3.5" />
          AccordionDemo.vue
        </CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton :value="code" aria-label="复制示例代码" />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent line-numbers class="max-h-[320px] text-xs leading-relaxed">
        {{ code }}
      </CodeBlockContent>
    </CodeBlock>

    <p class="text-muted-foreground text-center text-xs leading-relaxed">
      带标题栏、行号与复制按钮的代码块。鼠标移入代码块，右上角的复制按钮才会显现；
      点击后会变成对勾并给出复制结果。
    </p>
  </div>
</template>
