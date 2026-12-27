<template>
  <Civilization
    name="Greeks"
    subtitle="Perfect for beginners"
    :strengths="strengths"
    :weaknesses="weaknesses"
    :key-units="keyUnits"
    :img="civImage"
  >
    <p class="content">
      The Greeks are the generalist civilization of Age of Empires Online.
    </p>
    <p class="content">
      Their gameplay is very straightforward and rock-paper-scissor oriented,
      giving them a clear answer to anything thrown at them. They are a great
      first choice for any beginner.
    </p>
    <p class="content">
      Use the Greeks' mighty Hoplites to tank in the frontlines while your
      Gastraphetes, Ballistas and other Ranged units rain death on your
      opponent.
    </p>
    <p class="content">
      Use Hippikons to flank enemy backlines and take out their key units in
      battle.
    </p>
  </Civilization>
</template>

<script setup lang="ts">
import hoplite from "~/assets/img/civ/greek/hoplite.webp"
import gastra from "~/assets/img/civ/greek/gastra.webp"
import hippikon from "~/assets/img/civ/greek/hippikon.webp"
import ballista from "~/assets/img/civ/greek/ballista.webp"
import civImage from "~/assets/img/civ/greek/civ.webp"

usePageSeo("The Greeks - Age Of Empires Online Celeste")

const strengths = [
  "Well-rounded Military",
  "Hard Counter Units",
  "Pop Efficient (Strong in the lategame)",
  "Quick to advance in Technology"
]

const weaknesses = [
  "Mobility",
  "Lategame Economy Strength",
  "No access to early healing"
]

const keyUnits = [
  {
    name: "Hoplite",
    img: hoplite
  },
  {
    name: "Gastraphetes",
    img: gastra
  },
  {
    name: "Hippikon",
    img: hippikon
  },
  {
    name: "Ballista",
    img: ballista
  }
]
</script>
