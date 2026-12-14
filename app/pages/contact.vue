<template>
  <div>
    <PageHeader :title="t('contact.title')" />

    <section class="pt-6 pb-20">
      <div class="mx-auto grid max-w-7xl items-start gap-6 px-4 sm:px-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:px-8">
        <!-- The form: first on every screen size -->
        <form class="glass flex flex-col gap-5 rounded-3xl p-6 sm:p-7" novalidate @submit.prevent="submitForm">
          <h2 class="text-xl font-bold text-gray-900 dark:text-white">{{ t('contact.form.title') }}</h2>

          <div class="grid gap-4 sm:grid-cols-2">
            <div class="flex flex-col gap-1.5">
              <label :for="id('name')" class="text-sm font-semibold text-gray-900 dark:text-white">
                {{ t('contact.form.name') }} <span class="text-error" aria-hidden="true">*</span>
              </label>
              <UInput
                :id="id('name')"
                v-model="form.name"
                :placeholder="t('contact.form.namePlaceholder')"
                size="xl"
                class="w-full"
                autocomplete="name"
                :aria-invalid="!!errors.name"
                :aria-describedby="errors.name ? id('name-error') : undefined"
              />
              <p v-if="errors.name" :id="id('name-error')" class="text-sm text-error">{{ errors.name }}</p>
            </div>

            <div class="flex flex-col gap-1.5">
              <label :for="id('email')" class="text-sm font-semibold text-gray-900 dark:text-white">
                {{ t('contact.form.email') }} <span class="text-error" aria-hidden="true">*</span>
              </label>
              <UInput
                :id="id('email')"
                v-model="form.email"
                type="email"
                inputmode="email"
                autocomplete="email"
                :placeholder="t('contact.form.emailPlaceholder')"
                size="xl"
                class="w-full"
                :aria-invalid="!!errors.email"
                :aria-describedby="errors.email ? id('email-error') : undefined"
              />
              <p v-if="errors.email" :id="id('email-error')" class="text-sm text-error">{{ errors.email }}</p>
            </div>
          </div>

          <div class="flex flex-col gap-1.5">
            <label :for="id('subject')" class="text-sm font-semibold text-gray-900 dark:text-white">
              {{ t('contact.form.subject') }} <span class="text-error" aria-hidden="true">*</span>
            </label>
            <USelectMenu
              :id="id('subject')"
              v-model="form.subject"
              :items="subjectOptions"
              :placeholder="t('contact.form.subjectPlaceholder')"
              :search-input="false"
              size="xl"
              class="w-full"
              :aria-invalid="!!errors.subject"
              :aria-describedby="errors.subject ? id('subject-error') : undefined"
            />
            <p v-if="errors.subject" :id="id('subject-error')" class="text-sm text-error">{{ errors.subject }}</p>
          </div>

          <div class="flex flex-col gap-1.5">
            <label :for="id('message')" class="text-sm font-semibold text-gray-900 dark:text-white">
              {{ t('contact.form.message') }} <span class="text-error" aria-hidden="true">*</span>
            </label>
            <UTextarea
              :id="id('message')"
              v-model="form.message"
              :placeholder="t('contact.form.messagePlaceholder')"
              :rows="5"
              size="xl"
              class="w-full"
              :aria-invalid="!!errors.message"
              :aria-describedby="errors.message ? id('message-error') : undefined"
            />
            <p v-if="errors.message" :id="id('message-error')" class="text-sm text-error">{{ errors.message }}</p>
          </div>

          <p v-if="sent" class="rounded-xl border border-green-300 bg-green-50 p-4 text-sm text-green-900 dark:border-green-500/40 dark:bg-green-500/10 dark:text-green-100" role="status">{{ t('contact.form.successAlert') }}</p>
          <p v-if="failure" class="rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-900 dark:border-red-500/40 dark:bg-red-500/10 dark:text-red-100" role="alert">{{ failure }}</p>

          <div class="flex flex-wrap items-center justify-between gap-4">
            <TurnstileBox ref="turnstile" v-model="token" />
            <UButton
              type="submit"
              size="xl"
              :loading="isSubmitting"
              :disabled="isSubmitting"
              class="rounded-full px-6"
            >
              {{ isSubmitting ? t('contact.form.submitting') : t('contact.form.submit') }}
            </UButton>
          </div>
        </form>

        <!-- Direct channels -->
        <div class="glass flex flex-col gap-5 rounded-3xl p-6 sm:p-7">
          <a :href="COMPANY.emailHref" class="group flex items-center gap-4">
            <span class="glass-thin flex size-11 shrink-0 items-center justify-center rounded-xl">
              <UIcon name="i-heroicons-envelope" class="size-5 text-gray-900 dark:text-white" />
            </span>
            <span class="flex flex-col gap-0.5">
              <span class="text-sm text-gray-600 dark:text-gray-400">{{ t('contact.quick.email') }}</span>
              <span class="font-semibold text-gray-900 group-hover:underline group-hover:underline-offset-4 dark:text-white">{{ COMPANY.email }}</span>
            </span>
          </a>
          <a :href="COMPANY.whatsappHref" target="_blank" rel="noopener" class="group flex items-center gap-4">
            <span class="glass-thin flex size-11 shrink-0 items-center justify-center rounded-xl">
              <UIcon name="i-simple-icons-whatsapp" class="size-5 text-gray-900 dark:text-white" />
            </span>
            <span class="flex flex-col gap-0.5">
              <span class="text-sm text-gray-600 dark:text-gray-400">{{ t('contact.quick.whatsapp') }}</span>
              <span class="font-semibold text-gray-900 group-hover:underline group-hover:underline-offset-4 dark:text-white">
                {{ t('contact.quick.whatsappValue') }} <span aria-hidden="true">↗</span>
                <span class="sr-only">({{ t('common.opensInNewTab') }})</span>
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const { t, locale } = useI18n()
const localePath = useLocalePath()

