<template>
<div>
  <input id="img-upload" type="file" accept="image/*" style="display: none">
</div>
</template>

<script>
export default {
  name: "ImageUpload",
  data(){
    return {
      imgUploader: null
    }
  },
  methods:{
    onClick(el) {
      this.imgUploader.click();
      let editableimageid = el.getAttribute('editableimageid')
      let params = window.location.search
          .replace('?', '')
          .split('&')
          .reduce(
              function (p, e) {
                var a = e.split('=');
                p[decodeURIComponent(a[0])] = decodeURIComponent(a[1]);
                return p;
              },
              {}
          );

      this.imgUploader.onchange = () => {
        if (this.imgUploader.files && this.imgUploader.files[0]) {
          this.$store.dispatch('setLoading', true)
          let formData = new FormData();
          formData.append('image', this.imgUploader.files[0]);
          formData.append('editableimageid', editableimageid);
          formData.append('page', params['page']);
          this.axios
              .post('./admin/api/image@upload', formData, {
                headers: {
                  "Content-type": "multipart/form-data"
                }
              })
              .then((res) => {
                console.log(el, res.data)
                el.src = res.data.src
              })
              .catch(() => {
                // window.vue.errorNotification('Ошибка загрузки изображения!');
              })
              .finally(() => {
                this.imgUploader.value = '';
                this.$store.dispatch('setLoading', false)
              });
        }
      };
    }
  },
  mounted() {
    this.imgUploader = document.querySelector('#img-upload')
    let images = document.body.querySelectorAll('[editableimageid]')

    images.forEach((el) => {
      el.addEventListener('click', () =>{
        // console.log(images)
        // this.imgUploader.click()
        this.onClick(el)
      })

      /*const id = element.getAttribute('editableimgeid');
      const virtualElement = this.virtualDom.body.querySelector(`[editableimgeid="${id}"]`)
      new EditorImage(element, virtualElement);*/
    });
  }
}
</script>


<style scoped lang="scss">

</style>