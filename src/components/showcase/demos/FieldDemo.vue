<script setup lang="ts">
import { ref } from 'vue'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'

const updates = ref<boolean | 'indeterminate'>(true)
</script>

<template>
  <FieldSet class="w-full max-w-sm">
    <FieldLegend>通知设置</FieldLegend>
    <FieldDescription>Field 家族负责标签、描述、错误与间距的统一布局。</FieldDescription>

    <FieldGroup class="mt-3 gap-4">
      <Field>
        <FieldLabel for="field-demo-email">邮箱地址</FieldLabel>
        <Input id="field-demo-email" type="email" placeholder="you@example.com" />
        <FieldDescription>只用于发送组件更新，不会公开。</FieldDescription>
      </Field>

      <Field data-invalid="true">
        <FieldLabel for="field-demo-username">用户名</FieldLabel>
        <Input id="field-demo-username" aria-invalid="true" default-value="nova!" />
        <FieldError>只能使用字母、数字和下划线。</FieldError>
      </Field>

      <Field orientation="horizontal">
        <Checkbox id="field-demo-updates" v-model="updates" class="mt-0.5" />
        <FieldContent>
          <FieldLabel for="field-demo-updates" class="font-normal">产品更新</FieldLabel>
          <FieldDescription>每月一封，可随时退订。</FieldDescription>
        </FieldContent>
      </Field>
    </FieldGroup>
  </FieldSet>
</template>
