<template>
  <section ref="container" class="parallax-container">
    <div class="play-button" :style="{ transform: layerTransform(LOGO_SPEED) }">
      <NuxtLink
        to="/install"
        class="button is-large title is-primary has-text-gold"
      >
        Play now!
      </NuxtLink>
    </div>
    <div
      v-for="(speed, i) in speeds"
      :id="'parallax-layer-' + i"
      :key="i"
      class="parallax-layer"
      :style="{ transform: layerTransform(speed) }"
    />
    <a
      href="#after-parallax"
      class="scroll-indicator has-text-centered"
      @click.prevent="scrollToContent"
    >
      <p class="is-marginless has-text-grey-lighter">More</p>
      <BIcon
        icon="chevron-down"
        size="is-large"
        icon-size="mdi-48px"
        type="has-text-gold"
      />
    </a>
  </section>
</template>

<script setup lang="ts">
// Scroll speed of each layer, in percent of the page scroll
// The logo is part of the third layer, and the play button moves along with it
const LOGO_SPEED = 16
const speeds = [2, 6, LOGO_SPEED, 26, 36, 0]

const container = useTemplateRef("container")
const scrollTop = ref(0)

function layerTransform(speed: number) {
  return `translate3d(0px, ${-(scrollTop.value * speed) / 100}px, 0px)`
}

function scrollToContent() {
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches
  document
    .getElementById("after-parallax")
    ?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" })
}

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
  // Unlike "hidden", "clip" lets the play button stick to the viewport
  overflow-y: hidden;
  overflow-y: clip;

  .parallax-layer {
    position: fixed;
    min-width: 100%;
    min-height: 100vh;

    background-size: cover;
    background-position-x: center;
    background-repeat: no-repeat;
  }

  // Stays in place below the logo, without taking up any space in the page
  .play-button {
    position: sticky;
    top: 38vh;
    height: 0;
    z-index: 1;
    display: flex;
    justify-content: center;
  }

  .scroll-indicator {
    position: absolute;
    bottom: 0;
    left: 50%;
    margin-left: -3rem;
    width: 6rem;
    z-index: 3;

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
  // In front of the play button, so that it disappears behind the ground
  z-index: 2;
  pointer-events: none;
}
</style>
