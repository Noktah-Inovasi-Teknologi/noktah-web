<template>
  <div>
    <PageHeader :title="title" :lead="description">
      <p v-if="lastUpdated" class="text-sm text-gray-600 dark:text-gray-400">
        {{ t('common.lastUpdated') }}: <strong class="font-semibold text-gray-900 dark:text-white">{{ lastUpdated }}</strong>
      </p>
    </PageHeader>

    <section class="pb-20 pt-6">
      <div class="mx-auto flex max-w-7xl flex-col gap-10 px-4 sm:px-6 lg:flex-row lg:items-start lg:gap-14 lg:px-8">
        <!-- Contents: a list that stays in view on wide screens, a fold-out on phones. -->
        <nav :aria-label="t('common.onThisPage')" class="hidden w-72 shrink-0 lg:sticky lg:top-28 lg:block">
          <p class="mb-2 text-sm font-bold text-gray-600 dark:text-gray-400">{{ t('common.onThisPage') }}</p>
          <ul class="flex flex-col gap-1">
            <li v-for="s in sections" :key="s.id">
              <a
                :href="`#${s.id}`"
                class="block rounded-xl px-3 py-1.5 text-sm leading-snug transition-colors"
                :class="s.id === active
                  ? 'bg-primary font-semibold text-inverted'
                  : 'text-gray-700 hover:bg-black/4 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-white/10 dark:hover:text-white'"
                :aria-current="s.id === active ? 'true' : undefined"
              >{{ s.title }}</a>
            </li>
          </ul>
        </nav>

        <details class="glass rounded-2xl lg:hidden">
          <summary class="cursor-pointer select-none px-5 py-4 text-sm font-bold text-gray-900 dark:text-white">{{ t('common.onThisPage') }}</summary>
          <ul class="flex flex-col gap-1 px-3 pb-4">
            <li v-for="s in sections" :key="s.id">
              <a :href="`#${s.id}`" class="block rounded-xl px-3 py-2 text-sm text-gray-700 dark:text-gray-300">{{ s.title }}</a>
            </li>
          </ul>
        </details>

        <article ref="article" class="legal-prose min-w-0 max-w-3xl flex-1 text-gray-700 dark:text-gray-300">
          <slot />
        </article>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  title: string
  description?: string
  lastUpdated?: string
  /** One entry per <section id> in the slot, in page order. */
  sections: { id: string; title: string }[]
}>()

const { t } = useI18n()

// Highlight the section being read: the last one whose top has passed the upper third of the screen.
const active = ref(props.sections[0]?.id ?? '')
let observer: IntersectionObserver | undefined
const visible = new Set<string>()

onMounted(() => {
  observer = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) visible.add(e.target.id)
      else visible.delete(e.target.id)
    }
    const first = props.sections.find(s => visible.has(s.id))
    if (first) active.value = first.id
  }, { rootMargin: '-15% 0px -70% 0px' })
  for (const s of props.sections) {
    const el = document.getElementById(s.id)
    if (el) observer.observe(el)
  }
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<style scoped>
/* Plain reading text: headings, paragraphs and lists, no cards or icons. */
.legal-prose :deep(section) {
  scroll-margin-top: 7rem;
  display: flex;
  flex-direction: column;
  gap: 0.875rem;
}

.legal-prose :deep(section + section) {
  margin-top: 2.75rem;
}

.legal-prose :deep(h2) {
  margin: 0;
  font-size: 1.625rem;
  line-height: 1.25;
  font-weight: 700;
  color: var(--color-gray-900);
}

.legal-prose :deep(h3) {
  margin: 0.5rem 0 0;
  font-size: 1.1875rem;
  line-height: 1.35;
  font-weight: 700;
  color: var(--color-gray-900);
}

.dark .legal-prose :deep(h2),
.dark .legal-prose :deep(h3) {
  color: #fff;
}

.legal-prose :deep(p),
.legal-prose :deep(li) {
  font-size: 1.0625rem;
  line-height: 1.65;
}

.legal-prose :deep(ul),
.legal-prose :deep(ol) {
  margin: 0;
  padding-left: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.legal-prose :deep(ul) {
  list-style: disc;
}

.legal-prose :deep(ol) {
  list-style: decimal;
}

/* UButton renders <a data-slot="base">; buttons keep their own colours. */
.legal-prose :deep(a:not([data-slot])) {
  font-weight: 600;
  color: var(--ui-primary);
  text-decoration: underline;
  text-underline-offset: 3px;
}
</style>
