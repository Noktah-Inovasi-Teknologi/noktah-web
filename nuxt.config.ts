// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  // Import maps need Safari 16.4; on older iPhones every page failed with "Module specifier '#entry'".
  experimental: { entryImportMap: false },
  css: ["~/assets/css/main.css"],
  devtools: { enabled: true },

  // Set per environment as NUXT_HUB_API_BASE, NUXT_ACCESS_CLIENT_ID, NUXT_ACCESS_CLIENT_SECRET and
  // NUXT_PUBLIC_TURNSTILE_SITE_KEY. The first three never reach the browser.
  runtimeConfig: {
    hubApiBase: '',
    accessClientId: '',
    accessClientSecret: '',
    public: { turnstileSiteKey: '' },
  },
  modules: ["@nuxt/ui", "@nuxtjs/i18n"],

  // Deployed as a Cloudflare Worker; see wrangler.toml.
  nitro: {
    preset: "cloudflare_module",
    cloudflare: {
      deployConfig: true,
      nodeCompat: true,
    },
  },

  icon: {
    // Without a local bundle, Nuxt Icon falls back to fetching every icon
    // from the Iconify CDN at runtime — which is why icons rendered as empty
    // spans whenever that request was slow, blocked or offline.
    //
    // heroicons + lucide are bundled server-side: lucide is used internally
    // by Nuxt UI components, so it cannot be found by scanning our source.
    // simple-icons is NOT bundled — we use three of its ~3,000 brand icons,
    // and shipping the whole set added 4.6 MB to the server build. Those
    // three are written as literals in our templates, so the client scan
    // picks them up instead.
    serverBundle: {
      collections: ["heroicons", "lucide"],
    },
    clientBundle: {
      scan: true,
      sizeLimitKb: 512,
    },
  },

  i18n: {
    // Indonesian is the default and carries no URL prefix, so noktah.co/
    // stays the Indonesian site and English lives under /en/*.
    baseUrl: "https://noktah.co",
    defaultLocale: "id",
    strategy: "prefix_except_default",
    locales: [
      // Split per page: 4k+ words of copy in one blob is unreviewable.
      {
        code: "id",
        language: "id-ID",
        name: "Bahasa Indonesia",
        files: ["id/common.json", "id/home.json", "id/about.json", "id/brands.json", "id/career.json", "id/contact.json", "id/privacy.json", "id/terms.json", "id/dataDeletion.json"],
      },
      {
        code: "en",
        language: "en-US",
        name: "English",
        files: ["en/common.json", "en/home.json", "en/about.json", "en/brands.json", "en/career.json", "en/contact.json", "en/privacy.json", "en/terms.json", "en/dataDeletion.json"],
      },
    ],
    // Accept-Language rather than IP geolocation: it reflects what the
    // reader actually set, survives VPNs and travel, and does not vary
    // per-request in a way that breaks caching or prerendering.
    // Once someone picks a language the cookie wins from then on.
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: "noktah_lang",
      redirectOn: "root",
      fallbackLocale: "id",
      alwaysRedirect: false,
    },
    bundle: { optimizeTranslationDirective: false },
  },
  
  // Meta's and TikTok's developer dashboards are commonly filled in with the
  // short /privacy URL; the page itself lives at /privacy-policy.
  routeRules: {
    "/privacy": { redirect: { to: "/privacy-policy", statusCode: 301 } },
    "/en/privacy": { redirect: { to: "/en/privacy-policy", statusCode: 301 } },
  },

  // Global SEO & App Configuration
  app: {
    head: {
      title: 'Noktah',
      meta: [
        { name: 'description', content: 'Innovation-driven company building cross-field solutions that redefine what\'s possible in technology, creativity, business, and beyond.' },
        { name: 'author', content: 'Noktah' },
        { name: 'robots', content: 'index, follow' },
        { name: 'theme-color', content: '#F7F9FC', media: '(prefers-color-scheme: light)' },
        { name: 'theme-color', content: '#0D1117', media: '(prefers-color-scheme: dark)' },
        { name: 'msapplication-TileColor', content: '#0F172A' },
        { name: 'msapplication-config', content: '/images/favicon/browserconfig.xml' },
        { property: 'og:site_name', content: 'Noktah' },
        { property: 'og:type', content: 'website' },
        { property: 'og:locale', content: 'en_US' },
        { property: 'og:locale:alternate', content: 'id_ID' },
        { name: 'twitter:site', content: '@noktah_it' },
        { name: 'twitter:creator', content: '@noktah_it' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/images/favicon/favicon.ico' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/images/favicon/favicon-32x32.png' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/images/favicon/favicon-16x16.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/images/favicon/apple-touch-icon.png' },
        { rel: 'manifest', href: '/images/favicon/site.webmanifest' }
      ]
    }
  },
  
  ui: {
    fonts: true
  },

  // Plus Jakarta Sans for all text, Montserrat for the wordmark only (see main.css).
  fonts: {
    defaults: { weights: [400, 500, 600, 700, 800], styles: ['normal', 'italic'] },
  },
  
  vite: {
    plugins: [
      tailwindcss(),
    ],
  }
});
