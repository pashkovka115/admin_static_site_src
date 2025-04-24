export const process = {
    dev: true,
}
export const site = {
    // Для запросов api
    // domen_api: process.dev ? 'http://localhost:5173/admin/api/' : '/admin/api/',
    domen_api: process.dev ? 'https://vue-admin-v2.loc/admin/api/' : '/admin/api/',
    domen_site: process.dev ? 'https://vue-admin-v2.loc/' : '/',
}
export const app = {
    title: 'Easycms',
    url: '/'
}

export const links = [
    {
        title: 'Home',
        alias: 'home',
        url: '/'
    },
    {
        title: 'About',
        alias: 'about',
        url: '/about'
    },
]
