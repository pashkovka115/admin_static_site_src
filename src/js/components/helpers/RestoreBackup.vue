<template>
  <button class="btn btnGreen btnSm" @click="loadListBackups">Восстановить из архива</button>

  <BaseModal title="Восстановить из архива" v-if="showBackup" @close="close">
    <template v-slot:body>
      <ul class="list-group list-group-flush">
        <li class="list-group-item" v-for="item in getBackupList">
          <a href="#" @click.prevent="restorePage(item)"><span class="color-green">Восстановить</span> {{ item.page }}</a>
          &nbsp;
          <a href="#" @click.prevent="deletePage(item)" class="color-danger">Удалить</a>
          <br>
          <small>{{item.time}}</small>
        </li>
      </ul>
    </template>
  </BaseModal>



</template>

<script>
import BaseModal from "@/js/components/UI/BaseModal.vue";

export default {
  name: "RestoreBackup",
  components: {BaseModal},
  data(){
    return {
      showBackup: false,
      listPages: [
        { "page": "index.html", "file": "/6809cc7515650.html", "time": "08:30:29 24-04-2025" },
        {
          "page": "index.html",
          "file": "/6808b701e0e5b.html",
          "time": "12:46:41 23-04-2025"
        },
        {
          "page": "index.html",
          "file": "/6808b70d41406.html",
          "time": "12:46:53 23-04-2025"
        },
        {
          "page": "politics.html",
          "file": "/6808b86f22873.html",
          "time": "12:52:47 23-04-2025"
        },
        {
          "page": "politics.html",
          "file": "\/6808b88550a4f.html",
          "time": "12:53:09 23-04-2025"
        },
        {
          "page": "index.html",
          "file": "/6808c1d557165.html",
          "time": "13:32:53 23-04-2025"
        },
      ]
    }
  },
  methods:{
    loadListBackups(){
      this.showBackup = true
      this.$store.dispatch('getBackup')
    },
    close(){
      this.showBackup = false
    },
    async restorePage(item) {
      console.log(item)
      await this.$store.dispatch('restorePage', item)
      location.reload()
    },
    async deletePage(item) {
      await this.$store.dispatch('deleteBackupPage', item)
      this.showBackup = false
    },
  },
  computed:{
    getBackupList(){
      let params = window.location.search
          .replace('?', '')
          .split('&')
          .reduce(
              function (p, e) {
                var a = e.split('=');
                p[decodeURIComponent(a[0])] = decodeURIComponent(a[1]);
                return p;
              },
              {}
          );

      let pages = this.$store.getters.getBackupList

      const isValidJSON = str => {
        try {
          JSON.parse(str);
          return true;
        } catch (e) {
          return false;
        }
      };

      let filtered = {}
      if ('page' in params){
        if (isValidJSON(pages)){
          let obj = JSON.parse(pages)
          filtered = obj.filter((backup) => {
            return (backup.page === params['page']);
          });
        }
      }

      return filtered
    }
  }
}
</script>


<style scoped lang="scss">

</style>