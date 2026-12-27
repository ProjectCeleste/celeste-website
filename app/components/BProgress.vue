<template>
  <div
    class="b-progress columns is-variable is-1 b-progress is-vcentered is-mobile"
  >
    <div v-if="img" class="column is-narrow is-vcentered">
      <img class="b-progress-img" :src="img" />
    </div>
    <div class="column is-vcentered">
      <div
        class="b-progress-bar is-info"
        :style="{ 'background-position-x': progress }"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
const {
  img,
  max = 100,
  value = 0
} = defineProps<{
  img?: string
  max?: number
  value?: number
}>()

const progress = computed(() => `${(1 - value / (max || 100)) * 100}%`)
</script>

<style lang="scss" scoped>
$progress-bar-background-color: $color--light !default;
$progress-border-radius: $radius-rounded !default;
$progress-bar-duration: 2s !default;

.b-progress {
  .column {
    padding: var(--columnGap);
  }

  .b-progress-bar {
    border: none;
    border-radius: $progress-border-radius;
    display: block;
    height: $size-normal;
    overflow: hidden;
    padding: 0;
    width: 100%;
    background: linear-gradient(
      to right,
      $primary 50%,
      $progress-bar-background-color 50%
    );
    background-position-x: right;
    background-size: 200% 100%;
    transition: background-position-x $progress-bar-duration ease;

    @each $name, $pair in $colors {
      $color: nth($pair, 1);

      &.is-#{$name} {
        background: linear-gradient(
          to right,
          $color 50%,
          $progress-bar-background-color 50%
        );
        background-position-x: right;
        background-size: 200% 100%;
      }
    }
  }

  .b-progress-img {
    width: 32px;
    height: 32px;
  }
}
</style>
