<template>
  <NuxtLayout>
    <section class="section is-vcentered error-page">
      <div class="container has-text-centered">
        <p class="error-img-container">
          <img src="~/assets/img/faq.webp" />
        </p>
        <h1 class="title has-text-white">
          {{ error.status === 404 ? "Page not found" : "An error occurred" }}
        </h1>
        <p class="description">
          <a
            href="/"
            class="button is-primary is-medium"
            @click.prevent="clearError({ redirect: '/' })"
          >
            Back to home page
          </a>
        </p>
      </div>
    </section>
  </NuxtLayout>
</template>

<script setup lang="ts">
import type { NuxtError } from "#app"

defineProps<{ error: NuxtError }>()
</script>

<style lang="scss">
.error-page {
  background-image: url("~/assets/img/background_16.webp");

  .error-img-container {
    margin-top: -3.25rem;
  }
}
</style>
