<template>
  <div>
    <PageHeader :title="t('career.hero.heading')" :lead="t('career.hero.description')" />

    <!-- Openings: one flat list, the unit logo on each row -->
    <section class="pt-6 pb-14">
      <div class="mx-auto flex max-w-7xl flex-col gap-3 px-4 sm:px-6 lg:px-8">
        <div v-if="error" class="glass rounded-2xl p-8 text-center" role="alert">
          <p class="mb-4 text-gray-700 dark:text-gray-300">{{ t('career.list.loadError') }}</p>
          <UButton class="rounded-full" @click="() => refresh()">{{ t('career.list.retry') }}</UButton>
        </div>

        <div v-else-if="!openings.length && status !== 'pending'" class="glass rounded-2xl p-8 text-center">
          <p class="text-lg text-gray-700 dark:text-gray-300">{{ t('career.list.empty') }}</p>
        </div>

        <ul v-else class="flex flex-col gap-3">
          <li v-for="o in openings" :key="o.slug">
            <CareerOpeningRow :opening="o" />
          </li>
        </ul>
      </div>
    </section>

    <!-- Culture -->
    <section class="py-14">
      <div class="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:px-8">
        <SectionHeading :title="t('career.culture.heading')" :description="t('career.culture.description')" />
        <div class="grid gap-6 md:grid-cols-3">
          <div v-for="k in CULTURE" :key="k" class="glass flex flex-col gap-2 rounded-2xl p-6">
            <h3 class="text-lg font-bold text-gray-900 dark:text-white">{{ t(`career.culture.${k}.title`) }}</h3>
            <p class="leading-relaxed text-gray-600 dark:text-gray-400">{{ t(`career.culture.${k}.body`) }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- How to apply -->
    <section class="pt-14 pb-20">
      <div class="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:px-8">
        <SectionHeading :title="t('career.apply.heading')" />
        <ol class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <li v-for="(k, i) in STEPS" :key="k" class="glass flex flex-col gap-3 rounded-2xl p-6">
            <span class="flex size-9 items-center justify-center rounded-full bg-primary text-[15px] font-bold text-inverted" aria-hidden="true">{{ i + 1 }}</span>
            <h3 class="text-lg font-bold text-gray-900 dark:text-white">{{ t(`career.apply.${k}.title`) }}</h3>
            <p class="leading-relaxed text-gray-600 dark:text-gray-400">{{ t(`career.apply.${k}.body`) }}</p>
          </li>
        </ol>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const { t, locale } = useI18n()

useSeoMeta({
  title: () => t('career.seo.title'),
  description: () => t('career.seo.description'),
  ogTitle: () => t('career.seo.ogTitle'),
  ogDescription: () => t('career.seo.ogDescription'),
  ogImage: '/images/noktah-logo.png',
  twitterCard: 'summary_large_image',
  twitterTitle: () => t('career.seo.ogTitle'),
  twitterDescription: () => t('career.seo.ogDescription'),
  twitterImage: '/images/noktah-logo.png',
  keywords: () => t('career.seo.keywords'),
})

const CULTURE = ['experiment', 'crossFunctional', 'moveFast'] as const
const STEPS = ['apply', 'task', 'interview', 'offer'] as const

const { data, error, status, refresh } = await useFetch<{ openings: CareerOpening[] }>('/api/career/openings', {
  query: computed(() => ({ locale: locale.value })),
})

// Eskala, Venyu, Noktah in that order; the Hub's order holds within a unit.
const openings = computed(() => {
  const rank = (o: CareerOpening) => {
    const i = UNIT_ORDER.indexOf(unitKey(o))
    return i === -1 ? UNIT_ORDER.length : i
  }
  return [...(data.value?.openings ?? [])].sort((a, b) => rank(a) - rank(b))
})
</script>
