<script setup lang="ts">
import { ref } from 'vue'
import { Label } from '@/components/ui/label'
import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from '@/components/ui/native-select'

const city = ref('shanghai')
const size = ref('default')
</script>

<template>
  <div class="w-full max-w-xs space-y-5">
    <div class="grid gap-2">
      <Label for="native-demo-city">所在城市</Label>
      <NativeSelect id="native-demo-city" v-model="city" class="w-full">
        <NativeSelectOptGroup label="华东">
          <NativeSelectOption value="shanghai">上海</NativeSelectOption>
          <NativeSelectOption value="hangzhou">杭州</NativeSelectOption>
          <NativeSelectOption value="nanjing">南京</NativeSelectOption>
        </NativeSelectOptGroup>
        <NativeSelectOptGroup label="华南">
          <NativeSelectOption value="shenzhen">深圳</NativeSelectOption>
          <NativeSelectOption value="guangzhou">广州</NativeSelectOption>
        </NativeSelectOptGroup>
      </NativeSelect>
      <p class="text-muted-foreground text-xs">
        原生 select 封装，当前值：<span class="text-foreground font-mono">{{ city }}</span>
      </p>
    </div>

    <div class="bg-border/70 h-px w-full" />

    <div class="grid gap-2">
      <Label for="native-demo-size">尺寸对比</Label>
      <div class="flex flex-wrap items-center gap-3">
        <NativeSelect id="native-demo-size" v-model="size" size="sm" aria-label="小尺寸">
          <NativeSelectOption value="sm">小尺寸 sm</NativeSelectOption>
          <NativeSelectOption value="default">默认尺寸</NativeSelectOption>
        </NativeSelect>
        <NativeSelect v-model="size" aria-label="默认尺寸">
          <NativeSelectOption value="sm">小尺寸 sm</NativeSelectOption>
          <NativeSelectOption value="default">默认尺寸 default</NativeSelectOption>
        </NativeSelect>
      </div>
    </div>

    <div class="grid gap-2">
      <Label for="native-demo-disabled" class="opacity-60">禁用状态</Label>
      <NativeSelect id="native-demo-disabled" disabled class="w-full">
        <NativeSelectOption>不可选择</NativeSelectOption>
      </NativeSelect>
    </div>
  </div>
</template>
