const Vue = require("vue/dist/vue.js");
const axios = require('axios/dist/browser/axios.cjs');
const VueAxios = require('vue-axios/dist/vue-axios.common.min.js');


Vue.use(VueAxios, axios)


new Vue({
    el: '#app',
    data: {
        'pageList': ['foo', 'bar', 'page1'],
        'newPageName': '',
        'num': 0
    },
    methods: {
        createPage() {
            /*axios
                .post('./api/createNewHtmlPage.php', {'name': this.newPageName})
                .then((response) => {
                    console.log(response)
                });*/
            axios({
                method: 'POST',
                url: './api/createNewHtmlPage.php',
                params: {'name': this.newPageName}
            })
                .then((response) => {
                    console.log(response.data);
                    this.updatePageList();
                })
        },
        updatePageList() {
            axios
                .get('api/').then((response) => {
                this.pageList = response.data;
            })
        },
        deletePage(page) {
            axios
                .post('api/deletePage.php', {'name': page})
                .then((response) => {
                    this.updatePageList();
                    console.log(response.data);
                });
            /*axios({
                method: 'POST',
                url: './api/deleteTempPage.php',
                params: {'name': page}
            })
                .then((response) => {
                    console.log(response)
                    this.updatePageList();
                })*/
        }
    },
    created() {
        this.updatePageList();
    }
});