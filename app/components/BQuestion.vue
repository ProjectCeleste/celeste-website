<template>
  <div class="question is-flex is-flex-column">
    <h4 class="subtitle has-text-white has-text-centered">
      {{ question.title }}
    </h4>
    <div class="field">
      <div
        v-for="(option, i) in question.options"
        :key="i"
        class="question-option"
      >
        <input
          :id="'option-checkbox-' + question.id + '-' + i"
          v-model="selectedOption"
          class="question-radio"
          type="radio"
          :name="'option-' + question.id"
          :value="i"
        />
        <label :for="'option-checkbox-' + question.id + '-' + i">
          {{ option.title }}
        </label>
      </div>
    </div>
    <div class="columns is-variable is-1 is-mobile is-centered">
      <div class="column is-narrow">
        <button
          class="button is-info"
          title="Previous question"
          :disabled="backDisabled"
          @click="emit('back')"
        >
          <BIcon icon="chevron-left" size="is-medium" icon-size="mdi-24px" />
        </button>
      </div>
      <div class="column submit-container">
        <button
          class="button is-info is-fullwidth"
          :disabled="submitDisabled || selectedOption < 0"
          @click="emit('submit', selectedOption)"
        >
          Submit
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { QuizQuestion } from "~/types/quiz"

const {
  question,
  answer = -1,
  backDisabled = false,
  submitDisabled = false
} = defineProps<{
  question: QuizQuestion
  /** Index of the previously submitted option, or -1 */
  answer?: number
  backDisabled?: boolean
  submitDisabled?: boolean
}>()

const emit = defineEmits<{
  back: []
  submit: [option: number]
}>()

const selectedOption = ref(answer)

watch(
  () => question.id,
  () => {
    selectedOption.value = answer
  }
)
</script>

<style lang="scss" scoped>
.question {
  margin: auto;
  max-width: 100%;
}

.question-option {
  margin: 0.75rem 0;
}

// The native radio is hidden but stays focusable, its label draws the control
.question-radio {
  position: absolute;
  opacity: 0;

  & + label {
    position: relative;
    margin-right: 0.5em;
    padding: 0.2rem 0.5rem 0.2rem 2rem;
    line-height: 1.5rem;
    vertical-align: middle;
    cursor: pointer;

    &::before,
    &::after {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      width: 1.5rem;
      height: 1.5rem;
      border-radius: 50%;
    }

    &::before {
      border: 0.1rem solid $grey-lighter;
    }

    &::after {
      display: none;
      background: $info;
      transform: scale(0.5);
    }
  }

  &:hover + label::before,
  & + label:hover::before {
    border-color: $info;
  }

  &:checked + label::after {
    display: block;
  }

  &:focus-visible + label::before {
    outline: 1px dotted $grey-light;
  }
}

.field {
  align-self: center;
}

@media screen and (min-width: $tablet) {
  .submit-container {
    max-width: 230px;
  }
}
</style>
