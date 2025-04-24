import '@/scss/main.scss'
import store from "@/store";
import axios from "axios";
import VueAxios from "vue-axios";
import '@/js/lib/iframe-load'

import Vue, {createApp} from "vue";
import App from '@/js/App.vue'

import domhelper from '@/js/lib/dom_helper'
import Editor from "@/js/lib/editor";

/*Vue.config.productionTip = true;
Vue.config.devtools = true;
Vue.config.debug = true;
Vue.config.silent = false;*/

console.log('ENV:', import.meta.env)
console.log('DEV:', import.meta.env.DEV)
console.log('PROD:', import.meta.env.PROD)


let settings = {}
axios({
    method: 'get',
    url: '/admin/api/settings@index',
})
    .then((res) => {
        settings = res.data
        console.log('Settings main.js', settings)
        store.axios = axios;

        let app = createApp(App)
        app.use(VueAxios, axios);
        app.use(store)

        app.config.productionTip = true;
        app.config.devtools = true;
        app.config.debug = true;
        app.config.silent = false;

        app.config.globalProperties.$EditorIframe = Editor
        app.config.globalProperties.$dom_helper = domhelper
        app.config.globalProperties.$settings = settings

        app.mount('#app')
    });
