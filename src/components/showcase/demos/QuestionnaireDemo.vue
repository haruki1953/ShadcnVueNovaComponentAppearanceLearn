<script setup lang="ts">
import { RotateCcwIcon } from '@lucide/vue'
import { ref } from 'vue'
import { toast } from 'vue-sonner'
import { Button } from '@/components/ui/button'
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from '@/components/ui/questionnaire'

const items = [
  {
    name: 'direction',
    required: true,
    choices: [{ value: 'layout' }, { value: 'style' }, { value: 'source' }],
  },
  {
    name: 'signals',
    choices: [{ value: 'states' }, { value: 'spacing' }, { value: 'radius' }, { value: 'feedback' }],
  },
  {
    name: 'timing',
    required: true,
    choices: [{ value: 'now' }, { value: 'this-week' }, { value: 'later' }],
  },
] as const

const directionLabels: Record<string, string> = {
  layout: '布局与间距',
  style: '配色与主题',
  source: '源码写法',
}
const timingLabels: Record<string, string> = {
  now: '马上开始看',
  'this-week': '这周找时间看',
  later: '先收藏，之后再看',
}

const runKey = ref(0)
const submitted = ref('')

function handleSubmit(event: Event) {
  event.preventDefault()
  const formData = new FormData(event.target as HTMLFormElement)
  const direction = String(formData.get('direction') ?? '')
  const timing = String(formData.get('timing') ?? '')
  const signals = formData.getAll('signals').map(String)
  submitted.value = `方向：${directionLabels[direction] ?? direction} · 关注点：${
    signals.length ? signals.length + ' 项' : '未选择'
  } · 时间：${timingLabels[timing] ?? timing}`
  toast.success('问卷已提交', { description: submitted.value })
}

function restart() {
  runKey.value += 1
  submitted.value = ''
}
</script>

<template>
  <div class="flex w-full max-w-xl flex-col items-center gap-3">
    <Questionnaire
      :key="runKey"
      class="bg-background/85 ring-foreground/10 w-full rounded-xl p-5 shadow-xs ring-1 sm:p-6"
      default-item="direction"
      :items="items"
      shortcuts="letters"
      @submit="handleSubmit"
    >
      <QuestionnaireProgress v-slot="{ current, total }">
        第 {{ current }} / {{ total }} 题
      </QuestionnaireProgress>

      <QuestionnaireItem name="direction" required>
        <QuestionnaireTitle>你最想先了解 Nova 的哪一部分？</QuestionnaireTitle>
        <QuestionnaireDescription>
          单选。按键盘 A / B / C 也可以直接选择，然后按 Enter 继续。
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="layout">
            <span class="font-medium">布局与间距</span>
            <QuestionnaireChoiceDescription>
              组件的尺寸、内边距与圆角如何统一。
            </QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
          <QuestionnaireChoice value="style">
            <span class="font-medium">配色与主题</span>
            <QuestionnaireChoiceDescription>
              语义色变量怎样在浅色与深色之间切换。
            </QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
          <QuestionnaireChoice value="source">
            <span class="font-medium">源码写法</span>
            <QuestionnaireChoiceDescription>
              如何用 Reka UI 原语组合出一个组件。
            </QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError>请选择一个方向再继续。</QuestionnaireError>
      </QuestionnaireItem>

      <QuestionnaireItem name="signals" multiple>
        <QuestionnaireTitle>哪些外观细节对你最重要？</QuestionnaireTitle>
        <QuestionnaireDescription>
          可多选，也可以直接点「跳过」。
        </QuestionnaireDescription>
        <QuestionnaireChoices class="sm:grid-cols-2">
          <QuestionnaireChoice value="states">
            <span class="font-medium">交互状态</span>
            <QuestionnaireChoiceDescription>hover / focus / disabled</QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
          <QuestionnaireChoice value="spacing">
            <span class="font-medium">内边距与高度</span>
            <QuestionnaireChoiceDescription>同一组件的尺寸梯度</QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
          <QuestionnaireChoice value="radius">
            <span class="font-medium">圆角</span>
            <QuestionnaireChoiceDescription>从 --radius 推导出的层次</QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
          <QuestionnaireChoice value="feedback">
            <span class="font-medium">动效反馈</span>
            <QuestionnaireChoiceDescription>位移、缩放与过渡时长</QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>

      <QuestionnaireItem name="timing" required>
        <QuestionnaireTitle>你打算什么时候开始上手？</QuestionnaireTitle>
        <QuestionnaireDescription>
          选择一个时间，或在下方输入框写下你自己的安排。
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="now">
            <span class="font-medium">马上开始</span>
          </QuestionnaireChoice>
          <QuestionnaireChoice value="this-week">
            <span class="font-medium">这周找时间看</span>
          </QuestionnaireChoice>
          <QuestionnaireChoice value="later">
            <span class="font-medium">先收藏，之后再看</span>
          </QuestionnaireChoice>
          <QuestionnaireInput placeholder="或者写下你的时间安排…" aria-label="其他时间安排" />
        </QuestionnaireChoices>
        <QuestionnaireError>请选择一个时间，或填写其他安排。</QuestionnaireError>
      </QuestionnaireItem>

      <QuestionnaireActions>
        <QuestionnairePrevious>上一步</QuestionnairePrevious>
        <QuestionnaireSkip>跳过</QuestionnaireSkip>
        <QuestionnaireNext>下一步</QuestionnaireNext>
        <QuestionnaireSubmit>提交问卷</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>

    <div
      v-if="submitted"
      class="bg-background/85 ring-foreground/10 flex w-full flex-wrap items-center justify-between gap-2 rounded-xl px-4 py-3 text-xs ring-1"
    >
      <span class="text-muted-foreground">
        提交结果：<span class="text-foreground font-medium">{{ submitted }}</span>
      </span>
      <Button variant="ghost" size="xs" @click="restart">
        <RotateCcwIcon />
        重新填写
      </Button>
    </div>

    <p class="text-muted-foreground text-center text-xs leading-relaxed">
      多步骤问卷：支持单选、多选、自由输入、跳过与必填校验；← → 切换问题，A/B/C 选择答案。
    </p>
  </div>
</template>
