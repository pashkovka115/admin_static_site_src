// require('./iframe-load')

// const axios = require('axios/dist/browser/axios.cjs');
// const VueAxios = require('vue-axios/dist/vue-axios.common.min.js');

// const DOMHelper = require('./dom_helper');
// const EditorText = require('./editor_text');
// const EditorImage = require('./editor_images');
// const EditorMeta = require('./editor_meta');


// module.exports = class Editor {
class Editor_ {
    constructor() {
        // this.currentPage = null
        // this.iframe = document.querySelector('iframe');
        // this.iframe.addEventListener("DOMContentLoaded", function() {
        // this.iframe = iframe
        /*this.iframe.addEventListener("DOMContentLoaded", function() {
            // $this.enableEditing()
            // $this.injectStyle()
            // axios.post('./api/page@deleteTempPage');
        });*/
        // console.log(this.iframe)
    }


    open(page, cb) {
        this.currentPage = page;
    }

    enableEditing() {

    }

    injectStyle(dom) {
        let style = dom.createElement('style');
        style.setAttribute('id', 'inject_style_from_easycms')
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
        dom.head.appendChild(style);
    }

    unInjectStyle(dom) {
        let style = dom.querySelector('#inject_style_from_easycms');
        style.remove()
    }

    save(onSuccess, onError) {
        const newDom = this.virtualDom.cloneNode(this.virtualDom);
        DOMHelper.unwrapTextNodes(newDom);
        DOMHelper.unwrapImages(newDom);
        const html = DOMHelper.serializeDomToStr(newDom);
        axios
            .post('./api/page@savePage', {pagename: this.currentPage, html})
            .then(onSuccess)
            .catch(onError);
    }
}

export default Editor_
