<script setup lang="ts">
import { ref } from 'vue'
import {
  PinInput,
  PinInputGroup,
  PinInputSeparator,
  PinInputSlot,
} from '@/components/ui/pin-input'

const pin = ref<string[]>([])
</script>

<template>
  <div class="flex w-full flex-col items-center gap-5">
    <div class="flex flex-col items-center gap-2">
      <p class="text-sm font-medium">输入 6 位安全码</p>
      <p class="text-muted-foreground text-xs">分组展示，输入后自动跳到下一格</p>
    </div>

    <PinInput v-model="pin" type="text" :otp="false" class="justify-center">
      <PinInputGroup>
        <PinInputSlot :index="0" />
        <PinInputSlot :index="1" />
        <PinInputSlot :index="2" />
      </PinInputGroup>
      <PinInputSeparator class="text-muted-foreground mx-1" />
      <PinInputGroup>
        <PinInputSlot :index="3" />
        <PinInputSlot :index="4" />
        <PinInputSlot :index="5" />
      </PinInputGroup>
    </PinInput>

    <p class="text-muted-foreground text-xs">
      已输入 <span class="text-foreground font-mono">{{ pin.length }}</span> / 6 位
      <span class="mx-1.5 opacity-50">·</span>
      支持粘贴与退格
    </p>
  </div>
</template>
