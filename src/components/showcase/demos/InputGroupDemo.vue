<script setup lang="ts">
import { ArrowUpIcon, GlobeIcon, SearchIcon } from '@lucide/vue'
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText, InputGroupTextarea } from '@/components/ui/input-group'
import { Kbd } from '@/components/ui/kbd'
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-4">
    <InputGroup>
      <InputGroupInput placeholder="搜索组件、文档…" aria-label="搜索组件" />
      <InputGroupAddon>
        <SearchIcon />
      </InputGroupAddon>
      <InputGroupAddon align="inline-end">
        <Kbd>⌘K</Kbd>
      </InputGroupAddon>
    </InputGroup>

    <InputGroup>
      <InputGroupAddon>
        <GlobeIcon />
      </InputGroupAddon>
      <InputGroupInput placeholder="your-site.com" aria-label="站点地址" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton variant="secondary" size="xs">访问</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>

    <InputGroup>
      <InputGroupTextarea placeholder="给组件写一条备注…" rows="3" aria-label="备注" />
      <InputGroupAddon align="block-end" class="justify-between">
        <InputGroupText class="text-muted-foreground text-xs font-normal">
          支持 Markdown
        </InputGroupText>
        <InputGroupButton variant="default" size="sm">
          <ArrowUpIcon />
          发送
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  </div>
</template>
