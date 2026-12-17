<script setup lang="ts">
import {
  Bubble,
  BubbleContent,
  BubbleGroup,
  BubbleReactions,
} from '@/components/ui/bubble'
</script>

<template>
  <div class="flex w-full max-w-md flex-col items-center gap-4">
    <div class="flex w-full max-w-sm flex-col gap-3">
      <Bubble variant="default" align="end" class="mb-3">
        <BubbleContent>32px，比 new-york 小一号，整页看起来更紧凑。</BubbleContent>
        <BubbleReactions side="bottom" align="end" role="img" aria-label="有 2 个人点了赞">
          <span>👍</span>
          <span class="text-muted-foreground font-mono text-[10px]">2</span>
        </BubbleReactions>
      </Bubble>

      <BubbleGroup class="gap-2">
        <Bubble variant="secondary">
          <BubbleContent>那危险操作的按钮呢？</BubbleContent>
        </Bubble>
        <Bubble variant="tinted">
          <BubbleContent>淡红色底配红字，不抢视觉重心。</BubbleContent>
        </Bubble>
      </BubbleGroup>

      <Bubble variant="outline">
        <BubbleContent>记下了，谢谢！这种描边气泡适合放引用内容。</BubbleContent>
      </Bubble>
    </div>

    <div class="bg-background/70 ring-foreground/10 flex w-full max-w-sm flex-wrap items-center justify-center gap-2.5 rounded-xl px-3.5 py-3 ring-1">
      <span class="text-muted-foreground w-full text-center text-[10px] font-semibold tracking-[0.16em] uppercase">
        另外 3 种变体
      </span>
      <Bubble variant="muted" class="max-w-none!">
        <BubbleContent>muted</BubbleContent>
      </Bubble>
      <Bubble variant="ghost" class="max-w-none!">
        <BubbleContent>ghost</BubbleContent>
      </Bubble>
      <Bubble variant="destructive" class="max-w-none!">
        <BubbleContent>destructive</BubbleContent>
      </Bubble>
    </div>

    <p class="text-muted-foreground text-center text-xs leading-relaxed">
      共 7 种变体：default / secondary / muted / tinted / outline / ghost / destructive；
      配合 align="end" 与 BubbleReactions，就能拼出完整对话。
    </p>
  </div>
</template>
