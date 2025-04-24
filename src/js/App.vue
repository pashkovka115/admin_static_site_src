<template>
  <div class="wrapper_panel">
    <Header/>
    <ImageUpload/>
  </div>
</template>

<script>
import Header from "@/js/components/Header.vue";
import ImageUpload from "@/js/components/pages/ImageUpload.vue";

export default {
  name: "App",
  components: {ImageUpload, Header},
  methods: {

  },
  mounted() {
    this.$store.dispatch('setSettings', this.$settings)
  }
}
</script>


<style scoped lang="scss">

</style>