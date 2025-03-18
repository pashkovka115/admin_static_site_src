import Editor from './editor';
import { createApp } from "vue";
import axios from "axios/dist/browser/axios.cjs";
import VueAxios from "vue-axios/dist/vue-axios.common.min.js";
import UIkit from 'uikit';

window.editor = new Editor();


const App = {
    // el: '#app',
    data: () => ({
        page: 'index.html',
        showLoader: true,
        pageList: [],
        backupList: [],
        meta:{
            title:'',
            keywords:'',
            description:''
        },
        auth: false,
        password: '',
        loginError: false,
    }),
    methods: {
        onBtnSave() {
            this.showLoader = true;

            window.editor.save(
                () => {
                    this.loadBackupList();
                    this.showLoader = false;
                    UIkit.notification({message: 'Успешно сохранено.', pos: 'top-center', status: 'success'});
                },
                () => {
                    this.showLoader = false;
                    UIkit.notification({message: 'Ошибка сохранения', pos: 'top-center', status: 'danger'});
                }
            );
        },
        openPage(page) {
            this.page = page;
            this.loadBackupList();
            this.showLoader = true;
            window.editor.open(page, () => {
                this.showLoader = false;
                this.meta = window.editor.metaEditor.getMeta();
            });
        },
        loadBackupList() {
            this.axios
                .get('./admin/api/backup@index')
                .then((res) => {
                    this.backupList = JSON.parse(res.data).filter((backup) => {
                        return (backup.page === this.page);
                    });
                })
        },
        restoreBackup(backup) {
            UIkit.modal
                .confirm('Вы действительно хотите востановить страницу из этой копии? Все не сохранённые данные будут удалены!',
                    {labels: {ok: 'Восстановить', cancel: 'Отмена'}})
                .then(() => {
                    this.showLoader = true;
                    return this.axios.post('./admin/api/backup@restore', {'page': this.page, 'file': backup.file});
                    // return this.axios.post('./admin/api/restoreBackup.php', {'page': this.page, 'file': backup.file});
                })
                .then(() => {
                    this.openPage(this.page);
                });
        },
        applayMeta(){
            window.editor.metaEditor.setMeta(this.meta.title, this.meta.keywords, this.meta.description);
        },
        enableLoader(){
            this.showLoader = true;
        },
        disableLoader(){
            this.showLoader = false;
        },
        errorNotification(msg){
            UIkit.notification({message: msg, pos: 'top-center', status: 'danger'});
        },
        login(){
            if (this.password.length > 5){
                this.axios
                    // .post('./admin/api/login.php', {'password': this.password})
                    .post('./admin/api/auth@login', {'password': this.password})
                    .then((res)=>{
                        if (res.data.auth === true){
                            this.auth = true;
                            this.start();
                        }else {
                            this.loginError = true;
                        }
                    })
            }else {
                this.loginError = true;
            }
        },
        logout(){
            this.axios
                // .get('./admin/api/logout.php')
                .get('./admin/api/auth@logout')
                .then(()=>{
                    window.location.replace('/');
                })
        },
        start(){
            this.openPage(this.page);
            this.axios
                // .get('./admin/api/pageList.php')
                .get('./admin/api/page@index')
                .then((res) => {
                    this.pageList = res.data;
                });
            this.loadBackupList();
        }
    },
    created() {
        this.axios
            // .get('./admin/api/checkAuth.php')
            .get('./admin/api/auth@check')
            .then((res) => {
                if (res.data.auth === true){
                    this.auth = res.data.auth;
                    this.start();
                }
            });
    }
};

const app = createApp(App);
app.use(VueAxios, axios);
// app.provide("axios", app.config.globalProperties.axios);
app.mount('#app');
