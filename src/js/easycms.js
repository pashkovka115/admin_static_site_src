import '@/scss/main.scss'
import store from "@/store";
import axios from "axios";
import VueAxios from "vue-axios";

import {createApp} from "vue";
import App from '@/js/App.vue';

import toast from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-bootstrap.css';





let settings = {}
axios({
    method: 'get',
    url: '/admin/api/settings@index',
})
    .then((res) => {
        settings = res.data
        // console.log('Settings easycms.js', settings)
        store.axios = axios;

        let app = createApp(App)
        app.use(VueAxios, axios);
        app.use(store)
        app.use(toast, {position: 'top'})

        app.config.globalProperties.$settings = settings

        app.mount('#easycms_panel')
    });
