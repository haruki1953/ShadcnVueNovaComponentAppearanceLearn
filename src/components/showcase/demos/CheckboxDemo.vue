<script setup lang="ts">
import { CheckIcon, MinusIcon } from '@lucide/vue'
import { computed, ref } from 'vue'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'

const all = ref<boolean | 'indeterminate'>('indeterminate')
const email = ref<boolean | 'indeterminate'>(true)
const sms = ref<boolean | 'indeterminate'>(false)

const summary = computed(() => {
  if (all.value === 'indeterminate') return '部分选中'
  return all.value ? '全部选中' : '未选中'
})

function toggleAll(value: boolean | 'indeterminate') {
  const next = value === true
  email.value = next
  sms.value = next
  all.value = next
}
</script>

<template>
  <div class="w-full max-w-xs">
    <div class="flex items-center gap-2.5 border-b border-border/70 pb-3">
      <Checkbox
        id="checkbox-demo-all"
        :model-value="all"
        aria-label="全选通知方式"
        @update:model-value="toggleAll"
      >
        <template #default="{ state }">
          <MinusIcon v-if="state === 'indeterminate'" />
          <CheckIcon v-else />
        </template>
      </Checkbox>
      <Label for="checkbox-demo-all" class="font-medium">全部通知方式</Label>
      <span class="text-muted-foreground ml-auto text-xs">{{ summary }}</span>
    </div>

    <div class="mt-3 space-y-3 pl-1">
      <div class="flex items-center gap-2.5">
        <Checkbox id="checkbox-demo-email" v-model="email" />
        <Label for="checkbox-demo-email" class="font-normal">邮件通知</Label>
      </div>
      <div class="flex items-center gap-2.5">
        <Checkbox id="checkbox-demo-sms" v-model="sms" />
        <Label for="checkbox-demo-sms" class="font-normal">短信通知</Label>
      </div>
      <div class="flex items-center gap-2.5">
        <Checkbox id="checkbox-demo-indeterminate" :model-value="'indeterminate'" aria-label="半选状态">
          <template #default>
            <MinusIcon />
          </template>
        </Checkbox>
        <Label for="checkbox-demo-indeterminate" class="font-normal">半选状态（indeterminate）</Label>
      </div>
    </div>

    <div class="bg-border/70 my-4 h-px" />

    <div class="space-y-3 pl-1">
      <div class="flex items-center gap-2.5">
        <Checkbox id="checkbox-demo-disabled" disabled />
        <Label for="checkbox-demo-disabled" class="text-muted-foreground font-normal">禁用（未选中）</Label>
      </div>
      <div class="flex items-center gap-2.5">
        <Checkbox id="checkbox-demo-invalid" aria-invalid="true" />
        <Label for="checkbox-demo-invalid" class="text-destructive font-normal">无效状态</Label>
      </div>
    </div>
  </div>
</template>
