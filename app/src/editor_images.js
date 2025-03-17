const axios = require('axios/dist/browser/axios.cjs');

module.exports = class EditorImages {
    constructor(element, virtualElement) {
        this.element = element;
        this.virtualElement = virtualElement;

        this.element.addEventListener('click', () => this.onClick());
        this.imgUploader = document.querySelector('#img-upload');
        // console.log(this.element, this.imgUploader, '======')
    }

    onClick() {
        this.imgUploader.click();

        this.imgUploader.onchange = () => {
            if (this.imgUploader.files && this.imgUploader.files[0]) {
                window.vue.enableLoader();
                let formData = new FormData();
                formData.append('image', this.imgUploader.files[0]);
                axios
                    .post('./admin/api/uploadImage.php', formData, {
                        headers: {
                            "Content-type": "multipart/form-data"
                        }
                    })
                    .then((res) => {
                        this.virtualElement.src = this.element.src = './img/' + res.data.src; // todo папка с картинками может быть другой
                    })
                    .catch(() => {
                        window.vue.errorNotification('Ошибка загрузки изображения!');
                    })
                    .finally(() => {
                        this.imgUploader.value = '';
                        window.vue.disableLoader();
                    });
            }
        };
    }
}