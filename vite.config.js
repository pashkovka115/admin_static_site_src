import Inspect from 'vite-plugin-inspect'
import vue from '@vitejs/plugin-vue'
import { watch } from "vite-plugin-watch"
import autoprefixer from 'autoprefixer'
import path from "path";
import babel from 'vite-plugin-babel';
import  {  glob } from 'glob'

export default {
    base: '/admin',
    root: path.resolve(__dirname, 'src'),
    publicDir: path.resolve(__dirname, 'src', 'copy_files'),
    filenameHashing: false,
    server: {
        cors: {
            // the origin you will be accessing via browser
            origin: true, //'https://vue-admin-v2.loc',
        },
    },
    build: {
        outDir: path.resolve(__dirname, 'admin'),
        emptyOutDir: false,
        // generate .vite/manifest.json in outDir
        manifest: true,
        rollupOptions: {
            // overwrite default .html entry
            // input: path.resolve(__dirname, 'src', 'js', 'main.js'),
            // input: path.resolve(__dirname, 'src', 'index.html'),
        },
        /*lib: {
            name: 'easycms',
            entry: ['js/easycms.js'],
            // fileName: (format, entryName) => `my-lib-${entryName}.${format}.js`,
            fileName: (format, entryName) => 'easycms.js',
            cssFileName: 'easycms',
        },*/
    },
    plugins: [
        Inspect(),
        vue(),
        babel(),
        watch({ // исполняется при npm run dev
            pattern: path.resolve('src/copy_files/api/**/**'),
            command: "copyfiles --up 2 -a  src/copy_files/api/!**/!* admin/",
        }),
        { // исполняется при npm run watch
            name: 'watch-external', // https://stackoverflow.com/questions/63373804/rollup-watch-include-directory/63548394#63548394
            async buildStart(){
                const files = await glob(['src/copy_files/api/**/*']);
                for(let file of files){
                    this.addWatchFile(file);
                }
            }
        }
    ],
    css: {
        postcss: {
            plugins: [
                autoprefixer({}) // add options if needed
            ],
        }
    },
    resolve: {
        alias:{
            '@': path.resolve(__dirname, 'src')
        }
    }
}
