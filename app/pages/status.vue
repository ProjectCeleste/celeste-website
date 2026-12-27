<template>
  <section class="section is-vcentered">
    <div class="container is-flex is-centered">
      <div class="card is-narrow">
        <div class="card-header">
          <div class="columns card-header-title section-title">
            <div class="column">
              <h2
                class="title is-3 has-text-gold card-header-title is-centered"
              >
                Status
                <BIcon
                  icon="signal-variant"
                  size="is-large"
                  icon-size="mdi-48px"
                />
              </h2>
            </div>
          </div>
        </div>
        <div class="card-content">
          <div class="columns is-centered">
            <div class="column">
              <StatusItem
                title="Game Server"
                health="https://api.projectceleste.com/status/health"
                method="GET"
              />
              <StatusItem
                title="Forums"
                url="https://forums.projectceleste.com"
                health="https://forums.projectceleste.com/favicon.ico"
              />
              <StatusItem
                title="Downloads"
                url="https://github.com/ProjectCeleste/Celeste.Launcher/releases/latest/download/CelesteLauncher.zip"
                description="https://github.com/ProjectCeleste/Celeste.Launcher"
                health="https://downloads.projectceleste.com/favicon.ico"
              />
              <StatusItem
                title="REST API"
                url="https://api.projectceleste.com/gamedb/"
                description="https://api.projectceleste.com"
                health="https://api.projectceleste.com/gamedb/serverprotodata/Gr_Cap_Warehouse01"
                :ignore-body="true"
                method="GET"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
usePageSeo("Status - Age Of Empires Online Celeste")
</script>

<style lang="scss" scoped>
.section {
  background-image: url("~/assets/img/background_5.webp");
}
</style>
