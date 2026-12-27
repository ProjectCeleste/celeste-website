<template>
  <Civilization
    name="Celts"
    subtitle="High Octane Gameplay"
    :strengths="strengths"
    :weaknesses="weaknesses"
    :key-units="keyUnits"
    :img="civImage"
  >
    <p class="content">
      The Celts offer a unique gameplay experience unlike any other civilization
      by their incredibly strong Infantry Units and powerful Druids - who heal
      friendly units in battle and giving them a damage boost while doing so -
      and their ability to get temporary boosts through ritual animal
      sacrifices.
    </p>
    <p class="content">
      Even though their Unit roster may have more holes in it than any other
      civilization, their brute force and frightening mobility makes for a
      potentially risky but very rewarding experience.
    </p>
  </Civilization>
</template>

<script setup lang="ts">
import swordsman from "~/assets/img/civ/celt/swordsman.png"
import druid from "~/assets/img/civ/celt/druid.png"
import woadraider from "~/assets/img/civ/celt/woadraider.png"
import champion from "~/assets/img/civ/celt/champion.png"
import civImage from "~/assets/img/civ/celt/civ.webp"

usePageSeo("The Celts - Age Of Empires Online Celeste")

const strengths = [
  "Fast age up",
  "Raiding and early game strength",
  "Strong Infantry",
  "High Mobility",
  "High Damage",
  "Sustained fights"
]

const weaknesses = [
  "Low Health",
  "Lack of powerful lategame Siege Units",
  "Only one Warship"
]

const keyUnits = [
  {
    name: "Long Swordsman",
    img: swordsman
  },
  {
    name: "Druid",
    img: druid
  },
  {
    name: "Woad Raider",
    img: woadraider
  },
  {
    name: "Champion",
    img: champion
  }
]
</script>
