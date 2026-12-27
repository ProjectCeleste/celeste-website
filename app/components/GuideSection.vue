<template>
  <div class="column">
    <h4 class="title is-4 has-text-centered has-text-white guide-title">
      {{ title }}
    </h4>
    <div v-if="base" class="tabs is-centered">
      <ul>
        <li class="is-basic">
          <NuxtLink :to="base + '/basic'" exact-active-class="is-active">
            Basic
          </NuxtLink>
        </li>
        <li class="is-intermediate">
          <NuxtLink :to="base + '/intermediate'" exact-active-class="is-active">
            Intermediate
          </NuxtLink>
        </li>
        <li class="is-advanced">
          <NuxtLink :to="base + '/advanced'" exact-active-class="is-active">
            Advanced
          </NuxtLink>
        </li>
      </ul>
    </div>
    <slot />
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  base?: string
}>()
</script>
