const BASE_URL = process.env.BASE_URL || "http://localhost:3000"
const TITLE = "Age Of Empires Online - Project Celeste"
const SITE_NAME = "Age of Empires Online - Project Celeste"
const DESCRIPTION =
  "A fan-made community server that brings the excellent Age of Empires Online back to life! Complete co-op quests with your friends or challenge their skills in the PvP arena. Join the community and participate in tournaments or gain high level gear in co-op quests!"
const OG_IMAGE = `${BASE_URL}/img/og_logo_roman.png`

export default defineNuxtConfig({
  modules: ["@nuxt/eslint"],
  compatibilityDate: "2026-12-01",
  devtools: { enabled: true },

  runtimeConfig: {
    public: { baseUrl: BASE_URL }
  },

  app: {
    pageTransition: { name: "fade", mode: "out-in" },
    head: {
      htmlAttrs: { lang: "en" },
      title: TITLE,
      meta: [
        { name: "description", content: DESCRIPTION },
        { property: "og:site_name", content: SITE_NAME },
        { property: "og:title", content: TITLE },
        { property: "og:type", content: "website" },
        { property: "og:description", content: DESCRIPTION },
        { property: "og:image", content: OG_IMAGE },
        { property: "og:image:width", content: "400" },
        { property: "og:image:height", content: "400" },
        { name: "twitter:card", content: "summary" },
        { name: "twitter:title", content: TITLE },
        { name: "twitter:description", content: DESCRIPTION },
        { name: "twitter:image", content: OG_IMAGE }
      ],
      link: [
        ...[16, 32, 64, 128, 256].map((size) => ({
          rel: "icon" as const,
          type: "image/png" as const,
          sizes: `${size}x${size}` as const,
          href: `/favicon/WebsiteLogo_${size}.png`
        })),
        {
          rel: "preload",
          as: "font",
          type: "font/woff2",
          href: "/fonts/AshleyCrawfordMT-Bold.woff2",
          crossorigin: "anonymous"
        },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Arimo&display=swap"
        }
      ]
    }
  },

  css: [
    "@mdi/font/css/materialdesignicons.min.css",
    "~/assets/styles/main.scss"
  ],

  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          // Makes the theme variables available in every component
          additionalData: '@use "~/assets/styles/vars" as *;\n',
          // Bulma 0.9 predates the Sass module system
          quietDeps: true,
          silenceDeprecations: ["import", "global-builtin", "color-functions"]
        }
      }
    }
  }
})
