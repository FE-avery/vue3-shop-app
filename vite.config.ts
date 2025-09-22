import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import vueDevTools from 'vite-plugin-vue-devtools'
import postcssPxtorem from 'postcss-pxtorem'

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [vue(), vueJsx(), vueDevTools()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  // build: {
  //   outDir: 'uniapp-shop-app',
  // },
  css: {
    postcss: {
      plugins: [
        postcssPxtorem({
          rootValue: 16, // 根字体大小，通常是16px
          unitPrecision: 5, // rem的小数点位数
          propList: ['*'], // 可以从px转换为rem的属性
          selectorBlackList: [], // 忽略转换的选择器
          replace: true, // 是否替换包含rem的规则，而不是添加
          mediaQuery: false, // 是否在媒体查询中转换px
          minPixelValue: 0, // 最小的px值，小于这个值不转换
          exclude: /node_modules/i, // 排除node_modules文件夹
        }),
      ],
    },
  },
})
