<template>
<!--  <button class="btn btnPrimary btnSm" @click="loadListPages">Выбрать страницу</button>-->
<!--  &nbsp;-->
<!--  <button class="btn btnDanger btnSm" @click="savePage">Сохранить</button>-->

  <BaseModal title="Список файлов для редактирования" v-show="showListPages" @close="showListPages = false">
    <template v-slot:body>
      <ul class="list-group list-group-flush" v-if="getListPages.length > 0" style="overflow: scroll; max-height: 400px">
        <li class="list-group-item" v-for="page in getListPages">
          <a href="#" @click.prevent="openPage(page)">{{ page }}</a>
        </li>
      </ul>
      <div v-else><p>Нет файлов для отображения</p></div>
    </template>
  </BaseModal>

  <div v-if="loading">
    <Spinner/>
  </div>
</template>

<script>
import BaseModal from "@/js/components/UI/BaseModal.vue";
import Spinner from "@/js/components/UI/Spinner.vue";

export default {
  name: "ListPages",
  components: {Spinner, BaseModal},
  data() {
    return {
      // loading: false,
      showListPages: false,
      nodes: {},
    }
  },
  computed: {
    getListPages() {
      return this.$store.getters.getListPages
    },
    loading() {
      return this.$store.getters.getLoading
    }
  },
  methods: {
    loadListPages() {
      this.showListPages = true
      this.$store.dispatch('getListPages')
    },
    openPage(name) {
      this.showListPages = false
      window.location.href = window.location.href + '?page=' + name

      if (window.history.replaceState) {
        window.history.replaceState(null, null, window.location.href);
      }
      window.location = '/admin/api/page@getPage?page=' + name;

    },
    async savePage() {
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

      let nodes = this.nodes
      await this.$store.dispatch('saveNodesFromPage', JSON.stringify({nodes, page: params['page']}))

      this.$toast.open({
        message: 'Данные сохранены!',
        type: 'success',
      });
    }
  },
  mounted() {
    let nodes = document.querySelectorAll('text-editor')
    nodes.forEach((el) => {
      el.addEventListener('input', () => {
        let id = el.getAttribute('nodeid')
        let attr = 'nodeid_' + id
        this.nodes[attr] = {nodeid: id, text: el.innerText}
      })
      if (el.parentNode.nodeName === 'A' || el.parentNode.nodeName === 'BUTTON') {
        el.addEventListener('contextmenu', (ev) => {
          ev.preventDefault();
          el.contentEditable = 'true';
          el.focus();
        });
      }
      el.addEventListener('blur', () => {
        el.removeAttribute('contenteditable');
      })
      el.addEventListener('keypress', (ev) => {
        if (ev.keyCode === 13) {
          el.blur();
        }
      });
      el.addEventListener('click', () => {
        el.contentEditable = 'true';
        el.focus();
      });
    });
  }
}
</script>
