<script setup lang="ts">
import { PlusIcon, RotateCcwIcon } from '@lucide/vue'
import { ref } from 'vue'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Bubble, BubbleContent } from '@/components/ui/bubble'
import { Button } from '@/components/ui/button'
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageHeader,
} from '@/components/ui/message'
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from '@/components/ui/message-scroller'

interface ChatMessage {
  id: string
  name: string
  role: 'assistant' | 'user'
  text: string
  time: string
}

const initialMessages: ChatMessage[] = [
  { id: 'm1', name: '周远', role: 'assistant', text: '我已经把 68 个 Nova 组件的源码都拉下来了，准备按分类逐个核对外观。', time: '10:02' },
  { id: 'm2', name: '林夏', role: 'user', text: '太好了。先看基础元素吧，按钮和输入框用得最多。', time: '10:03' },
  { id: 'm3', name: '周远', role: 'assistant', text: 'Button 有 6 种变体，default 高度是 32px；destructive 用的是淡红底，不是实心红。', time: '10:04' },
  { id: 'm4', name: '林夏', role: 'user', text: '输入框的无效状态呢？', time: '10:05' },
  { id: 'm5', name: '周远', role: 'assistant', text: '给 Input 加 aria-invalid="true" 就会显示红色描边和 3px 的 ring。', time: '10:05' },
  { id: 'm6', name: '林夏', role: 'user', text: '表单类里 Calendar 和 RangeCalendar 看起来不错，记得也放进去。', time: '10:07' },
  { id: 'm7', name: '周远', role: 'assistant', text: '已经放好了。另外我还加了 Sheet、Drawer 和 Command 的交互示例，点开就能体验。', time: '10:08' },
  { id: 'm8', name: '林夏', role: 'user', text: '最后记得切到深色模式检查一遍，确认没有漏掉的白色区域。', time: '10:09' },
]

const messages = ref<ChatMessage[]>([...initialMessages])
const counter = ref(initialMessages.length)

function appendMessage() {
  counter.value += 1
  const index = counter.value
  messages.value.push({
    id: `m${index}-${Date.now()}`,
    name: '周远',
    role: 'assistant',
    text: `这是一条新消息（#${index}）。列表开启 auto-scroll 后会自动滚到底部，把 Scroll to end 按钮收起来。`,
    time: '刚刚',
  })
}

function resetMessages() {
  messages.value = [...initialMessages]
  counter.value = initialMessages.length
}
</script>

<template>
  <div class="flex w-full max-w-2xl flex-col items-center gap-3">
    <MessageScrollerProvider :auto-scroll="true" default-scroll-position="end">
      <MessageScroller class="bg-background/85 ring-foreground/10 h-[356px] w-full rounded-xl shadow-xs ring-1">
        <MessageScrollerViewport class="nice-scroll p-4">
          <MessageScrollerContent class="gap-5">
            <MessageScrollerItem v-for="msg in messages" :key="msg.id" :message-id="msg.id">
              <Message :align="msg.role === 'user' ? 'end' : 'start'">
                <MessageAvatar>
                  <Avatar class="size-8">
                    <AvatarImage
                      :src="msg.role === 'user' ? '/images/avatar-1.svg' : '/images/avatar-2.svg'"
                      :alt="msg.name"
                    />
                    <AvatarFallback>{{ msg.name.slice(0, 1) }}</AvatarFallback>
                  </Avatar>
                </MessageAvatar>
                <MessageContent>
                  <MessageHeader class="w-full">
                    <span>{{ msg.name }}</span>
                    <span class="ml-auto font-mono text-[10px] font-normal">{{ msg.time }}</span>
                  </MessageHeader>
                  <Bubble :variant="msg.role === 'user' ? 'default' : 'secondary'">
                    <BubbleContent>{{ msg.text }}</BubbleContent>
                  </Bubble>
                </MessageContent>
              </Message>
            </MessageScrollerItem>
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton direction="start" />
        <MessageScrollerButton direction="end" />
      </MessageScroller>
    </MessageScrollerProvider>

    <div class="flex flex-wrap items-center justify-center gap-2">
      <Button variant="outline" size="sm" @click="appendMessage">
        <PlusIcon />
        追加一条消息
      </Button>
      <Button variant="ghost" size="sm" @click="resetMessages">
        <RotateCcwIcon />
        重置列表
      </Button>
      <span class="text-muted-foreground text-xs">共 {{ messages.length }} 条 · 向上滚动后底部按钮会出现</span>
    </div>
  </div>
</template>
