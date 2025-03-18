require('./iframe-load')

const axios = require('axios/dist/browser/axios.cjs');
// const VueAxios = require('vue-axios/dist/vue-axios.common.min.js');

const DOMHelper = require('./dom_helper');
const EditorText = require('./editor_text');
const EditorImage = require('./editor_images');
const EditorMeta = require('./editor_meta');


module.exports = class Editor {
    constructor() {
        this.iframe = document.querySelector('iframe');
    }

    open(page, cb) {
        this.currentPage = page;

        axios.get('./admin/api/page@getPage' + "?page=" + page + "&rnd=" + Math.floor(Math.random() * 100000000000000))
            .then((res) => DOMHelper.parseStrToDom(res.data))
            .then(DOMHelper.wrapTextNodes)
            .then(DOMHelper.wrapImages)
            .then((dom) => {
                this.virtualDom = dom;
                return dom;
            })
            .then(DOMHelper.serializeDomToStr)
            .then((html) => {axios.post('./admin/api/page@saveTempPage', {html})})
            .then(() => this.iframe.load('./admin/api/page@getTempPage'))
            .then(() => this.enableEditing())
            .then(() => this.injectStyle())
            .then((html) => {
                new Promise(resolve => setTimeout(resolve, 2000));
                axios.post('./admin/api/page@deleteTempPage');
            })
            .then(cb);
    }

    enableEditing() {
        this.iframe.contentDocument.body.querySelectorAll('text-editor').forEach((element) => {
            const id = element.getAttribute('nodeid');
            const virtualElement = this.virtualDom.body.querySelector(`[nodeid="${id}"]`)
            new EditorText(element, virtualElement);
        });

        this.iframe.contentDocument.body.querySelectorAll('[editableimgeid]').forEach((element) => {
            const id = element.getAttribute('editableimgeid');
            const virtualElement = this.virtualDom.body.querySelector(`[editableimgeid="${id}"]`)
            new EditorImage(element, virtualElement);
        });

        this.metaEditor = new EditorMeta(this.virtualDom);
    }

    injectStyle() {
        const style = this.iframe.contentDocument.createElement('style');
        style.innerHTML = `
            text-editor:hover{
                outline: 3px solid orange !important;
                outline-offset: 8px !important;
            }
            text-editor:focus{
                outline: 3px solid red !important;
                outline-offset: 8px !important;
            }
            [editableimgeid]:hover{
                outline: 3px solid orange !important;
                outline-offset: 8px !important;
            }
        `;
        this.iframe.contentDocument.head.appendChild(style);
    }

    save(onSuccess, onError) {
        const newDom = this.virtualDom.cloneNode(this.virtualDom);
        DOMHelper.unwrapTextNodes(newDom);
        DOMHelper.unwrapImages(newDom);
        const html = DOMHelper.serializeDomToStr(newDom);
        axios
            .post('./admin/api/page@savePage', {pagename: this.currentPage, html})
            .then(onSuccess)
            .catch(onError);
    }
}