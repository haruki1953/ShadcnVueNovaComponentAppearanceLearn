<script setup lang="ts">
import {
  FileArchiveIcon,
  FileTextIcon,
  ImageIcon,
  RotateCcwIcon,
  XIcon,
} from '@lucide/vue'
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from '@/components/ui/attachment'
</script>

<template>
  <div class="flex w-full max-w-md flex-col items-center gap-4">
    <div class="grid w-full max-w-sm gap-2.5">
      <Attachment state="done" class="bg-background/80 w-full">
        <AttachmentMedia>
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>nova-components.pdf</AttachmentTitle>
          <AttachmentDescription>PDF · 2.4 MB · 已完成</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="移除 nova-components.pdf">
            <XIcon />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>

      <Attachment state="uploading" class="bg-background/80 w-full">
        <AttachmentMedia>
          <FileArchiveIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>design-tokens.zip</AttachmentTitle>
          <AttachmentDescription>压缩包 · 上传中 64%</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="取消上传 design-tokens.zip">
            <XIcon />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
    </div>

    <div class="flex w-full flex-wrap items-start justify-center gap-3">
      <Attachment orientation="vertical" state="done" class="bg-background/80">
        <AttachmentMedia variant="image">
          <img src="/images/cover-4.svg" alt="植物图鉴封面">
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle class="text-xs">cover-4.svg</AttachmentTitle>
          <AttachmentDescription class="text-[10px]">SVG · 120 KB</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="移除 cover-4.svg" class="bg-background/75 hover:bg-background">
            <XIcon />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>

      <Attachment state="error" class="bg-background/80 w-full max-w-[260px]">
        <AttachmentMedia>
          <ImageIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>hero-banner.png</AttachmentTitle>
          <AttachmentDescription>超过 10 MB，上传失败</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="重新上传 hero-banner.png">
            <RotateCcwIcon />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
    </div>

    <p class="text-muted-foreground text-center text-xs leading-relaxed">
      状态：done / uploading（标题带 shimmer）/ error；vertical 方向适合图片附件，
      横向附件则用于聊天输入框与上传列表。
    </p>
  </div>
</template>
