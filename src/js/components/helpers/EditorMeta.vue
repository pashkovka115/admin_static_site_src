<template>
<!--  <button class="btn btnGreen btnSm" @click="loadListBackups">Восстановить из архива</button>-->

  <BaseModal title="Редактор тегов META" v-if="showMeta" @close="close">
    <template v-slot:body>
      <div class="">
        <form @submit.prevent="">
          <div class="">
            <input class="color-black" type="text" placeholder="Title" v-model="meta.title">
          </div>
          <div class="">
            <textarea class="color-black" rows="5" placeholder="Keywords" v-model="meta.keywords"></textarea>
          </div>
          <div class="">
            <textarea class="color-black" rows="5" placeholder="Description" v-model="meta.description"></textarea>
          </div>
        </form>
        <p class="text-right-line">
          <button class="btn btnGreen btnSm" type="button" @click="close">Отменить</button>
          <button class="btn btnDanger btnSm" type="button" @click="applayMeta">Применить</button>
        </p>
      </div>
    </template>
  </BaseModal>



</template>

<script>
import BaseModal from "@/js/components/UI/BaseModal.vue";

export default {
  name: "EditorMeta",
  components: {BaseModal},
  data(){
    return {
      showMeta: false,
      meta:{
        page: '',
        title: '',
        keywords: '',
        description: '',
      }
    }
  },
  methods:{
    open(){
      this.showMeta = true
      let title = document.querySelector('title')
      if (!!title){
        this.meta.title = title.innerHTML
      }else {
        this.meta.title = ''
      }

      let keywords = document.querySelector('meta[name=keywords]')
      if (!!keywords && keywords.hasAttribute('content')){
        this.meta.keywords = keywords.getAttribute('content')
      }else {
        this.meta.keywords = ''
      }

      let description = document.querySelector('meta[name=description]')
      if (!!description && description.hasAttribute('content')){
        this.meta.description = description.getAttribute('content')
      }else {
        this.meta.description = ''
      }
    },
    close(){
      this.showMeta = false
    },
    async applayMeta(){
      this.showMeta = false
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
      this.meta.page = params['page']
      await this.$store.dispatch('saveMeta', this.meta)
      location.reload()
    }
  },
  computed:{

  }
}
</script>


<style scoped lang="scss">

</style>