<template>
  <Civilization
    name="Norse"
    subtitle="Constant Aggression"
    :strengths="strengths"
    :weaknesses="weaknesses"
    :key-units="keyUnits"
    :img="civImage"
  >
    <p class="content">
      The Norse make an epic return from Age of Mythology. Many of the mechanics
      players remember from the Norse in Age of Mythology are back - such as
      being able to construct Military Buildings with your Infantry Units and
      always being on the offensive.
    </p>
    <p class="content">
      The Norse also have access to War Dogs, fast, mobile Units that cost no
      population (but have a Build Limit) that can greatly slow down enemy
      Units, allowing your Army to catch up and send them to their demise.
    </p>
    <p class="content">
      When playing the Norse, you will find that you will always be in control
      of the map. Use your map control wisely to secure yourself an advantage!
    </p>
  </Civilization>
</template>

<script setup lang="ts">
import throwingAxeman from "~/assets/img/civ/norse/throwing_axeman.png"
import raider from "~/assets/img/civ/norse/raider.png"
import berserker from "~/assets/img/civ/norse/berserker.png"
import chief from "~/assets/img/civ/norse/chief.png"
import civImage from "~/assets/img/civ/norse/civ.webp"

usePageSeo("The Norse - Age Of Empires Online Celeste")

const strengths = [
  "Extremely Aggressive",
  "Map Control in the early game",
  "War Dogs",
  "Ability to construct Military Buildings with Infantry",
  "Access to two Scouts",
  "Lots of Barracks Units"
]

const weaknesses = [
  "Lack of powerful lategame Siege Units",
  "Sustained fights",
  "No access to early healing"
]

const keyUnits = [
  {
    name: "Throwing Axeman",
    img: throwingAxeman
  },
  {
    name: "Raider",
    img: raider
  },
  {
    name: "Berserker",
    img: berserker
  },
  {
    name: "Chief",
    img: chief
  }
]
</script>
