<template>
  <iframe :src="getCurrentPage"></iframe>
</template>

<script>
export default {
  name: "IFrame",
  data() {
    return {
    }
  },
  methods: {

  },
  computed:{
    getCurrentPage(){
      let page = this.$store.getters.getCurrentPageName
      if (page){
        return this.$settings.home_url + '/' + page
      }
    }
  },
}
</script>


<style scoped lang="scss">

</style>