const mix = require('laravel-mix');
const webpack = require('webpack');

mix.js('resources/js/app.js', 'public/js')
   .vue()
   .postCss('resources/css/app.css', 'public/css', [
       //
   ])
   // ДОБАВЬТЕ ЭТОТ БЛОК:
   .webpackConfig({
       plugins: [
           new webpack.DefinePlugin({
               // Отключает предупреждение о "feature flag" Vue
               __VUE_OPTIONS_API__: true,
               __VUE_PROD_DEVTOOLS__: false,
               // Решает проблему с гидратацией, упомянутой в предупреждении
               __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: false 
           })
       ]
   });

// Убираем ProgressPlugin / WebpackBar, если они создают несовместимые опции
mix.override((webpackConfig) => {
    if (webpackConfig && Array.isArray(webpackConfig.plugins)) {
        webpackConfig.plugins = webpackConfig.plugins.filter((p) => {
            const name = p && p.constructor && p.constructor.name;
            return name !== 'ProgressPlugin' && name !== 'WebpackBar' && name !== 'WebpackBarPlugin';
        });
    }
});