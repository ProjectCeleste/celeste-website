<template>
  <div class="navbar-item has-dropdown is-hoverable">
    <a :class="{ 'navbar-link': true, 'navbar-link-chevron-left': isRight }">
      {{ title }}
    </a>
    <div class="navbar-dropdown-anchor">
      <div class="navbar-dropdown">
        <NuxtLink
          v-for="item of items"
          :key="item.to"
          :to="item.to"
          exact-active-class="is-active"
          class="navbar-item"
        >
          {{ item.title }}
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  items: { title: string; to: string }[]
  isRight?: boolean
}>()
</script>

<style lang="scss" scoped>
.navbar-item {
  color: $grey-lighter !important;
  font-family: "Ashley Crawford MT", "Times New Roman", "Arimo", sans-serif;
  transition: background-color 0.25s ease;
  text-shadow: 2px 0 2px #192b33;

  .navbar-link {
    transition: background-color 0.25s ease;
    color: $grey-lighter;

    &:hover {
      color: $primary;
    }

    &:after {
      border-color: $color--gold;
    }

    &.navbar-link-chevron-left {
      padding-right: 0.75rem;
      padding-left: 2.5rem;

      &:after {
        left: 1.125rem;
        right: auto;
      }
    }
  }

  &:hover,
  &.is-active {
    .navbar-link {
      color: white;
      background-color: $color--darker--active;
    }

    .navbar-dropdown {
      animation: fade 0.25s ease;
    }
  }

  .navbar-dropdown {
    border: none;
    transition: background-color 0.25s ease;
    background: $color--darker--opaque;

    .navbar-item {
      color: $grey-lighter !important;
      transition: background-color 0.25s ease;
      background: $color--darker--opaque;

      &:hover,
      &.is-active {
        color: white !important;
        background-color: $color--darker--active;
      }
    }
  }
}

// The closed dropdown stays in the layout without taking up height, so that the
// heading is always as wide as its dropdown
@media screen and (min-width: $desktop) {
  .navbar-item.has-dropdown {
    flex-direction: column;

    .navbar-link {
      flex-grow: 1;
    }

    .navbar-dropdown-anchor {
      height: 0;
    }

    .navbar-dropdown {
      display: block;
      position: relative;
      top: 0;
      visibility: hidden;
    }

    &:hover .navbar-dropdown {
      visibility: visible;
    }
  }
}
</style>
