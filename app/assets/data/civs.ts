import greek from "~/assets/img/civ/greek.webp"
import greekCharacter from "~/assets/img/civ/greek_character.webp"
import egypt from "~/assets/img/civ/egypt.webp"
import egyptCharacter from "~/assets/img/civ/egypt_character.webp"
import celt from "~/assets/img/civ/celt.webp"
import celtCharacter from "~/assets/img/civ/celt_character.webp"
import persia from "~/assets/img/civ/persia.webp"
import persiaCharacter from "~/assets/img/civ/persia_character.webp"
import babylon from "~/assets/img/civ/babylon.webp"
import babylonCharacter from "~/assets/img/civ/babylon_character.webp"
import norse from "~/assets/img/civ/norse.webp"
import norseCharacter from "~/assets/img/civ/norse_character.webp"
import roman from "~/assets/img/civ/roman.webp"
import romanCharacter from "~/assets/img/civ/roman_character.webp"
import indian from "~/assets/img/civ/indian.webp"
import indianCharacter from "~/assets/img/civ/indian_character.webp"

import type { CivKey } from "~/types/quiz"

const civs: Record<
  CivKey,
  { name: string; description: string; icon: string; character: string }
> = {
  g: {
    name: "Greeks",
    description:
      "The Greeks are the generalist civilization of Age of Empires Online. Their gameplay is very straightforward and rock-paper-scissor oriented, giving them a clear answer to anything thrown at them. They are a great first choice for any beginner. Use the Greeks' mighty Hoplites to tank in the frontlines while your Gastraphetes, Ballistas and other Ranged units rain death on your opponent. Use Hippikons to flank enemy backlines and take out their key units in battle.",
    icon: greek,
    character: greekCharacter
  },
  e: {
    name: "Egyptians",
    description:
      "The most notable difference between Egyptians and other civilizations is their age-up and empowerment mechanics. They are able to age up by building Temples instead of researching a technology in their Town Center. Each of those temples provide them with unique and powerful priests that can be used for economic, military and utility purposes. They have access to powerful War Elephants and Elephant Archers in their Fortress and their barracks units are cheap and very quick to produce. Just when you thought you've won against the Egyptians, another stampede of powerful Elephants, Slingers, Axemen and Spearmen come swarming your way.",
    icon: egypt,
    character: egyptCharacter
  },
  c: {
    name: "Celts",
    description:
      "The Celts offer a unique gameplay experience unlike any other civilization by their incredibly strong Infantry Units and powerful Druids - who heal friendly units in battle and giving them a damage boost while doing so - and their ability to get temporary boosts through ritual animal sacrifices. Even though their Unit roster may have more holes in it than any other civilization, their brute force and frightening mobility makes for a potentially risky but very rewarding experience.",
    icon: celt,
    character: celtCharacter
  },
  p: {
    name: "Persians",
    description:
      "The Persians use Toggle Techs, which are a unique mechanic that offer powerful bonuses while having a cost in return. Able to be toggled on and off at any moment's notice, they allow the Persians to adjust their stategy on the fly and adapt to any situation. Command the powerful Persian Immortals, who posses both a Melee and a Ranged attack and can decimate any Infantry unit in their wake, or the mighty Asabaras, extremely versatile and well-rounded Cavalry units who join the fight as early as Age 2. In the lategame, you have access to War Wagons that can tear enemy Ranged Units to shreds with ease, all while the tanky Sparabara withstand large amounts of punishment at the front lines.",
    icon: persia,
    character: persiaCharacter
  },
  b: {
    name: "Babylonians",
    description:
      "The Babylonians are unique in that they have access to the Ox Cart - a mobile storehouse that follows your Villagers around, eliminating the need to constantly replace storehouses, saving you lots of resources and greatly boosting your Economy. Even though the Babylonians have access to a Military on par with other civilizations, you will find yourself securing an advantage and winning the game when utilizing their incredibly powerful Economic upgrades and their Gardens, which reduce the training and research time of all Buildings while also granting you a trickle of Food.",
    icon: babylon,
    character: babylonCharacter
  },
  n: {
    name: "Norse",
    description:
      "The Norse make an epic return from Age of Mythology. Many of the mechanics players remember from the Norse in Age of Mythology are back - such as being able to construct Military Buildings with your Infantry Units and always being on the offensive. The Norse also have access to War Dogs, fast, mobile Units that cost no population (but have a Build Limit) that can greatly slow down enemy Units, allowing your Army to catch up and send them to their demise. When playing the Norse, you will find that you will always be in control of the map. Use your map control wisely to secure yourself an advantage!",
    icon: norse,
    character: norseCharacter
  },
  r: {
    name: "Romans",
    description:
      "The Romans bring a new aspect to Age of Empires Online - Officers. Officers are powerful, semi-heroic Units that greatly impact battles and increase the effectiveness of your other Units. Having Officers in your army can quickly make the difference between a decisive victory and a crushing defeat. The Romans are fairly well-rounded, like their Greek counterparts, but are also generally more expensive and even more bottle-necked by their Economy. Utilize Roman Engineers to greatly speed up Building construction while your Villagers spend more time gathering resources rather than constructing Buildings.",
    icon: roman,
    character: romanCharacter
  },
  i: {
    name: "Indians",
    description:
      "The Indians bring Choose-One Techs onto the battlefield, which is a unique mechanic that allows them to choose one of multiple powerful upgrades that can greatly improve their army and economy. They also have access to Gatherer Elephants - a specialist worker unit that gathers resources much faster than Villagers, but cannot repair any buildings and can only construct Plantations, which is a unique Indian Farm that can be utilized by more than one gatherer. In the lategame, you have access to Juggernauts which are extremely powerful but also extremely expensive armored Elephant units that can dominate any fight, but are very costly to replace if lost, and also vulnerable to enemy Priest units.",
    icon: indian,
    character: indianCharacter
  }
}

export default civs
