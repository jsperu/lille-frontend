import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  build : {
    outDir : "public",
    cssCodeSplit: false
  },
  publicDir: "docs",
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `
          @import "./src/assets/sass/base/variables";
          @import "./src/assets/sass/base/mq";
        `
      }
    }
  }
})
