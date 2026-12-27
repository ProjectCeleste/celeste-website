<template>
  <div class="card is-paddingless">
    <div class="card-header collapse-header" @click="isOpen = !isOpen">
      <p class="card-header-title has-text-white">
        <slot name="header" />
      </p>
      <a class="card-header-icon">
        <BIcon
          :icon="isOpen ? 'chevron-down' : 'chevron-up'"
          icon-size="mdi-24px"
        ></BIcon>
      </a>
    </div>
    <transition name="slide">
      <div v-if="isOpen" class="card-content content">
        <slot name="content" />
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
const isOpen = defineModel<boolean>("open", { default: true })
</script>

<style scoped lang="scss">
.collapse-header {
  font-family: "Ashley Crawford MT", "Times New Roman", "Arimo", sans-serif;
  text-shadow: 2px 0 2px #192b33;
  background: $color--light;
  border: none;
  user-select: none;

  &:hover {
    cursor: pointer;
  }

  .card-header-icon {
    text-shadow: none;
  }
}

.card-content {
  overflow: hidden;
  border: $color--light 2px solid;
}
</style>
