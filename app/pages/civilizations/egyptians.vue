<template>
  <Civilization
    name="Egyptians"
    subtitle="Powerful Elephants and Strength in Numbers"
    :strengths="strengths"
    :weaknesses="weaknesses"
    :key-units="keyUnits"
    :img="civImage"
  >
    <p class="content">
      The most notable difference between Egyptians and other civilizations is
      their age-up and empowerment mechanics. They are able to age up by
      building Temples instead of researching a technology in their Town Center.
      Each of those temples provide them with unique and powerful priests that
      can be used for economic, military and utility purposes.
    </p>
    <p class="content">
      They have access to powerful War Elephants and Elephant Archers in their
      Fortress and their barracks units are cheap and very quick to produce.
      Just when you thought you've won against the Egyptians, another stampede
      of powerful Elephants, Slingers, Axemen and Spearmen come swarming your
      way.
    </p>
  </Civilization>
</template>

<script setup lang="ts">
import axeman from "~/assets/img/civ/egypt/axeman.png"
import priestessOfRa from "~/assets/img/civ/egypt/priestess_of_ra.png"
import warElephant from "~/assets/img/civ/egypt/war_elephant.png"
import chariotArcher from "~/assets/img/civ/egypt/chariot_archer.png"
import civImage from "~/assets/img/civ/egypt/civ.webp"

usePageSeo("The Egyptians - Age Of Empires Online Celeste")

const strengths = [
  "Cheap, easy to replace Barracks Units",
  "Cost efficient Units",
  "Map Control in the early game",
  "Able to keep training Villagers while aging up",
  "Powerful and flexible Priest Units"
]

const weaknesses = [
  "Pop inefficient Barracks Units",
  "Somewhat vulnerable in the very early game",
  "Expensive Elephants that are costly to replace"
]

const keyUnits = [
  { name: "Axeman", img: axeman },
  {
    name: "Priestess of Ra",
    img: priestessOfRa
  },
  {
    name: "War Elephant",
    img: warElephant
  },
  {
    name: "Chariot Archer",
    img: chariotArcher
  }
]
</script>
