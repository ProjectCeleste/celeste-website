<template>
  <Civilization
    name="Romans"
    subtitle="Quality over Quantity"
    :strengths="strengths"
    :weaknesses="weaknesses"
    :key-units="keyUnits"
    :img="civImage"
  >
    <p class="content">
      The Romans bring a new aspect to Age of Empires Online - Officers.
    </p>
    <p class="content">
      Officers are powerful, semi-heroic Units that greatly impact battles and
      increase the effectiveness of your other Units. Having Officers in your
      army can quickly make the difference between a decisive victory and a
      crushing defeat.
    </p>
    <p class="content">
      The Romans Units are fairly well-rounded, like their Greek counterparts,
      but are also generally more expensive and even more bottle-necked by their
      Economy.
    </p>
    <p class="content">
      Utilize Roman Engineers to greatly speed up Building construction while
      your Villagers spend more time gathering resources rather than
      constructing Buildings.
    </p>
  </Civilization>
</template>

<script setup lang="ts">
import legionary from "~/assets/img/civ/roman/legionary.png"
import centurion from "~/assets/img/civ/roman/centurion.png"
import scorpio from "~/assets/img/civ/roman/scorpio.png"
import onager from "~/assets/img/civ/roman/onager.png"
import civImage from "~/assets/img/civ/roman/civ.webp"

usePageSeo("The Romans - Age Of Empires Online Celeste")

const strengths = [
  "Officers",
  "Very strong Siege Units",
  "Well-rounded Military",
  "Lategame Military Strength",
  "Pop Efficient (Strong in the lategame)"
]

const weaknesses = [
  "Mobility",
  "Lategame Economy Strength",
  "Expensive Units",
  "No access to early healing"
]

const keyUnits = [
  {
    name: "Legionary",
    img: legionary
  },
  {
    name: "Centurion",
    img: centurion
  },
  {
    name: "Scorpio",
    img: scorpio
  },
  {
    name: "Onager",
    img: onager
  }
]
</script>
