<template>
  <Civilization
    name="Indians"
    subtitle="Technology and Adaptability"
    :strengths="strengths"
    :weaknesses="weaknesses"
    :key-units="keyUnits"
    :img="civImage"
  >
    <p class="content">
      The Indians bring Choose-One Techs onto the battlefield, which is a unique
      mechanic that allows them to choose one of multiple powerful upgrades that
      can greatly improve their army and economy.
    </p>
    <p class="content">
      They also have access to Gatherer Elephants - a specialist worker unit
      that gathers resources much faster than Villagers, but cannot repair any
      buildings and can only construct Plantations, which is a unique Indian
      Farm that can be utilized by more than one gatherer.
    </p>
    <p class="content">
      In the lategame, you have access to Juggernauts which are extremely
      powerful but also extremely expensive armored Elephant units that can
      dominate any fight, but are very costly to replace if lost, and also
      vulnerable to enemy Priest units.
    </p>
  </Civilization>
</template>

<script setup lang="ts">
import gadaWarriorNormal from "~/assets/img/civ/indians/GadaWarrior_Normal.png"
import juggernautNormal from "~/assets/img/civ/indians/Juggernaut_Normal.png"
import bladeChariotNormal from "~/assets/img/civ/indians/BladeChariot_Normal.png"
import gathererElephantNormal from "~/assets/img/civ/indians/GathererElephant_Normal.png"
import civImage from "~/assets/img/civ/indians/civ.webp"

usePageSeo("The Indians - Age Of Empires Online Celeste")

const strengths = [
  "Choose-One Techs",
  "Powerful Elephant Units",
  "Diverse set of Military Units",
  "Gatherer Elephants and Plantations",
  "Powerful Military and Technology in the midgame"
]

const weaknesses = [
  "Lots of different Production Buildings",
  "No access to early healing",
  "Expensive Plantations that are costly to replace",
  "Susceptible to raids"
]

const keyUnits = [
  {
    name: "Gada Warrior",
    img: gadaWarriorNormal
  },
  {
    name: "Juggernaut",
    img: juggernautNormal
  },
  {
    name: "Blade Chariot",
    img: bladeChariotNormal
  },
  {
    name: "Gatherer Elephant",
    img: gathererElephantNormal
  }
]
</script>
