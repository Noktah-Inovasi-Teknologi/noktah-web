<template>
  <!-- Links only: the city, never a street address or phone number. -->
  <footer class="mt-4 border-t border-black/8 dark:border-white/10">
    <div class="mx-auto flex max-w-7xl flex-col gap-9 px-4 pb-7 pt-12 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
        <div class="flex flex-col gap-3 sm:col-span-2 lg:col-span-1">
          <p class="wordmark text-2xl text-gray-900 dark:text-white">NOKTAH</p>
          <p class="max-w-sm text-sm leading-relaxed text-gray-600 dark:text-gray-400">{{ t('footer.tagline') }}</p>
          <p class="flex items-center gap-1.5 text-sm text-gray-600 dark:text-gray-400">
            <UIcon name="i-heroicons-map-pin" class="shrink-0 text-base" aria-hidden="true" />
            {{ t('footer.city') }}
          </p>
          <div class="flex gap-4 text-sm font-semibold">
            <a :href="COMPANY.instagramUrl" target="_blank" rel="noopener noreferrer" class="text-gray-900 hover:underline dark:text-white">Instagram</a>
            <a :href="COMPANY.linkedinUrl" target="_blank" rel="noopener noreferrer" class="text-gray-900 hover:underline dark:text-white">LinkedIn</a>
          </div>
        </div>

        <nav :aria-label="t('footer.pagesHeading')">
          <h2 class="mb-3 text-sm font-bold text-gray-900 dark:text-white">{{ t('footer.pagesHeading') }}</h2>
          <ul class="flex flex-col gap-2.5 text-sm">
            <li v-for="item in pages" :key="item.to">
              <NuxtLink :to="localePath(item.to)" class="text-gray-700 hover:text-gray-900 hover:underline dark:text-gray-300 dark:hover:text-white">{{ t(item.key) }}</NuxtLink>
            </li>
          </ul>
        </nav>

        <div>
          <h2 class="mb-3 text-sm font-bold text-gray-900 dark:text-white">{{ t('footer.brandsHeading') }}</h2>
          <ul class="flex flex-col gap-2.5 text-sm">
            <li v-for="b in BRANDS" :key="b.id">
              <a :href="b.url" target="_blank" rel="noopener noreferrer" class="text-gray-700 hover:text-gray-900 hover:underline dark:text-gray-300 dark:hover:text-white">
                {{ b.name }} <span aria-hidden="true">↗</span><span class="sr-only"> ({{ t('common.opensInNewTab') }})</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div class="flex flex-col gap-3 border-t border-black/8 pt-5 text-sm text-gray-600 sm:flex-row sm:items-center sm:justify-between dark:border-white/10 dark:text-gray-400">
        <span>{{ t('footer.copyright', { year }) }}</span>
        <span class="flex flex-wrap gap-x-5 gap-y-2">
          <NuxtLink :to="localePath('/privacy-policy')" class="hover:text-gray-900 hover:underline dark:hover:text-white">{{ t('footer.privacy') }}</NuxtLink>
          <NuxtLink :to="localePath('/terms-of-service')" class="hover:text-gray-900 hover:underline dark:hover:text-white">{{ t('footer.terms') }}</NuxtLink>
          <NuxtLink :to="localePath('/data-deletion')" class="hover:text-gray-900 hover:underline dark:hover:text-white">{{ t('footer.dataDeletion') }}</NuxtLink>
        </span>
      </div>
    </div>
  </footer>
</template>

<script setup>
const { t } = useI18n()
const localePath = useLocalePath()

// Was hardcoded to 2024 and would have quietly gone stale.
const year = new Date().getFullYear()

const pages = [
  { to: '/about', key: 'nav.about' },
  { to: '/brands', key: 'nav.brands' },
  { to: '/career', key: 'nav.career' },
  { to: '/contact', key: 'nav.contact' },
]
</script>
