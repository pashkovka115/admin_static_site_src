<template>
  <BaseModal title="Вы хотите...?" v-if="showConfirm" @close="showConfirm = false">
    <template v-slot:body>

      <div id="modal-save" uk-modal>
        <div class="uk-modal-dialog uk-modal-body">
          <h2 class="uk-modal-title">Сохранение</h2>
          <p>Вы действитель хотите сохранить и опубликовать изменения?</p>
          <p class="uk-text-right">
            <button class="uk-button uk-button-default uk-modal-close" type="button">Отменить</button>
            <button class="uk-button uk-button-primary uk-modal-close" type="button" @click="">Сохранить
            </button>
          </p>
        </div>
      </div>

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
