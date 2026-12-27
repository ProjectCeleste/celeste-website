import prettier from "eslint-config-prettier"
import withNuxt from "./.nuxt/eslint.config.mjs"

export default withNuxt(prettier, {
  rules: {
    // Only used with content written in this repository
    "vue/no-v-html": "off",
    // Optional props are declared with TypeScript
    "vue/require-default-prop": "off",
    "vue/multi-word-component-names": "off"
  }
})
