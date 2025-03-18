const {src, dest, watch, parallel, series} = require("gulp");
const source = require('vinyl-source-stream');
const browserify = require('browserify');
const gulpUglify = require('gulp-uglify');
const buffer = require('vinyl-buffer');
const sass = require('gulp-sass')(require('sass'));
const cleanCSS = require('gulp-clean-css');
// const autoprefixer = require('gulp-autoprefixer'); // todo: Как всегда глючная версия
// const postcss = require('gulp-postcss');



const dist = 'D:\\OSPanel\\home\\vue-admin.loc\\admin';


function copy_html() {
    return src('./app/src/editorfile.html')
        .pipe(dest(dist + '/../'))
}

exports.copy_html = copy_html;

function copy_api() {
    return src(['./app/api/**/**.*', './app/api/**/.*', '!./app/api/old/**/**'])
        .pipe(dest(dist + "/api"))
}

exports.copy_api = copy_api;

function copy_assets() {
    return src('./app/assets/**/*.*')
        .pipe(dest(dist + "/assets"))
}

exports.copy_assets = copy_assets;

function build_js() {
    return browserify('./app/src/main.js', {debug: true})
        .transform("babelify", {presets: ["@babel/preset-env"], sourceMaps: true})
        .bundle()
        .pipe(source('bundle.js'))
        .pipe(dest(dist))
}

exports.build_js = build_js;

function build_js_prod() {
    return browserify('./app/src/main.js', {debug: false})
        .transform("babelify", {presets: ["@babel/preset-env"], sourceMaps: false})
        .bundle()
        .pipe(source('bundle.js'))
        .pipe(buffer())
        .pipe(gulpUglify())
        .pipe(dest(dist));
}

exports.build_js_prod = build_js_prod;

function build_sass() {
    return src('./app/scss/**/*.scss')
        .pipe(sass().on('error', sass.logError))
        .pipe(dest(dist));
}

exports.build_sass = build_sass;

function build_sass_prod() {
    return src('./app/scss/**/*.scss')
        .pipe(sass().on('error', sass.logError))
        // .pipe(postcss([autoprefixer('last 2 versions')]))
        .pipe(cleanCSS())
        .pipe(dest(dist));
}

exports.build_sass_prod = build_sass_prod;

function watching() {
    watch(['./app/src/editorfile.html'], copy_html);
    watch(['./app/api/**/*.*'], copy_api);
    watch(['./app/assets/**/*.*'], copy_assets);
    watch(['./app/src/**/*.js'], build_js);
    watch(['./app/scss/**/*.scss'], build_sass);
}

exports.watching = watching;



exports.build_prod = series(
    copy_html,
    copy_api,
    copy_assets,
    build_js_prod,
    build_sass_prod
);

exports.build = series(
    copy_html,
    copy_api,
    copy_assets,
    build_js,
    build_sass
);


exports.default = parallel(
    copy_html,
    copy_api,
    copy_assets,
    build_js,
    build_sass,
    watching,
);
