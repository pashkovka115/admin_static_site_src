// main.js
import store from "@/store";
import axios from "axios";
import VueAxios from "vue-axios";

import {createApp} from "vue";
import App from '@/js/App.vue'

let settings = {}
axios({
    method: 'get',
    url: '/path/to/api/',
})
    .then((res) => {
        settings = res.data

        store.axios = axios;

        let app = createApp(App)
        app.use(VueAxios, axios);
        app.use(store)
        app.config.globalProperties.$settings = settings

        app.mount('#app')
    });

// App.vue
// ...
mounted()
{
    this.$store.dispatch('setSettings', this.$settings)
}
// ...
