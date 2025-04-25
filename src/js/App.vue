<template>
  <div class="wrapper_panel">
    <header class="navbar">
      <div class="container-fluid">
        <div class="row">
          <div class="col-2">
            <a :href="url" :target="target" class="navbar-logo" style="font-weight: 100">{{ title }}</a>
          </div>
          <div class="col-6">
            <div class="col-content">

              <div class="menu">
                <nav>
                  <ul>
                    <li>
                      <button class="btn btnPrimary btnSm" @click="loadListPages">Выбрать страницу</button>
                      <button class="btn btnDanger btnSm" @click="savePage">Сохранить</button>
                    </li>
                    <li>
                      <a href="">Инструменты</a>
                      <ul class="dropdown">
                        <li>
                          <button class="btn btnGreen btnSm" @click="normalizeLinks">Отремонтировать ссылки</button>
                        </li>
                        <li>
                          <button class="btn btnGreen btnSm" @click="loadListBackups">Восстановить из архива</button>
                        </li>
                        <li>
                          <button class="btn btnGreen btnSm" @click="openEditorMeta">Редактор META</button>
                        </li>
                      </ul>
                    </li>
                  </ul>
                </nav>
              </div>

              <ListPages ref="listPagesComponent"/>
              <RestoreBackup ref="backupComponent"/>
              <NormalizeLinks ref="normalizeLinksComponent"/>
              <EditorMeta ref="editorMetaComponent"/>
              <Auth ref="auth"/>

            </div>
          </div>
          <div class="col-4">
            <ul class="navbar-list">
              <li class="navbar-item" v-for="link in links" :key="link.alias">
                <a class="navbar-link" :href="link.url" :target="link.target">{{ link.title }}</a>
              </li>
              <li>
                <button class="btn btnGreen btnSm" @click="logout">Выйти</button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </header>
    <ImageUpload/>
  </div>
</template>

<script>
import ListPages from "@/js/components/pages/ListPages.vue";
import NormalizeLinks from "@/js/components/helpers/NormalizeLinks.vue";
import ImageUpload from "@/js/components/pages/ImageUpload.vue";
import RestoreBackup from "@/js/components/helpers/RestoreBackup.vue";
import EditorMeta from "@/js/components/helpers/EditorMeta.vue";
import Auth from "@/js/components/Auth.vue";

export default {
  name: "App",
  components: {Auth, EditorMeta, ListPages, NormalizeLinks, RestoreBackup, ImageUpload},
  data() {
    return {
      title: this.$settings.title,
      links: this.$settings.links,
      url: this.$settings.home_url_admin,
      target: this.$settings.target
    }
  },
  methods: {
    openEditorMeta(){
      this.$refs.editorMetaComponent.open()
    },
    loadListPages(){
      this.$refs.listPagesComponent.loadListPages()
    },
    savePage(){
      this.$refs.listPagesComponent.savePage()
    },
    loadListBackups(){
      this.$refs.backupComponent.loadListBackups()
    },
    normalizeLinks(){
      this.$refs.normalizeLinksComponent.normalizeLinks()
    },
    logout(){
      this.$refs.auth.logout()
    }
  },
  mounted() {
    this.$store.dispatch('setSettings', this.$settings)

    let links = document.querySelectorAll('.menu li a')
    links.forEach((el) => {
      el.addEventListener('click', (ev) => {
        ev.preventDefault()
      })
    })
  }
}
</script>


<style scoped lang="scss">

</style>