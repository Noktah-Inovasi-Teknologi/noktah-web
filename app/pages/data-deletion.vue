<template>
  <LegalLayout
    :title="title"
    :description="t('dataDeletion.hero.description')"
    :last-updated="t('dataDeletion.lastUpdatedDate')"
    :sections="sections"
  >
    <section id="who-can-ask">
      <h2>{{ t('dataDeletion.who.title') }}</h2>
      <p>{{ t('dataDeletion.who.lead') }}</p>
      <ul>
        <li v-for="key in whoKeys" :key="key">{{ t(`dataDeletion.who.${key}`) }}</li>
      </ul>
    </section>

    <section id="remove-access">
      <h2>{{ t('dataDeletion.disconnect.title') }}</h2>
      <p>{{ t('dataDeletion.disconnect.lead') }}</p>
      <h3>Facebook</h3>
      <p>{{ t('dataDeletion.disconnect.facebook') }}</p>
      <h3>Instagram</h3>
      <p>{{ t('dataDeletion.disconnect.instagram') }}</p>
      <h3>TikTok</h3>
      <p>{{ t('dataDeletion.disconnect.tiktok') }}</p>
      <p>{{ t('dataDeletion.disconnect.note') }}</p>
    </section>

    <section id="send-request">
      <h2>{{ t('dataDeletion.request.title') }}</h2>
      <i18n-t keypath="dataDeletion.request.lead" tag="p" scope="global">
        <template #email><strong>{{ COMPANY.email }}</strong></template>
        <template #subject><strong>{{ t('dataDeletion.request.mailSubject') }}</strong></template>
      </i18n-t>
      <ul>
        <li v-for="key in includeKeys" :key="key">{{ t(`dataDeletion.request.${key}`) }}</li>
      </ul>
      <div class="flex flex-wrap gap-3 pt-2">
        <UButton :to="mailtoHref" external icon="i-heroicons-envelope" size="lg" class="rounded-full">
          {{ t('dataDeletion.request.button') }}
        </UButton>
        <UButton :to="COMPANY.whatsappHref" external target="_blank" variant="outline" icon="i-simple-icons-whatsapp" size="lg" class="rounded-full">
          {{ t('dataDeletion.request.whatsapp') }}
        </UButton>
      </div>
      <p>{{ t('dataDeletion.request.verify') }}</p>
    </section>

    <section id="what-happens-next">
      <h2>{{ t('dataDeletion.process.title') }}</h2>
      <ol>
        <li v-for="key in processKeys" :key="key">
          <h3>{{ t(`dataDeletion.process.${key}Title`) }}</h3>
          <p class="mt-1">{{ t(`dataDeletion.process.${key}Body`) }}</p>
        </li>
      </ol>
    </section>

    <section id="data-we-keep">
      <h2>{{ t('dataDeletion.keep.title') }}</h2>
      <p>{{ t('dataDeletion.keep.lead') }}</p>
      <ul>
        <li v-for="key in keepKeys" :key="key">
          <h3>{{ t(`dataDeletion.keep.${key}Title`) }}</h3>
          <p class="mt-1">{{ t(`dataDeletion.keep.${key}Body`) }}</p>
        </li>
      </ul>
      <p class="text-gray-600 dark:text-gray-400">{{ t('dataDeletion.keep.note') }}</p>
    </section>

    <section id="client-data">
      <h2>{{ t('dataDeletion.clients.title') }}</h2>
      <p>{{ t('dataDeletion.clients.body') }}</p>
      <p>{{ t('dataDeletion.clients.forward') }}</p>
    </section>

    <section id="status-and-complaints">
      <h2>{{ t('dataDeletion.status.title') }}</h2>
      <p>{{ t('dataDeletion.status.body') }}</p>
      <p>{{ t('dataDeletion.status.complaint') }}</p>
      <i18n-t keypath="dataDeletion.status.policy" tag="p" scope="global">
        <template #link>
          <NuxtLink :to="localePath('/privacy-policy')">{{ t('footer.privacy') }}</NuxtLink>
        </template>
      </i18n-t>
    </section>
  </LegalLayout>
</template>

<script setup>
const { t } = useI18n()
const localePath = useLocalePath()

useSeoMeta({
  title: () => t('dataDeletion.seo.title'),
  description: () => t('dataDeletion.seo.description'),
  ogTitle: () => t('dataDeletion.seo.title'),
  ogDescription: () => t('dataDeletion.seo.description'),
  ogImage: '/images/noktah-logo.png',
  twitterCard: 'summary_large_image',
})

// Key names only — the strings are looked up with t() in the template, so
// they follow a language switch without a reload.
const whoKeys = ['connected', 'clients', 'endUsers', 'visitors']
const includeKeys = ['includeName', 'includeService', 'includeAccount', 'includeScope', 'includeContact']
const processKeys = ['ack', 'verify', 'stop', 'delete', 'done']
const keepKeys = ['legal', 'claims', 'aggregate', 'record']

const title = computed(() => `${t('dataDeletion.hero.headingPre')} ${t('dataDeletion.hero.headingAccent')}`)

// One entry per <section id> above, in page order.
const sections = computed(() => [
  { id: 'who-can-ask', title: t('dataDeletion.who.title') },
  { id: 'remove-access', title: t('dataDeletion.disconnect.title') },
  { id: 'send-request', title: t('dataDeletion.request.title') },
  { id: 'what-happens-next', title: t('dataDeletion.process.title') },
  { id: 'data-we-keep', title: t('dataDeletion.keep.title') },
  { id: 'client-data', title: t('dataDeletion.clients.title') },
  { id: 'status-and-complaints', title: t('dataDeletion.status.title') },
])

// Pre-filled request so nobody has to guess what to send.
const mailtoHref = computed(() =>
  `mailto:${COMPANY.email}?subject=${encodeURIComponent(t('dataDeletion.request.mailSubject'))}&body=${encodeURIComponent(t('dataDeletion.request.mailBody'))}`,
)
</script>
