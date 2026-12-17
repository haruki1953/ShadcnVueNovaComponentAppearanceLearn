<script setup lang="ts">
import IconPlaceholder from "@/components/IconPlaceholder.vue"
import { Button } from "@/components/ui/button"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/components/ui/toggle-group"
</script>

<template>
  <!-- 本地适配：官网里它是固定宽度工具栏；在响应式画廊里允许换行，避免窄屏溢出。 -->
  <div class="flex flex-wrap items-center gap-3">
    <InputGroup class="min-w-48 flex-1">
      <InputGroupAddon>
        <IconPlaceholder
          lucide="SearchIcon"
          tabler="IconSearch"
          hugeicons="Search01Icon"
          phosphor="MagnifyingGlassIcon"
          remixicon="RiSearchLine"
        />
      </InputGroupAddon>
      <InputGroupInput placeholder="Search releases or catalog..." />
    </InputGroup>
    <Button>
      <IconPlaceholder
        lucide="PlusIcon"
        tabler="IconPlus"
        hugeicons="Add01Icon"
        phosphor="PlusIcon"
        remixicon="RiAddLine"
      />
      Upload New Release
    </Button>
    <ToggleGroup :default-value="['releases']" variant="outline">
      <ToggleGroupItem value="all-tracks">
        All Tracks
      </ToggleGroupItem>
      <ToggleGroupItem value="releases">
        Releases
      </ToggleGroupItem>
      <ToggleGroupItem value="top-earners">
        Top Earners
      </ToggleGroupItem>
    </ToggleGroup>
  </div>
</template>
