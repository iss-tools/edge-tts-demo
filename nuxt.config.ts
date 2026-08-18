export default defineNuxtConfig({
  modules: ['@nuxtjs/i18n', '@nuxt/eslint', '@nuxtjs/sitemap'],
  site: {
    url: 'https://tts.pptboard.com'
  },
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  compatibilityDate: '2024-04-03',
  app: {
    head: {
      link: [
        { rel: 'icon', type: 'image/png', href: '/favicon.png' }
      ]
    }
  },

  i18n: {
    locales: [
      { code: 'zh-CN', file: 'zh-CN.json' },
      { code: 'en', file: 'en.json' },
      { code: 'ko', file: 'ko.json' },
      { code: 'ja', file: 'ja.json' },
      { code: 'fr', file: 'fr.json' },
      { code: 'ru', file: 'ru.json' },
      { code: 'de', file: 'de.json' },
      { code: 'id', file: 'id.json' },
      { code: 'tl', file: 'tl.json' },
      { code: 'sq', file: 'sq.json' },
      { code: 'tr', file: 'tr.json' },
      { code: 'my', file: 'my.json' },
      { code: 'th', file: 'th.json' },
      { code: 'vi', file: 'vi.json' },
      { code: 'pl', file: 'pl.json' },
      { code: 'pt', file: 'pt.json' }
    ],
    defaultLocale: 'zh-CN',
    fallbackLocale: 'zh-CN',
    strategy: 'no_prefix',
    langDir: 'locales/'
  }
})
