<template>
  <section ref="container" class="parallax-container">
    <div
      v-for="(speed, i) in speeds"
      :id="'parallax-layer-' + i"
      :key="i"
      class="parallax-layer"
      :style="{
        transform: `translate3d(0px, ${-(scrollTop * speed) / 100}px, 0px)`
      }"
    />
    <div class="scroll-indicator has-text-centered">
      <p class="is-marginless has-text-grey-lighter">More</p>
      <BIcon
        icon="chevron-down"
        size="is-large"
        icon-size="mdi-48px"
        type="has-text-gold"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
// Scroll speed of each layer, in percent of the page scroll
const speeds = [2, 6, 16, 26, 36, 0]

const container = useTemplateRef("container")
const scrollTop = ref(0)

function update() {
  // Stop moving the layers once the parallax is out of view
  if (container.value && container.value.getBoundingClientRect().bottom >= 0) {
    scrollTop.value = window.scrollY
  }
}

onMounted(() => {
  window.addEventListener("scroll", update, { passive: true })
  window.addEventListener("resize", update)
  update()
})

onBeforeUnmount(() => {
  window.removeEventListener("scroll", update)
  window.removeEventListener("resize", update)
})
</script>

<style lang="scss">
.scroll-indicator {
  .mdi::before {
    font-size: 4rem !important;
    text-shadow: 2px 0 2px #192b33;
  }
}
</style>

<style lang="scss" scoped>
.parallax-container {
  position: relative;
  min-height: 100vh;
  max-height: 100vh;
  margin-top: -$navbar-height;
  overflow-y: hidden;

  .parallax-layer {
    position: fixed;
    min-width: 100%;
    min-height: 100vh;

    background-size: cover;
    background-position-x: center;
    background-repeat: no-repeat;
  }

  .scroll-indicator {
    position: fixed;
    bottom: 0;
    width: 100%;
    z-index: -1;

    p {
      font-size: 90%;
      margin-bottom: -0.5rem !important;
      text-shadow: 2px 0 2px #192b33;
    }
  }
}

@media screen and (max-width: $desktop - 1px) {
  #parallax-layer-1 {
    background-position-x: 35%;
  }

  #parallax-layer-4 {
    background-size: calc(3840px / 2.5);
    background-position-x: 55%;
    background-position-y: 90%;
  }
}

#parallax-layer-0 {
  background-image: url("~/assets/img/landing/day/CelesteParallax-0.webp");
  z-index: -7;
}
#parallax-layer-1 {
  background-image: url("~/assets/img/landing/day/CelesteParallax-1.webp");
  z-index: -6;
}
#parallax-layer-2 {
  background-image: url("~/assets/img/landing/day/CelesteParallax-2.webp");
  z-index: -5;
}
#parallax-layer-3 {
  background-image: url("~/assets/img/landing/day/CelesteParallax-3.webp");
  z-index: -4;
}
#parallax-layer-4 {
  background-image: url("~/assets/img/landing/day/CelesteParallax-4.webp");
  z-index: -3;
}
#parallax-layer-5 {
  position: relative;
  background-image: url("~/assets/img/landing/day/CelesteParallax-5.webp");
  z-index: -2;
}
</style>
