<script setup lang="ts">
import { ref } from 'vue'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const framework = ref('vue')
const labels: Record<string, string> = {
  vue: 'Vue 3',
  nuxt: 'Nuxt',
  vite: 'Vite',
  astro: 'Astro',
  sveltekit: 'SvelteKit',
}
</script>

<template>
  <div class="w-full max-w-xs space-y-5">
    <div class="grid gap-2">
      <Label for="select-demo-framework">前端框架</Label>
      <Select v-model="framework">
        <SelectTrigger id="select-demo-framework" class="w-full">
          <SelectValue placeholder="选择一个框架" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>元框架</SelectLabel>
            <SelectItem value="nuxt">Nuxt</SelectItem>
            <SelectItem value="astro">Astro</SelectItem>
            <SelectItem value="sveltekit">SvelteKit</SelectItem>
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>构建工具</SelectLabel>
            <SelectItem value="vue">Vue 3</SelectItem>
            <SelectItem value="vite">Vite</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
      <p class="text-muted-foreground text-xs">
        当前选择：<span class="text-foreground font-mono">{{ labels[framework] }}</span>
      </p>
    </div>

    <div class="bg-border/70 h-px w-full" />

    <div class="grid gap-2">
      <Label for="select-demo-disabled" class="opacity-60">禁用状态</Label>
      <Select disabled>
        <SelectTrigger id="select-demo-disabled" class="w-full">
          <SelectValue placeholder="不可选择" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="none">无</SelectItem>
        </SelectContent>
      </Select>
    </div>
  </div>
</template>
