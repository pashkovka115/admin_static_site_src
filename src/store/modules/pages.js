export default {
    state:{
        pagesList: [],
        backupList: "[]",
        settings: {},
        loading: false
    },
    mutations:{
        setListPages(state, pageList){
            state.pagesList = pageList
        },
        setBackupList(state, backupList){
            state.backupList = backupList
        },
        setSettings(state, settings){
            state.settings = settings
        },
        setLoading(state, payload){
            return state.loading = payload
        },
    },
    actions:{
        saveMeta(context, meta){
            const settings = context.getters.getSettings
            const url = settings.home_url + settings + '/admin/api/page@saveMeta'
            context.commit('setLoading', true)
            console.log('Отправляем на сервер meta', meta)

            return this.axios({
                method: 'post',
                url: url,
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                data: {
                    meta,
                },
            })
                .then((res) => {
                    console.log('Сервер ответил: meta', res.data)
                }, (res) => {
                    console.log(url)
                    console.log(res.data)
                })
                .finally(()=>{
                    context.commit('setLoading', false)
                });
        },
        setLoading(context, payload){
            context.commit('setLoading', payload)
        },
        setSettings(context, settings) {
            context.commit('setSettings', settings)
        },
        getListPages(context) {
            const settings = context.getters.getSettings
            const url = settings.home_url + settings + '/admin/api/page@index'

            return this.axios({
                method: 'get',
                url: url,
            })
                .then((response) => {
                    context.commit('setListPages', response.data)
                });
        },
        getBackup(context) {
            const settings = context.getters.getSettings
            const url = settings.home_url + settings + '/admin/api/backup@index'

            return this.axios({
                method: 'get',
                url: url,
            })
                .then((response) => {
                    // console.log('Сервер ответил', response.data)
                    context.commit('setBackupList', response.data)
                });
        },
        normalizeLinks(context, page){
            const settings = context.getters.getSettings
            const url = settings.home_url + settings + '/admin/api/page@normalizeLinks'
            context.commit('setLoading', true)

            if (page) {
                this.axios({
                    method: 'get',
                    url: url,
                    params: {
                        page: page
                    },
                })
                    .then(() => {}, (res) => {
                        console.log('Page:', page)
                        console.log(url)
                        console.log(res.data)
                    })
                    .finally(()=>{
                        context.commit('setLoading', false)
                    });
            }
        },
        saveNodesFromPage(context, nodes){
            const settings = context.getters.getSettings
            const url = settings.home_url + settings + '/admin/api/page@saveNodesFromPage'
            context.commit('setLoading', true)
            // console.log('Отправляем на сервер', nodes)

            return this.axios({
                method: 'post',
                url: url,
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                data: {
                    nodes,
                },
            })
                .then((res) => {
                    // console.log('Сервер ответил:', res.data)
                }, (res) => {
                    console.log(url)
                    console.log(res.data)
                })
                .finally(()=>{
                    context.commit('setLoading', false)
                });
        },
        restorePage(context, item){
            const settings = context.getters.getSettings
            const url = settings.home_url + settings + '/admin/api/backup@restore'
            context.commit('setLoading', true)
            console.log('Отправляем на сервер', item)

            return this.axios({
                method: 'post',
                url: url,
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                data: {
                    file: item.file,
                    page: item.page,
                },
            })
                .then((res) => {
                    // console.log('Сервер ответил:', res.data)
                }, (res) => {
                    console.log(url)
                    console.log(res.data)
                })
                .finally(()=>{
                    context.commit('setLoading', false)
                });
        },
        deleteBackupPage(context, item){
            const settings = context.getters.getSettings
            const url = settings.home_url + settings + '/admin/api/backup@delete'
            context.commit('setLoading', true)
            console.log('Отправляем на сервер', item)

            return this.axios({
                method: 'post',
                url: url,
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                data: {
                    item,
                },
            })
                .then((res) => {
                    // console.log('Сервер ответил:', res.data)
                }, (res) => {
                    console.log(url)
                    console.log(res.data)
                })
                .finally(()=>{
                    context.commit('setLoading', false)
                });
        },
    },
    getters:{
        getListPages(state) {
            return state.pagesList
        },
        getBackupList(state) {
            return state.backupList
        },
        getSettings(state){
            return state.settings
        },
        getLoading(state){
            return state.loading
        }
    }
}