<script setup lang="ts">
import { Link2Icon, MailIcon, MessageCircleIcon, Share2Icon } from '@lucide/vue'
import { toast } from 'vue-sonner'
import { Button } from '@/components/ui/button'
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer'

function share(channel: string) {
  toast.success(`已通过${channel}分享`, { description: '这是演示操作，不会真的发送消息。' })
}
</script>

<template>
  <div class="flex w-full max-w-md flex-col items-center gap-4">
    <Drawer swipe-direction="down">
      <DrawerTrigger as-child>
        <Button variant="outline">
          <Share2Icon />
          打开底部抽屉
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>分享这个组件图鉴</DrawerTitle>
          <DrawerDescription>选择一种方式把页面发给同事，或直接复制链接。</DrawerDescription>
        </DrawerHeader>

        <div class="grid gap-2 px-4 pb-2">
          <DrawerClose as-child>
            <Button variant="outline" class="justify-start gap-2.5" @click="share('复制链接')">
              <Link2Icon />
              复制链接
            </Button>
          </DrawerClose>
          <DrawerClose as-child>
            <Button variant="outline" class="justify-start gap-2.5" @click="share('邮件')">
              <MailIcon />
              发送邮件
            </Button>
          </DrawerClose>
          <DrawerClose as-child>
            <Button variant="outline" class="justify-start gap-2.5" @click="share('微信')">
              <MessageCircleIcon />
              分享到微信
            </Button>
          </DrawerClose>
        </div>

        <DrawerFooter>
          <DrawerClose as-child>
            <Button variant="secondary" class="w-full">取消</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>

    <p class="text-muted-foreground text-center text-xs leading-relaxed">
      从屏幕底部滑出的抽屉，顶部带拖拽把手；支持向下滑动、点击遮罩或按 Esc 关闭。
    </p>
  </div>
</template>
