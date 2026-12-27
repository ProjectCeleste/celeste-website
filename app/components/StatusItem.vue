<template>
  <div class="columns is-mobile is-centered is-vcentered">
    <div class="column is-narrow">
      <BIcon
        size="is-large"
        icon-size="mdi-48px"
        :icon="display.icon"
        :title="display.title"
        :class="{
          rotate: status === 'loading',
          'has-text-success': status === 'up',
          'has-text-danger': status === 'down',
          'has-text-warning': status === 'unknown'
        }"
      />
    </div>
    <div class="column">
      <h5 class="subtitle is-5 has-text-gold">
        {{ title }}
      </h5>
      <p v-if="description" class="content is-size-7-mobile">
        <a rel="nofollow" target="_blank" :href="url">
          {{ description }}
        </a>
      </p>
      <p v-else-if="url" class="content is-size-7-mobile">
        <a rel="nofollow" target="_blank" :href="url">
          {{ url }}
        </a>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
const {
  health,
  updateInterval = 1000 * 60 * 2,
  method = "HEAD",
  ignoreBody = false
} = defineProps<{
  title: string
  description?: string
  url?: string
  health: string
  updateInterval?: number
  method?: "HEAD" | "GET"
  ignoreBody?: boolean
}>()

type Status = "loading" | "up" | "down" | "unknown"

const displays: Record<Status, { icon: string; title?: string }> = {
  loading: { icon: "loading" },
  up: { icon: "check-bold", title: "Up" },
  down: { icon: "close-circle-outline", title: "Down" },
  unknown: { icon: "wifi-off", title: "Unknown" }
}

const status = ref<Status>("loading")
const display = computed(() => displays[status.value])

async function check(): Promise<Status> {
  try {
    const response = await fetch(health, { method, cache: "no-store" })
    if ([500, 502, 503, 504].includes(response.status)) return "down"
    if (response.status !== 200) return "unknown"
    if (ignoreBody) return "up"

    // Endpoints that don't return JSON are up as long as they answer
    const body = await response.json().catch(() => ({ isHealthy: true }))
    return body?.isHealthy ? "up" : "down"
  } catch {
    return "unknown"
  }
}

async function update() {
  status.value = "loading"
  status.value = await check()
}

let clock: ReturnType<typeof setInterval> | undefined

onMounted(() => {
  update()
  clock = setInterval(update, updateInterval)
})

onBeforeUnmount(() => clearInterval(clock))
</script>

<style lang="scss" scoped>
.rotate {
  animation: rotate 0.75s infinite linear;
}

.subtitle {
  margin-bottom: 0.25rem;
}

@keyframes rotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(359deg);
  }
}
</style>
