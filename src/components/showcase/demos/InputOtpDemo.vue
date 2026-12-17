<script setup lang="ts">
import { ref } from 'vue'
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from '@/components/ui/input-otp'

const otp = ref('')
</script>

<template>
  <div class="flex w-full flex-col items-center gap-4">
    <div class="flex flex-col items-center gap-2">
      <p class="text-sm font-medium">输入 6 位验证码</p>
      <p class="text-muted-foreground text-xs">验证码已发送至 you@example.com</p>
    </div>

    <InputOTP v-model="otp" :maxlength="6">
      <InputOTPGroup>
        <InputOTPSlot :index="0" />
        <InputOTPSlot :index="1" />
        <InputOTPSlot :index="2" />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot :index="3" />
        <InputOTPSlot :index="4" />
        <InputOTPSlot :index="5" />
      </InputOTPGroup>
    </InputOTP>

    <p class="text-muted-foreground font-mono text-xs">
      {{ otp.padEnd(6, '·').split('').join(' ') }}
    </p>
  </div>
</template>
