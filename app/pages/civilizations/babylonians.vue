<template>
  <Civilization
    name="Babylonians"
    subtitle="Economic Powerhouse"
    :strengths="strengths"
    :weaknesses="weaknesses"
    :key-units="keyUnits"
    :img="civImage"
  >
    <p class="content">
      The Babylonians are unique in that they have access to the Ox Cart - a
      mobile storehouse that follows your Villagers around, eliminating the need
      to constantly replace storehouses, saving you lots of resources and
      greatly boosting your Economy.
    </p>
    <p class="content">
      Even though the Babylonians have access to a Military on par with other
      civilizations, you will find yourself securing an advantage and winning
      the game when utilizing their incredibly powerful Economic upgrades and
      their Gardens, which reduce the training and research time of all
      Buildings while also granting you a trickle of Food.
    </p>
  </Civilization>
</template>

<script setup lang="ts">
import shieldBearer from "~/assets/img/civ/babylon/shield_bearer.png"
import lancer from "~/assets/img/civ/babylon/lancer.png"
import mountedArcher from "~/assets/img/civ/babylon/mounted_archer.png"
import siegeTower from "~/assets/img/civ/babylon/siege_tower.png"
import civImage from "~/assets/img/civ/babylon/civ.webp"

usePageSeo("The Babylonians - Age Of Empires Online Celeste")

const strengths = [
  "Ox Carts",
  "Very powerful Economy",
  "Gardens",
  "Cheap Wooden Walls that can be upgraded later",
  "Versatile Stable Units",
  "Sustained fights and constantly trading Armies"
]

const weaknesses = [
  "Fairly weak Navy",
  "Ox Carts can be difficult to replace over long distances",
  "Expensive Gardens that are costly to replace"
]

const keyUnits = [
  {
    name: "Shield Bearer",
    img: shieldBearer
  },
  {
    name: "Lancer",
    img: lancer
  },
  {
    name: "Mounted Archer",
    img: mountedArcher
  },
  {
    name: "Siege Tower",
    img: siegeTower
  }
]
</script>
