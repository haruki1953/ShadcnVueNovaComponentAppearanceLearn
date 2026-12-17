<script setup lang="ts">
import { ref } from 'vue'
import { toast } from 'vue-sonner'
import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'

const submitted = ref('')

function validateEmail(value: unknown) {
  const text = String(value ?? '').trim()
  if (!text) return '请输入邮箱地址'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)) return '邮箱格式不正确，例如 you@example.com'
  return true
}

function onSubmit(values: Record<string, unknown>) {
  submitted.value = String(values.email ?? '')
  toast.success('表单校验通过', { description: `已提交邮箱：${submitted.value}` })
}
</script>

<template>
  <Form class="w-full max-w-sm space-y-5" @submit="onSubmit">
    <FormField v-slot="{ componentField }" name="email" :rules="validateEmail">
      <FormItem>
        <FormLabel>邮箱地址</FormLabel>
        <FormControl>
          <Input type="email" placeholder="you@example.com" v-bind="componentField" />
        </FormControl>
        <FormDescription>留空或填错后提交，会显示校验错误。</FormDescription>
        <FormMessage />
      </FormItem>
    </FormField>

    <div class="flex flex-wrap items-center gap-2">
      <Button type="submit" size="sm">提交表单</Button>
      <Button type="reset" size="sm" variant="outline">重置</Button>
      <span class="text-muted-foreground text-xs">由 vee-validate 驱动</span>
    </div>

    <p v-if="submitted" class="text-muted-foreground text-xs">
      最近一次提交：<span class="text-foreground font-mono">{{ submitted }}</span>
    </p>
  </Form>
</template>
