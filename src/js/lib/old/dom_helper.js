class DOMHelper {
    static parseStrToDom(str) {
        const parser = new DOMParser();

        return parser.parseFromString(str, 'text/html');
    }

    static serializeDomToStr(dom) {
        const serializer = new XMLSerializer();
        return serializer.serializeToString(dom);
    }

    static wrapTextNodes(dom) {
        const body = dom.body;

        let textNodes = [];

        function recursy(element) {
            element.childNodes.forEach((node) => {
                if (node.nodeName === '#text' && node.nodeValue.replace(/\s+/g, '').length > 0) {
                    textNodes.push(node);
                } else {
                    recursy(node);
                }
            });
        }

        recursy(body);

        textNodes.forEach((node, i) => {
            const wrapper = dom.createElement('text-editor');
            node.parentNode.replaceChild(wrapper, node);
            wrapper.appendChild(node);
            wrapper.contentEditable = "true";
            wrapper.setAttribute('nodeid', i)
        });

        return dom;
    }

    static unwrapTextNodes(dom) {
        dom.body.querySelectorAll('text-editor').forEach((el) => {
            el.parentNode.replaceChild(el.firstChild, el);
        })
    }

    static wrapImages(dom){
        dom.body.querySelectorAll('img').forEach((img, i)=>{
            img.setAttribute('editableimageid', i);
        });

        return dom;
    }

    static unwrapImages(dom){
        dom.body.querySelectorAll('[editableimageid]').forEach((img)=> img.removeAttribute('editableimageid'));

        return dom;
    }

    baseName(str)
    {
        // todo: пока не используется
        let base = String(str).substring(str.lastIndexOf('/') + 1);
        if(base.lastIndexOf(".") !== -1)
            base = base.substring(0, base.lastIndexOf("."));
        return base;
    }
}

export default DOMHelper
