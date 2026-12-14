<template>
  <div>
    <PageHeader :title="t('brands.title')" :lead="t('brands.lead')" />

    <!-- One row per brand; the panel alternates sides on wide screens. -->
    <section
      v-for="(b, i) in BRANDS"
      :key="b.id"
      class="py-10"
      :class="i === BRANDS.length - 1 ? 'pb-20' : ''"
      :aria-labelledby="`brand-${b.id}`"
    >
      <div class="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 md:grid-cols-2 md:gap-12 lg:px-8">
        <BrandPanel :brand="b" class="min-h-64 overflow-hidden rounded-[1.75rem] md:min-h-85" :class="i % 2 ? 'md:order-2' : ''" />

        <div class="flex flex-col gap-3.5">
          <h2 :id="`brand-${b.id}`" class="text-3xl font-bold leading-tight text-gray-900 sm:text-[2.125rem] dark:text-white">{{ b.name }}<NDot /></h2>
          <p class="text-[0.9375rem] font-semibold text-gray-700 dark:text-gray-300">{{ t(`brands.${b.id}.who`) }}</p>
          <p class="leading-relaxed text-gray-600 dark:text-gray-400">{{ t(`brands.${b.id}.body`) }}</p>
          <ul class="mt-1 flex flex-col gap-2.5">
            <li v-for="f in ['f1', 'f2', 'f3', 'f4']" :key="f" class="flex gap-2.5 text-[0.9375rem] leading-normal text-gray-700 dark:text-gray-300">
              <span class="mt-[0.45rem] h-2 w-2 shrink-0 rounded-full" :style="{ background: b.accent }" aria-hidden="true" />
              {{ t(`brands.${b.id}.${f}`) }}
            </li>
          </ul>
          <div class="mt-2">
            <UButton :to="b.url" target="_blank" external size="lg" class="rounded-full px-5 font-semibold">
              {{ t(`brands.${b.id}.cta`) }} <span aria-hidden="true">↗</span><span class="sr-only"> ({{ t('common.opensInNewTab') }})</span>
            </UButton>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: () => t('brands.seo.title'),
  description: () => t('brands.seo.description'),
  ogTitle: () => t('brands.seo.ogTitle'),
  ogDescription: () => t('brands.seo.ogDescription'),
  ogImage: '/images/noktah-logo.png',
  twitterCard: 'summary_large_image',
  twitterTitle: () => t('brands.seo.twitterTitle'),
  twitterDescription: () => t('brands.seo.twitterDescription'),
  twitterImage: '/images/noktah-logo.png',
  keywords: () => t('brands.seo.keywords'),
})
</script>
