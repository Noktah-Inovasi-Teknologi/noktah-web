<template>
  <div>
    <PageHeader :title="t('about.title')" :lead="t('about.lead')" />

    <!-- Vision and mission -->
    <section class="py-14 sm:py-16">
      <div class="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:px-8">
        <SectionHeading :title="t('about.visionMission.heading')" />
        <div class="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div class="glass flex flex-col gap-3 rounded-3xl p-7">
            <h3 class="text-lg font-bold text-gray-900 dark:text-white">{{ t('about.visionMission.visionTitle') }}</h3>
            <p class="leading-relaxed text-gray-600 dark:text-gray-400">{{ t('about.visionMission.visionBody') }}</p>
          </div>
          <div class="glass flex flex-col gap-3 rounded-3xl p-7">
            <h3 class="text-lg font-bold text-gray-900 dark:text-white">{{ t('about.visionMission.missionTitle') }}</h3>
            <ul class="flex list-disc flex-col gap-2 pl-5 leading-relaxed text-gray-600 dark:text-gray-400">
              <li v-for="n in [1, 2, 3]" :key="n">{{ t(`about.visionMission.mission${n}`) }}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Values -->
    <section class="pb-20 pt-8 sm:pt-10">
      <div class="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:px-8">
        <SectionHeading :title="t('about.values.heading')" />
        <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div v-for="k in ['bold', 'creative', 'adaptable', 'innovative']" :key="k" class="glass flex flex-col gap-2.5 rounded-3xl p-6">
            <h3 class="text-lg font-bold text-gray-900 dark:text-white">{{ t(`about.values.${k}.title`) }}</h3>
            <p class="text-[0.9375rem] leading-relaxed text-gray-600 dark:text-gray-400">{{ t(`about.values.${k}.body`) }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: () => t('about.seo.title'),
  description: () => t('about.seo.description'),
  ogTitle: () => t('about.seo.ogTitle'),
  ogDescription: () => t('about.seo.ogDescription'),
  ogImage: '/images/noktah-logo.png',
  twitterCard: 'summary_large_image',
  twitterTitle: () => t('about.seo.twitterTitle'),
  twitterDescription: () => t('about.seo.twitterDescription'),
  twitterImage: '/images/noktah-logo.png',
  keywords: () => t('about.seo.keywords'),
})
</script>
