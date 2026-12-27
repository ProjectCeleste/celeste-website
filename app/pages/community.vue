<template>
  <section class="section is-vcentered">
    <div class="container">
      <div class="columns is-multiline is-centered">
        <div
          v-for="(link, index) in links"
          :key="index"
          class="column is-4-desktop is-6"
        >
          <div class="card is-fullheight">
            <div class="card-content has-text-centered is-fullheight">
              <a
                rel="nofollow"
                :href="link.url"
                target="_blank"
                class="community-site-title title has-text-gold is-flex is-flex-column is-centered is-fullheight"
              >
                <img :src="link.icon" class="community-icon" />
                <span>{{ link.title }}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import forumsLogo from "~/assets/img/community/Forums_Logo.webp"
import discordLogo from "~/assets/img/community/Discord_Logo.webp"
import redditLogo from "~/assets/img/community/RedditLogo.webp"
import fBLogo from "~/assets/img/community/FB_Logo.webp"
import twitterLogo from "~/assets/img/community/Twitter_Logo.webp"
import instaLogo from "~/assets/img/community/Insta_Logo.webp"
import youtubeLogo from "~/assets/img/community/YoutubeLogo.webp"
import twitchLogo from "~/assets/img/community/TwitchLogo.webp"
import champModeWebsiteIcon from "~/assets/img/community/ChampModeWebsiteIcon.webp"
import itemSearchIcon from "~/assets/img/community/ItemSearch_Icon.webp"
import statsToolIcon from "~/assets/img/community/Stats_Tool_Icon.webp"

usePageSeo("Community Sites - Age Of Empires Online Celeste")

const links = [
  {
    title: "Forums",
    url: "https://forums.projectceleste.com/",
    icon: forumsLogo
  },
  {
    title: "Discord",
    url: "https://discordapp.com/invite/YbkZ9GZ",
    icon: discordLogo
  },
  {
    title: "Reddit",
    url: "https://www.reddit.com/r/projectceleste",
    icon: redditLogo
  },
  {
    title: "Facebook",
    url: "https://www.facebook.com/ProjectCelesteAoEO",
    icon: fBLogo
  },
  {
    title: "Twitter",
    url: "http://twitter.com/aoeoceleste",
    icon: twitterLogo
  },
  {
    title: "Instagram",
    url: "https://www.instagram.com/aoeo_projectceleste/",
    icon: instaLogo
  },
  {
    title: "Youtube",
    url: "https://www.youtube.com/c/ProjectCeleste",
    icon: youtubeLogo
  },
  {
    title: "Twitch",
    url: "https://www.twitch.tv/projectceleste",
    icon: twitchLogo
  },
  {
    title: "Champion Mode",
    url: "https://champion.projectceleste.com/",
    icon: champModeWebsiteIcon
  },
  {
    title: "Item Search",
    url: "https://search.projectceleste.com/",
    icon: itemSearchIcon
  },
  {
    title: "Unit Builder",
    url: "https://unitstats.projectceleste.com/",
    icon: statsToolIcon
  }
]
</script>

<style lang="scss" scoped>
.section {
  background-image: url("~/assets/img/background_9.jpg");
}

.community-site-title {
  font-size: $size-4;

  .community-icon {
    max-width: 150px;
    max-height: 150px;
    height: 150px;
    width: 100%;
    margin: auto;
  }

  & > span {
    margin-top: 1rem;
  }
}
</style>
