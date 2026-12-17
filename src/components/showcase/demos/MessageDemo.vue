<script setup lang="ts">
import { CheckCheckIcon } from '@lucide/vue'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Bubble, BubbleContent } from '@/components/ui/bubble'
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from '@/components/ui/message'
</script>

<template>
  <div class="flex w-full max-w-lg flex-col items-center gap-3">
    <div class="bg-background/75 ring-foreground/10 w-full max-w-md rounded-xl p-4 shadow-xs ring-1">
      <MessageGroup class="gap-5">
        <Message>
          <MessageAvatar>
            <Avatar class="size-8">
              <AvatarImage src="/images/avatar-2.svg" alt="周远" />
              <AvatarFallback>周</AvatarFallback>
            </Avatar>
          </MessageAvatar>
          <MessageContent>
            <MessageHeader class="w-full">
              <span>周远</span>
              <span class="ml-auto font-mono text-[10px] font-normal">10:24</span>
            </MessageHeader>
            <Bubble variant="secondary">
              <BubbleContent>
                我把 Nova 主题的源码看完了，所有组件都只依赖语义色变量。
              </BubbleContent>
            </Bubble>
            <MessageFooter>
              <span>已编辑</span>
            </MessageFooter>
          </MessageContent>
        </Message>

        <Message align="end">
          <MessageAvatar>
            <Avatar class="size-8">
              <AvatarImage src="/images/avatar-1.svg" alt="林夏" />
              <AvatarFallback>林</AvatarFallback>
            </Avatar>
          </MessageAvatar>
          <MessageContent>
            <MessageHeader class="w-full">
              <span>林夏</span>
              <span class="ml-auto font-mono text-[10px] font-normal">10:25</span>
            </MessageHeader>
            <Bubble>
              <BubbleContent>
                那切换到深色模式，应该也不会漏出白底吧？
              </BubbleContent>
            </Bubble>
            <MessageFooter>
              <span>已送达</span>
              <CheckCheckIcon class="ml-1 size-3.5" />
            </MessageFooter>
          </MessageContent>
        </Message>

        <Message>
          <MessageAvatar>
            <Avatar class="size-8">
              <AvatarImage src="/images/avatar-2.svg" alt="周远" />
              <AvatarFallback>周</AvatarFallback>
            </Avatar>
          </MessageAvatar>
          <MessageContent>
            <MessageHeader class="w-full">
              <span>周远</span>
            </MessageHeader>
            <Bubble variant="ghost">
              <BubbleContent>
                不会，点右上角切到深色看看就知道——卡片、弹层、浮层都会一起变。
              </BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
      </MessageGroup>
    </div>

    <p class="text-muted-foreground text-center text-xs leading-relaxed">
      Message 负责布局：头像、头部（姓名与时间）、内容（Bubble）与底部状态；
      右侧消息只需设置 <code class="text-foreground font-mono">align="end"</code>，气泡与页脚会自动镜像。
    </p>
  </div>
</template>
