// nuxt.config.ts
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss', '@nuxt/icon','@nuxtjs/google-fonts'],
  googleFonts: {
    families: {
      Roboto: [400, 500, 700] 
    },
    display: 'swap'
  },

  app: {
    head: {
      script: [
        {
          src: "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js",
          defer: true
        }
      ]
    }
  }
})
