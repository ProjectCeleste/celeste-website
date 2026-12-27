<template>
  <section class="section is-vcentered">
    <div class="container">
      <div class="card">
        <header class="card-header">
          <div class="card-header-title is-flex-column has-text-centered">
            <h2 class="title is-3 has-text-gold">Personality Test</h2>
            <h3 class="subtitle has-text-grey-lighter">
              Discover the civilization that suits you the most!
            </h3>
          </div>
        </header>
        <div class="card-content quiz-container is-flex is-flex-column">
          <BQuestion
            v-if="!completed"
            class="z-front"
            :class="animation"
            :question="questions[currentQuestion]!"
            :answer="answers[currentQuestion]"
            :back-disabled="currentQuestion === 0 || transitioning"
            :submit-disabled="transitioning"
            @submit="onSubmit"
            @back="onBack"
          />
          <div
            v-else
            :class="animation"
            class="columns is-gapless z-front results-container is-centered is-vcentered is-marginless"
          >
            <div class="column">
              <h3 class="title is-3 is-flex is-vcentered has-text-white">
                <img class="civ-shield" :src="matchedCiv.icon" />
                <span>{{ matchedCiv.name }}</span>
              </h3>
              <p class="content">
                {{ matchedCiv.description }}
              </p>

              <p class="content has-text-centered">
                <NuxtLink
                  :to="civLink(matchedCiv)"
                  class="button is-primary has-text-ashley"
                >
                  Read more
                </NuxtLink>

                <button
                  class="button is-primary has-text-ashley"
                  @click="restart"
                >
                  Try again
                </button>
              </p>
              <div>
                <BCollapse :open="false">
                  <template #header
                    ><span
                      >See how you scored for every civilization</span
                    ></template
                  >
                  <template #content>
                    <BProgress
                      v-for="{ civ, score } in sortedScores"
                      :key="civ"
                      :img="civs[civ].icon"
                      :value="score"
                      :max="maxScore"
                      :title="civs[civ].name"
                      class="is-marginless"
                      @click="navigateTo(civLink(civs[civ]))"
                    />
                  </template>
                </BCollapse>
              </div>
            </div>
            <div class="column is-narrow is-hidden-touch">
              <img :src="matchedCiv.character" class="quiz-result-character" />
            </div>
          </div>
          <div class="z-back steps-container is-hidden-mobile">
            <BSteps :steps="questions.length" :current-step="currentStep" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import civs from "~/assets/data/civs"
import questionData from "~/assets/data/personality_quiz_questions.json"
import type { CivKey, QuizQuestion } from "~/types/quiz"

usePageSeo("Personality Test - Age Of Empires Online Celeste")

const ANIMATION_DURATION = 500

const questions: QuizQuestion[] = questionData
// Ties go to the civilization listed first
const civKeys: CivKey[] = ["g", "e", "c", "p", "r", "b", "n", "i"]

const currentQuestion = ref(0)
// Ahead of currentQuestion while the outgoing question is animating
const currentStep = ref(0)
const transitioning = ref(false)
const animation = ref("")
const answers = ref(questions.map(() => -1))

const completed = computed(() => currentQuestion.value === questions.length)

const sortedScores = computed(() => {
  const score = (civ: CivKey) =>
    questions.reduce(
      (total, question, i) =>
        total + (question.options[answers.value[i]!]?.score[civ] ?? 0),
      0
    )
  return civKeys
    .map((civ) => ({ civ, score: score(civ) }))
    .sort((a, b) => b.score - a.score)
})
const maxScore = computed(() => sortedScores.value[0]!.score)
const matchedCiv = computed(() => civs[sortedScores.value[0]!.civ])

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

async function goTo(step: number, outClass: string, inClass: string) {
  transitioning.value = true
  currentStep.value = step
  animation.value = outClass
  await wait(ANIMATION_DURATION)
  currentQuestion.value = step
  animation.value = inClass
  await wait(ANIMATION_DURATION)
  animation.value = ""
  transitioning.value = false
}

function onSubmit(option: number) {
  answers.value[currentQuestion.value] = option
  goTo(currentStep.value + 1, "slide-out-left", "slide-in-right")
}

function onBack() {
  goTo(currentStep.value - 1, "slide-out-right", "slide-in-left")
}

function restart() {
  currentQuestion.value = 0
  currentStep.value = 0
}

const civLink = (civ: { name: string }) =>
  `/civilizations/${civ.name.toLowerCase()}`
</script>

<style lang="scss" scoped>
.section {
  background-image: url("~/assets/img/background_1.webp");
}

.results-container {
  margin: 0;
}

.civ-shield {
  height: 45px;
  width: 45px;
  margin-right: 0.5rem;

  + span {
    line-height: 45px;
  }
}

.quiz-result-character {
  width: 321px;
  height: 308px;
}

.steps-container {
  margin-top: 1.25rem;
}

.b-progress:hover {
  cursor: pointer;
}
</style>
