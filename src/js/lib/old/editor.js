// const axios = require('axios/dist/browser/axios.cjs');
// const VueAxios = require('vue-axios/dist/vue-axios.common.min.js');

import DOMHelper from '@/js/lib/dom_helper';
import EditorText from '@/js/lib/editor_text';
// const EditorImage = require('./editor_images');
// const EditorMeta = require('./editor_meta');


class Editor {
    enableSyncData(dom, virtualDom) {

        dom.querySelectorAll('text-editor').forEach((el) => {
            el.addEventListener('input', function (){
                const id = el.getAttribute('nodeid');
                const virtualElement = virtualDom.querySelector(`[nodeid="${id}"]`)
                new EditorText(el, virtualElement);
            })
        })

        this.iframe.contentDocument.body.querySelectorAll('[editableimgeid]').forEach((element) => {
            const id = element.getAttribute('editableimgeid');
            const virtualElement = this.virtualDom.body.querySelector(`[editableimgeid="${id}"]`)
            new EditorImage(element, virtualElement);
        });

        this.metaEditor = new EditorMeta(this.virtualDom);

        return dom
    }
}

export default Editor