useSeoMeta({
  title: () => t('contact.seo.title'),
  description: () => t('contact.seo.description'),
  ogTitle: () => t('contact.seo.ogTitle'),
  ogDescription: () => t('contact.seo.ogDescription'),
  ogImage: '/images/noktah-logo.png',
  twitterCard: 'summary_large_image',
  twitterTitle: () => t('contact.seo.twitterTitle'),
  twitterDescription: () => t('contact.seo.twitterDescription'),
  twitterImage: '/images/noktah-logo.png',
  keywords: () => t('contact.seo.keywords'),
})

const uid = useId()
const id = (n: string) => `${uid}-${n}`

const blank = () => ({ name: '', email: '', subject: '', message: '' })
const form = ref(blank())
const errors = ref<Record<string, string>>({})
const isSubmitting = ref(false)
const token = ref('')
const turnstile = ref<{ reset: () => void }>()
const sent = ref(false)
const failure = ref('')
const siteKey = useRuntimeConfig().public.turnstileSiteKey

// Computed so switching language re-labels the select in place.
const SUBJECT_KEYS = ['partnership', 'project', 'career', 'eskala', 'venyu', 'general', 'support', 'media']
const subjectOptions = computed(() => SUBJECT_KEYS.map(k => t(`contact.subjects.${k}`)))

// Careers have their own page and form: the choice leads there instead of sending an email.
watch(() => form.value.subject, (s) => {
  if (s === t('contact.subjects.career')) navigateTo(localePath('/career'))
})

function validate() {
  const f = form.value
  const e: Record<string, string> = {}
  if (!f.name.trim()) e.name = t('contact.validation.nameRequired')
  if (!f.email.trim()) e.email = t('contact.validation.emailRequired')
  else if (!/^[^@\s<>,;"']+@[^@\s<>,;"']+\.[^@\s<>,;"']+$/.test(f.email.trim())) e.email = t('contact.validation.emailInvalid')
  if (!f.subject) e.subject = t('contact.validation.subjectRequired')
  if (!f.message.trim()) e.message = t('contact.validation.messageRequired')
  else if (f.message.trim().length < 10) e.message = t('contact.validation.messageTooShort')
  return e
}

// Shown as sent only after the Hub says it was delivered.
async function submitForm() {
  sent.value = false
  failure.value = ''
  errors.value = validate()
  const firstBad = Object.keys(errors.value)[0]
  if (firstBad) {
    document.getElementById(id(firstBad))?.focus()
    return
  }
  if (siteKey && !token.value) {
    failure.value = t('contact.form.robotError')
    return
  }

  isSubmitting.value = true
  const f = form.value
  try {
    const res = await $fetch<{ sent?: boolean }>('/api/contact', {
      method: 'POST',
      body: {
        name: f.name.trim(),
        email: f.email.trim(),
        subject: f.subject,
        message: f.message.trim(),
        locale: locale.value,
        'cf-turnstile-response': token.value,
      },
    })
    if (res?.sent === true) {
      sent.value = true
      form.value = blank()
    } else {
      failure.value = t('contact.form.errorAlert')
    }
  } catch (e) {
    const code = (e as { data?: { error?: string } })?.data?.error
    failure.value = code === 'spam' ? t('contact.form.robotError') : t('contact.form.errorAlert')
  } finally {
    isSubmitting.value = false
    turnstile.value?.reset() // a Turnstile token works once
  }
}
</script>
