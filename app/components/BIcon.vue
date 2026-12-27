<template>
  <span :class="['icon', size, type]">
    <i :class="['mdi', 'mdi-' + icon, iconSize]" />
  </span>
</template>

<script setup lang="ts">
const {
  type = "",
  size = "",
  iconSize = ""
} = defineProps<{
  icon: string
  type?: string
  size?: string
  iconSize?: string
}>()
</script>
