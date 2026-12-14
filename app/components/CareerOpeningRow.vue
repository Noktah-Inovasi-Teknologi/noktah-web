<template>
  <NuxtLink
    :to="localePath(`/career/${opening.slug}`)"
    class="glass glass-interactive flex flex-wrap items-center gap-x-7 gap-y-4 rounded-2xl px-6 py-5"
  >
    <span class="flex w-32 shrink-0">
      <CareerUnitLogo :unit="unitKey(opening)" :name="unitName(opening)" size="sm" />
    </span>
    <span class="flex min-w-56 flex-1 flex-col gap-1">
      <span class="text-lg font-bold text-gray-900 dark:text-white">{{ opening.title }}</span>
      <span v-if="meta" class="text-sm text-gray-600 dark:text-gray-400">{{ meta }}</span>
    </span>
    <CareerDeadline v-if="opening.closes_on">{{ t('career.list.closes', { date: formatCloseDate(opening.closes_on, locale) }) }}</CareerDeadline>
    <span class="text-sm font-semibold text-gray-900 dark:text-white">{{ t('career.list.view') }} <span aria-hidden="true">→</span></span>
  </NuxtLink>
</template>

<script setup lang="ts">
const props = defineProps<{ opening: CareerOpening }>()
const { t, te, locale } = useI18n()
const localePath = useLocalePath()

const meta = computed(() => {
  const o = props.opening
  return [
    o.employment_type && (te(`career.employment.${o.employment_type}`) ? t(`career.employment.${o.employment_type}`) : o.employment_type),
    o.location,
  ].filter(Boolean).join(' · ')
})
</script>
