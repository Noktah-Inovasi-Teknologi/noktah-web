<template>
  <div>
    <!-- Hero: the CTAs fit on the first screen of a laptop or phone. -->
    <section class="relative flex min-h-[calc(100svh-5rem)] items-center justify-center overflow-hidden px-4 pb-16 pt-10 text-center">
      <!-- The breathing circle: the one saturated colour on the site. -->
      <div class="absolute inset-0 flex items-center justify-center overflow-hidden" aria-hidden="true">
        <div class="breathing-circle" />
      </div>

      <div class="relative z-10 flex max-w-4xl flex-col items-center">
        <h1 class="wordmark mb-5 text-6xl leading-none text-gray-900 sm:text-7xl lg:text-8xl dark:text-white">NOKTAH</h1>
        <p class="mb-4 text-2xl font-bold leading-tight text-gray-800 sm:text-3xl dark:text-gray-200">{{ t('home.hero.tagline') }}</p>
        <p class="mb-9 max-w-3xl text-lg leading-relaxed text-gray-600 sm:text-xl dark:text-gray-400">{{ t('home.hero.description') }}</p>
        <div class="flex flex-col gap-3 sm:flex-row sm:gap-3.5">
          <UButton :to="localePath('/brands')" size="xl" class="justify-center rounded-full px-7 font-semibold">{{ t('home.hero.ctaBrands') }}</UButton>
          <UButton :to="localePath('/career')" size="xl" color="neutral" variant="outline" class="justify-center rounded-full px-7 font-semibold">{{ t('home.hero.ctaJobs') }}</UButton>
        </div>
      </div>
    </section>

    <!-- Brands -->
    <section class="py-16 sm:py-20">
      <div class="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:px-8">
        <SectionHeading :title="t('home.brands.heading')" :description="t('home.brands.description')" />
        <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
          <a
            v-for="b in BRANDS"
            :key="b.id"
            :href="b.url"
            target="_blank"
            rel="noopener noreferrer"
            class="glass glass-interactive flex flex-col overflow-hidden rounded-3xl"
            :style="brandVars(b)"
          >
            <BrandPanel :brand="b" class="h-32" />
            <div class="flex flex-1 flex-col gap-2.5 px-6 pb-6 pt-6">
              <h3 class="text-2xl font-bold text-gray-900 dark:text-white">{{ b.name }}</h3>
              <p class="text-[0.9375rem] leading-relaxed text-gray-600 dark:text-gray-400">{{ t(`home.brands.${b.id}`) }}</p>
              <span class="brand-ink mt-auto pt-1.5 text-[0.9375rem] font-semibold">
                {{ t('home.brands.visit', { name: b.name }) }} <span aria-hidden="true">↗</span><span class="sr-only"> ({{ t('common.opensInNewTab') }})</span>
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>

    <!-- The Noktah approach -->
    <section class="py-16 sm:py-20">
      <div class="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:px-8">
        <SectionHeading :title="t('home.approach.heading')" :description="t('home.approach.description')" />
        <ol class="grid grid-cols-1 gap-5 md:grid-cols-3">
          <li v-for="(s, i) in ['step1', 'step2', 'step3']" :key="s" class="glass flex flex-col gap-3 rounded-3xl p-6">
            <span class="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-[0.9375rem] font-bold text-inverted" aria-hidden="true">{{ i + 1 }}</span>
            <h3 class="text-lg font-bold text-gray-900 dark:text-white">{{ t(`home.approach.${s}.title`) }}</h3>
            <p class="text-[0.9375rem] leading-relaxed text-gray-600 dark:text-gray-400">{{ t(`home.approach.${s}.body`) }}</p>
          </li>
        </ol>
      </div>
    </section>

    <!-- Open positions from the Hub; the section is left out when none are open or the Hub is out of reach. -->
    <section v-if="openings.length" class="py-16 sm:py-20">
      <div class="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:px-8">
        <div class="flex flex-wrap items-end justify-between gap-5">
          <SectionHeading :title="t('home.jobs.heading')" :description="t('home.jobs.description')" />
          <NuxtLink :to="localePath('/career')" class="text-[0.9375rem] font-semibold text-gray-900 underline underline-offset-4 dark:text-white">
            {{ t('home.jobs.all') }} <span aria-hidden="true">→</span>
          </NuxtLink>
        </div>
        <div class="flex flex-col gap-3">
          <CareerOpeningRow v-for="o in openings" :key="o.slug" :opening="o" />
        </div>
      </div>
    </section>

    <!-- Closing call to action -->
    <section class="py-14 sm:py-16">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="glass flex flex-wrap items-center justify-between gap-6 rounded-[1.75rem] px-6 py-9 sm:px-11 sm:py-10">
          <div class="flex max-w-2xl flex-col gap-2.5">
            <h2 class="text-2xl font-bold leading-tight tracking-tight text-gray-900 sm:text-3xl dark:text-white">{{ t('home.closing.heading') }}<NDot /></h2>
            <p class="text-base leading-relaxed text-gray-600 sm:text-lg dark:text-gray-400">{{ t('home.closing.body') }}</p>
          </div>
          <div class="flex flex-wrap gap-3">
            <UButton :to="localePath('/contact')" size="lg" class="rounded-full px-5 font-semibold">{{ t('home.closing.contact') }}</UButton>
            <UButton :to="COMPANY.whatsappHref" target="_blank" external size="lg" color="neutral" variant="outline" icon="i-simple-icons-whatsapp" class="rounded-full px-5 font-semibold">{{ t('home.closing.whatsapp') }}</UButton>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const { t, locale } = useI18n()
const localePath = useLocalePath()

useSeoMeta({
  title: () => t('home.seo.title'),
  description: () => t('home.seo.description'),
  ogTitle: () => t('home.seo.ogTitle'),
  ogDescription: () => t('home.seo.ogDescription'),
  ogImage: '/images/noktah-logo.png',
  twitterCard: 'summary_large_image',
  twitterTitle: () => t('home.seo.twitterTitle'),
  twitterDescription: () => t('home.seo.twitterDescription'),
  twitterImage: '/images/noktah-logo.png',
  keywords: () => t('home.seo.keywords'),
})

// Lazy, so the home page never waits on the Hub; a failed or empty answer just leaves the section out.
const { data } = useLazyFetch<{ openings: CareerOpening[] }>('/api/career/openings', {
  query: computed(() => ({ locale: locale.value })),
})
const rank = (o: CareerOpening) => {
  const i = UNIT_ORDER.indexOf(unitKey(o))
  return i === -1 ? UNIT_ORDER.length : i
}
const openings = computed(() => [...(data.value?.openings ?? [])].sort((a, b) => rank(a) - rank(b)).slice(0, 4))
</script>
