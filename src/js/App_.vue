<template>
<div class="wrapper_panel">
  <Header/>
  <ConfirmDialog/>
</div>
</template>

<script>
import Header from "@/js/components/Header.vue";
import ConfirmDialog from '@/js/components/UI/ConfirmDialog.vue'

export default {
  name: "App",
  components: {Header, ConfirmDialog},
  mounted() {
    this.$store.dispatch('setSettings', this.$settings)
  }
}
</script>


<style scoped lang="scss">

</style>