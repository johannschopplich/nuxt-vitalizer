import { defineNuxtConfig } from 'nuxt/config'
import NuxtVitalizer from '../src/module'

export default defineNuxtConfig({
  modules: [NuxtVitalizer],

  vitalizer: {
    disablePrefetchLinks: 'dynamicImports',
  },

  compatibilityDate: '2026-01-01',
})
