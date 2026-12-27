<template>
  <nav
    id="nav"
    :class="{
      navbar: true,
      'navbar-landing': isLanding,
      'navbar-open': showNav
    }"
    role="navigation"
    aria-label="main navigation dropdown"
  >
    <transition name="fade">
      <div v-if="!isLanding" class="navbar-brand">
        <NuxtLink to="/" class="navbar-item is-primary">
          <img
            src="~/assets/logo_roman.webp"
            alt="Project Celeste"
            class="logo"
          />
        </NuxtLink>
      </div>
    </transition>

    <div class="navbar-menu navbar-menu-wide">
      <div class="navbar-start">
        <BNavbarGroup
          v-for="group of itemsStart"
          :key="group.title"
          :items="group.items"
          :title="group.title"
          :is-right="true"
        />
      </div>

      <div class="navbar-end">
        <BNavbarGroup
          v-for="group of itemsEnd"
          :key="group.title"
          :items="group.items"
          :title="group.title"
        />
      </div>
    </div>

    <a
      role="button"
      class="navbar-burger"
      aria-label="menu"
      :aria-expanded="showNav"
      :class="{ 'is-active': showNav }"
      @click="showNav = !showNav"
    >
      <span aria-hidden="true"></span>
      <span aria-hidden="true"></span>
      <span aria-hidden="true"></span>
    </a>

    <div
      class="navbar-menu navbar-menu-mobile"
      :class="{ 'is-active': showNav }"
    >
      <div class="navbar-end">
        <template
          v-for="group of [...itemsStart, ...itemsEnd]"
          :key="group.title"
        >
          <NuxtLink
            v-for="item of group.items"
            :key="item.to"
            :to="item.to"
            exact-active-class="is-active"
            class="navbar-item"
          >
            {{ item.title }}
          </NuxtLink>
        </template>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
const route = useRoute()
const isLanding = computed(() => route.path === "/")

const showNav = ref(false)

const itemsStart = [
  {
    title: "Play!",
    items: [
      { title: "Install", to: "/install" },
      { title: "Rules", to: "/rules" }
    ]
  },
  {
    title: "Game",
    items: [
      { title: "Civilizations", to: "/civilizations" },
      { title: "Guides", to: "/guides" }
      // TODO re-enable marketplace page
      // { title: "Marketplace", to: "/marketplace" }
    ]
  }
]

const itemsEnd = [
  {
    title: "Community",
    items: [
      { title: "The Team", to: "/team" },
      { title: "Community sites", to: "/community" },
      // TODO re-enable players page
      // { title: "Players", to: "/players" },
      { title: "Personality Test", to: "/personality-test" }
      // TODO re-enable leaderboard page
      // { title: "Leaderboard", to: "/leaderboard" }
    ]
  },
  {
    title: "Support",
    items: [
      { title: "Status", to: "/status" },
      { title: "FAQ", to: "/faq" }
    ]
  }
]

function closeNav() {
  showNav.value = false
}

onMounted(() => window.addEventListener("resize", closeNav))
onBeforeUnmount(() => window.removeEventListener("resize", closeNav))
</script>

<style lang="scss">
@use "sass:math";

$logo-height: 120px;
$logo-width: 160px;

.navbar {
  background: $color--darker--opaque !important;
  transition: background-color 0.5s ease;
  font-size: 1.1rem;
  color: #fff;

  &.navbar-landing {
    background: linear-gradient(
      180deg,
      $color--darker--opaque 0%,
      rgba($color--darker--opaque, 0) 100%
    ) !important;

    &.navbar-open {
      transition: none;
      background: $color--darker--opaque !important;
    }

    .navbar-burger {
      color: #fff !important;
    }

    .navbar-menu.navbar-menu-wide {
      .navbar-item {
        background: transparent;

        .navbar-link {
          background: transparent;
        }
        &:hover,
        &.is-active {
          background-color: rgba($color--darker--opaque, 0.92) !important;
        }

        .navbar-dropdown {
          background-color: rgba($color--darker--opaque, 0.92) !important;
        }
      }
    }
  }

  .navbar-burger {
    color: $color--lighter;
  }

  .navbar-menu.navbar-menu-wide {
    .navbar-start,
    .navbar-end {
      flex-grow: 1;
      width: 50%;
      max-width: 50%;
    }

    .navbar-start {
      justify-content: flex-end;
      margin-right: math.div($logo-width, 2);
    }

    .navbar-end {
      justify-content: flex-start;
      margin-left: math.div($logo-width, 2);
    }

    .navbar-dropdown {
      .navbar-item {
        padding-right: 1rem;
      }
    }
  }

  .navbar-brand {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    z-index: 2;

    .navbar-item,
    .navbar-item:hover {
      background: none !important;
      padding: 0;
    }
  }

  .navbar-menu-mobile {
    background: $color--darker--opaque !important;
    padding-top: 3rem;
    position: absolute;
    right: 0;
    left: 0;

    @media screen and (min-width: 1024px) {
      & {
        display: none;
      }
    }

    .navbar-item {
      color: $grey-lighter !important;
      font-family: "Ashley Crawford MT", "Times New Roman", "Arimo", sans-serif;
      transition:
        background-color 0.25s ease,
        background-color 0.25s ease;
      text-shadow: 2px 0 2px #192b33;
      background: $color--darker--opaque;

      &:hover,
      &.is-active {
        color: white;
        background-color: $color--darker--active;
      }
    }
  }

  .logo {
    height: $logo-height;
    width: $logo-width;
    min-height: $logo-height;
    min-width: $logo-width;
  }
}
</style>
