<template>
<!--  <button class="btn btnGreen btnSm" @click="normalizeLinks">Отремонтировать ссылки</button>-->
</template>

<script>
export default {
  name: "NormalizeLinks",
  methods:{
    normalizeLinks(){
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

      this.$store.dispatch('normalizeLinks', params['page'])
    }
  },
}
</script>
