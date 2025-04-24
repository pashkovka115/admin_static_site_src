<template>
  <BaseModal title="Вы хотите...?" v-if="showConfirm" @close="showConfirm = false">
    <template v-slot:body>
      You confirm?
    </template>
  </BaseModal>
</template>

<script>


import BaseModal from "@/js/components/UI/BaseModal.vue";

const Component = {
  name: 'ConfirmDialog',
  components: {BaseModal},
  data() {
    return {
      showConfirm: true
    }
  },
  methods: {
    resetState() {

    },
    handleClickButton() {

    },
    handleClickOverlay() {

    },
    handleKeyUp() {

    },
    open() {

    }
  },
  mounted() {

  },
  beforeDestroy() {
    // document.removeEventListener('keyup', this.handleKeyUp)
  }
}

export default Component
</script>

<style>

</style>
