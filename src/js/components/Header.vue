<template>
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
                    <ListPages/>
                  </li>
                  <li>
                    <a href="">Инструменты</a>
                    <ul class="dropdown">
                      <li>
                        <NormalizeLinks/>
                      </li>
                      <li>
                        <RestoreBackup/>
                      </li>
                    </ul>
                  </li>
                </ul>
              </nav>
            </div>

          </div>
        </div>
        <div class="col-4">
          <ul class="navbar-list">
            <li class="navbar-item" v-for="link in links" :key="link.alias">
              <a class="navbar-link" :href="link.url" :target="link.target">{{ link.title }}</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </header>
</template>

<script>
// todo: переделать настройки
import settings from '@/copy_files/api/settings.json'
import ListPages from "@/js/components/pages/ListPages.vue";
import NormalizeLinks from "@/js/components/helpers/NormalizeLinks.vue";
import ImageUpload from "@/js/components/pages/ImageUpload.vue";
import RestoreBackup from "@/js/components/helpers/RestoreBackup.vue";

export default {
  components: {RestoreBackup, ImageUpload, ListPages, NormalizeLinks},
  data() {
    return {
      title: settings.title,
      links: settings.links,
      url: settings.home_url_admin,
      target: settings.target
    }
  },
  mounted() {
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