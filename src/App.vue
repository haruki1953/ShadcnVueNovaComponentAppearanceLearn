<script setup lang="ts">
import { Toaster } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import GalleryPage from '@/pages/GalleryPage.vue'
</script>

<template>
  <TooltipProvider :delay-duration="150">
    <GalleryPage />
  </TooltipProvider>
  <Toaster position="bottom-right" :duration="2600" />
</template>
