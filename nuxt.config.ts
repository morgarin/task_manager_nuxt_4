// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },
  
  // Tailwind
  modules: [
    '@pinia/nuxt',
    '@nuxtjs/tailwindcss'  // <-- ЭТО ГЛАВНОЕ!
  ],
  
  // Настройки Pinia
  pinia: {
    storesDirs: ['./stores/**']
  },
  
  // Путь к CSS файлу Tailwind
  css: [
    '~/assets/css/main.css'
  ],
  
  // Настройки PostCSS
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
})