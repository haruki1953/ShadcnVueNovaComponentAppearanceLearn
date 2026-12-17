<script setup lang="ts">
import { PlusIcon } from '@lucide/vue'


import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty'
</script>

<template>
  <Card>
    <CardContent>
      <Empty class="p-4">
        <EmptyMedia variant="icon">
          <component :is="PlusIcon" />
        </EmptyMedia>
        <EmptyHeader>
          <EmptyTitle>Distribute Track</EmptyTitle>
          <EmptyDescription>
            Upload your first master to start reaching listeners on Spotify,
            Apple Music, and more.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button>Create Release</Button>
        </EmptyContent>
      </Empty>
    </CardContent>
  </Card>
</template>
