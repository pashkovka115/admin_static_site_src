<template>
  <BaseModal title="Авторизация" v-if="!auth" :width="300">
    <template v-slot:body>
      <div class="container-fluid">
        <input type="password" class="color-black" placeholder="Пароль" @keyup.enter="login" v-model="password">
        <div class="row" v-if="loginError">
          <span class="login-error">Не верный пароль! Пароль должен быть не менее пяти символов.</span>
        </div>
        <button class="btn btnGreen" type="button" @click="login">Вход</button>
      </div>
    </template>
  </BaseModal>
</template>

<script>
import BaseModal from "@/js/components/UI/BaseModal.vue";

export default {
  name: "Auth",
  components: {BaseModal},
  data() {
    return {
      loginError: false,
      auth: false,
      password: ''
    }
  },
  methods: {
    login() {
      if (this.password.length < 5) {
        this.loginError = true
        return;
      }
      const url = '/admin/api/auth@login'

      return this.axios({
        method: 'post',
        url: url,
        headers: {'Content-Type': 'application/x-www-form-urlencoded'},
        data: {
          password: this.password,
        },
      })
          .then((res) => {
            this.auth = res.data.auth
            if (!this.auth) {
              this.loginError = true
              return;
            }
            window.location.replace('/admin');
          })
    },
    logout() {
      const settings = this.$settings
      const url = settings.home_url + settings + '/admin/api/auth@logout'
      this.axios
          .get(url)
          .then(() => {
            window.location.replace('/');
          })
    },
  },
  created() {
    const settings = this.$settings
    const url = settings.home_url + settings + '/admin/api/auth@check'

    this.axios({
      method: 'get',
      url: url,
    })
        .then((response) => {
          this.auth = response.data.auth
        });
  }
}
</script>


<style scoped lang="scss">

</style>