<template>
  <LegalLayout
    :title="title"
    :description="t('terms.hero.description')"
    :last-updated="lastUpdated"
    :sections="sections"
  >
    <section id="introduction">
      <h2>{{ t('terms.intro.title') }}</h2>
      <i18n-t keypath="terms.intro.agreement" tag="p" scope="global">
        <template #company><strong>Noktah</strong></template>
        <template #parent><strong>CV. Amerta Meta Data</strong></template>
        <template #eskala><strong>Eskala</strong></template>
        <template #venyu><strong>Venyu</strong></template>
      </i18n-t>
      <p>{{ t('terms.intro.acceptance') }}</p>
      <p>{{ t('terms.intro.ageRequirement') }}</p>
    </section>

    <section id="accounts">
      <h2>{{ t('terms.accounts.title') }}</h2>
      <h3>{{ t('terms.accounts.creationTitle') }}</h3>
      <ul>
        <li>{{ t('terms.accounts.c1') }}</li>
        <li>{{ t('terms.accounts.c2') }}</li>
        <li>{{ t('terms.accounts.c3') }}</li>
        <li>{{ t('terms.accounts.c4') }}</li>
      </ul>
      <h3>{{ t('terms.accounts.securityTitle') }}</h3>
      <p>{{ t('terms.accounts.securityBody') }}</p>
    </section>

    <section id="service-usage">
      <h2>{{ t('terms.usage.title') }}</h2>
      <h3>{{ t('terms.usage.permittedTitle') }}</h3>
      <p>{{ t('terms.usage.permittedLead') }}</p>
      <ul>
        <li>{{ t('terms.usage.p1') }}</li>
        <li>{{ t('terms.usage.p2') }}</li>
      </ul>
      <h3>{{ t('terms.usage.prohibitedTitle') }}</h3>
      <ul>
        <li>{{ t('terms.usage.x1') }}</li>
        <li>{{ t('terms.usage.x2') }}</li>
        <li>{{ t('terms.usage.x3') }}</li>
        <li>{{ t('terms.usage.x4') }}</li>
        <li>{{ t('terms.usage.x5') }}</li>
        <li>{{ t('terms.usage.x6') }}</li>
        <li>{{ t('terms.usage.x7') }}</li>
        <li>{{ t('terms.usage.x8') }}</li>
      </ul>
    </section>

    <section id="intellectual-property">
      <h2>{{ t('terms.ip.title') }}</h2>
      <h3>{{ t('terms.ip.professionalTitle') }}</h3>
      <p><strong>{{ t('terms.ip.professionalLead') }}</strong></p>
      <div class="flex flex-col gap-1.5">
        <h4 class="text-[1.0625rem] font-semibold leading-snug text-gray-900 dark:text-white">{{ t('terms.ip.eskalaTitle') }}</h4>
        <p>{{ t('terms.ip.eskalaBody') }}</p>
      </div>
      <div class="flex flex-col gap-1.5">
        <h4 class="text-[1.0625rem] font-semibold leading-snug text-gray-900 dark:text-white">{{ t('terms.ip.venyuTitle') }}</h4>
        <p>{{ t('terms.ip.venyuBody') }}</p>
      </div>

      <h3>{{ t('terms.ip.userTitle') }}</h3>
      <p>{{ t('terms.ip.userLead') }}</p>
      <ul>
        <li>{{ t('terms.ip.u1') }}</li>
        <li>{{ t('terms.ip.u2') }}</li>
        <li>{{ t('terms.ip.u3') }}</li>
      </ul>

      <h3>{{ t('terms.ip.ourTitle') }}</h3>
      <p>{{ t('terms.ip.ourBody') }}</p>
    </section>

    <section id="payment">
      <h2>{{ t('terms.payment.title') }}</h2>
      <h3>{{ t('terms.payment.termsTitle') }}</h3>
      <ul>
        <li>{{ t('terms.payment.t1') }}</li>
        <li>{{ t('terms.payment.t2') }}</li>
        <li>{{ t('terms.payment.t3') }}</li>
        <li>{{ t('terms.payment.t4') }}</li>
      </ul>

      <h3>{{ t('terms.payment.eskalaTitle') }}</h3>
      <ul>
        <li v-for="n in ['e1', 'e2', 'e3']" :key="n">{{ t(`terms.payment.${n}`) }}</li>
      </ul>

      <h3>{{ t('terms.payment.lateTitle') }}</h3>
      <p>{{ t('terms.payment.lateBody') }}</p>
      <p>{{ t('terms.payment.disputeBody') }}</p>
    </section>

    <section id="availability">
      <h2>{{ t('terms.availability.title') }}</h2>
      <h3>{{ t('terms.availability.availabilityTitle') }}</h3>
      <p>{{ t('terms.availability.availabilityLead') }}</p>
      <ul>
        <li>{{ t('terms.availability.a1') }}</li>
        <li>{{ t('terms.availability.a2') }}</li>
        <li>{{ t('terms.availability.a3') }}</li>
        <li>{{ t('terms.availability.a4') }}</li>
        <li>{{ t('terms.availability.a5') }}</li>
        <li>{{ t('terms.availability.a6') }}</li>
      </ul>

      <h3>{{ t('terms.availability.modificationsTitle') }}</h3>
      <p>{{ t('terms.availability.modificationsLead') }}</p>
      <ul>
        <li>{{ t('terms.availability.m1') }}</li>
        <li>{{ t('terms.availability.m2') }}</li>
        <li>{{ t('terms.availability.m3') }}</li>
      </ul>
    </section>

    <section id="user-conduct">
      <h2>{{ t('terms.conduct.title') }}</h2>
      <h3>{{ t('terms.conduct.standardsTitle') }}</h3>
      <p>{{ t('terms.conduct.standardsLead') }}</p>
      <div class="flex flex-col gap-2">
        <h4 class="text-[1.0625rem] font-semibold leading-snug text-gray-900 dark:text-white">{{ t('terms.conduct.encouragedTitle') }}</h4>
        <ul>
          <li>{{ t('terms.conduct.e1') }}</li>
          <li>{{ t('terms.conduct.e2') }}</li>
          <li>{{ t('terms.conduct.e3') }}</li>
          <li>{{ t('terms.conduct.e4') }}</li>
        </ul>
      </div>
      <div class="flex flex-col gap-2">
        <h4 class="text-[1.0625rem] font-semibold leading-snug text-gray-900 dark:text-white">{{ t('terms.conduct.prohibitedTitle') }}</h4>
        <ul>
          <li>{{ t('terms.conduct.x1') }}</li>
          <li>{{ t('terms.conduct.x2') }}</li>
          <li>{{ t('terms.conduct.x3') }}</li>
          <li>{{ t('terms.conduct.x4') }}</li>
        </ul>
      </div>

      <h3>{{ t('terms.conduct.enforcementTitle') }}</h3>
      <p>{{ t('terms.conduct.enforcementLead') }}</p>
      <ul>
        <li>{{ t('terms.conduct.f1') }}</li>
        <li>{{ t('terms.conduct.f2') }}</li>
        <li>{{ t('terms.conduct.f3') }}</li>
        <li>{{ t('terms.conduct.f4') }}</li>
      </ul>
    </section>

    <section id="termination">
      <h2>{{ t('terms.termination.title') }}</h2>
      <h3>{{ t('terms.termination.byYouTitle') }}</h3>
      <p>{{ t('terms.termination.byYouLead') }}</p>
      <ul>
        <li>{{ t('terms.termination.y1') }}</li>
        <li>{{ t('terms.termination.y2') }}</li>
        <li>{{ t('terms.termination.y3') }}</li>
        <li>{{ t('terms.termination.y4') }}</li>
      </ul>

      <h3>{{ t('terms.termination.byUsTitle') }}</h3>
      <p>{{ t('terms.termination.byUsLead') }}</p>
      <ul>
        <li>{{ t('terms.termination.u1') }}</li>
        <li>{{ t('terms.termination.u2') }}</li>
        <li>{{ t('terms.termination.u3') }}</li>
        <li>{{ t('terms.termination.u4') }}</li>
        <li>{{ t('terms.termination.u5') }}</li>
        <li>{{ t('terms.termination.u6') }}</li>
      </ul>

      <h3>{{ t('terms.termination.effectTitle') }}</h3>
      <p>{{ t('terms.termination.effectBody') }}</p>
    </section>

    <section id="liability">
      <h2>{{ t('terms.liability.title') }}</h2>
      <h3>{{ t('terms.liability.disclaimersTitle') }}</h3>
      <p><strong>{{ t('terms.liability.asIs') }}</strong> {{ t('terms.liability.disclaimersLead') }}</p>
      <ul>
        <li>{{ t('terms.liability.d1') }}</li>
        <li>{{ t('terms.liability.d2') }}</li>
        <li>{{ t('terms.liability.d3') }}</li>
        <li>{{ t('terms.liability.d4') }}</li>
      </ul>

      <h3>{{ t('terms.liability.limitationTitle') }}</h3>
      <p>{{ t('terms.liability.limitationLead') }}</p>
      <div class="flex flex-col gap-1.5">
        <h4 class="text-[1.0625rem] font-semibold leading-snug text-gray-900 dark:text-white">{{ t('terms.liability.financialTitle') }}</h4>
        <p>{{ t('terms.liability.financialBody') }}</p>
      </div>
      <div class="flex flex-col gap-1.5">
        <h4 class="text-[1.0625rem] font-semibold leading-snug text-gray-900 dark:text-white">{{ t('terms.liability.damagesTitle') }}</h4>
        <p>{{ t('terms.liability.damagesBody') }}</p>
      </div>
      <div class="flex flex-col gap-1.5">
        <h4 class="text-[1.0625rem] font-semibold leading-snug text-gray-900 dark:text-white">{{ t('terms.liability.professionalTitle') }}</h4>
        <p>{{ t('terms.liability.professionalBody') }}</p>
      </div>

      <h3>{{ t('terms.liability.exceptionsTitle') }}</h3>
      <p>{{ t('terms.liability.exceptionsBody') }}</p>
    </section>

    <section id="governing-law">
      <h2>{{ t('terms.law.title') }}</h2>
      <h3>{{ t('terms.law.governingTitle') }}</h3>
      <p>{{ t('terms.law.governingLead') }}</p>
      <ul>
        <li>{{ t('terms.law.l1') }}</li>
        <li>{{ t('terms.law.l2') }}</li>
        <li>{{ t('terms.law.l3') }}</li>
        <li>{{ t('terms.law.l4') }}</li>
        <li>{{ t('terms.law.l5') }}</li>
        <li>{{ t('terms.law.l6') }}</li>
      </ul>

      <h3>{{ t('terms.law.disputeTitle') }}</h3>
      <ol>
        <li>
          <h4 class="text-[1.0625rem] font-semibold leading-snug text-gray-900 dark:text-white">{{ t('terms.law.step1Title') }}</h4>
          <p class="mt-1">{{ t('terms.law.step1Body') }}</p>
        </li>
        <li>
          <h4 class="text-[1.0625rem] font-semibold leading-snug text-gray-900 dark:text-white">{{ t('terms.law.step2Title') }}</h4>
          <p class="mt-1">{{ t('terms.law.step2Body') }}</p>
        </li>
        <li>
          <h4 class="text-[1.0625rem] font-semibold leading-snug text-gray-900 dark:text-white">{{ t('terms.law.step3Title') }}</h4>
          <p class="mt-1">{{ t('terms.law.step3Body') }}</p>
        </li>
        <li>
          <h4 class="text-[1.0625rem] font-semibold leading-snug text-gray-900 dark:text-white">{{ t('terms.law.step4Title') }}</h4>
          <p class="mt-1">{{ t('terms.law.step4Body') }}</p>
        </li>
      </ol>

      <h3>{{ t('terms.law.timeTitle') }}</h3>
      <p>{{ t('terms.law.timeBody') }}</p>
    </section>

    <section id="contact">
      <h2>{{ t('terms.contact.title') }}</h2>
      <p>{{ t('terms.contact.lead') }}</p>
      <h3>{{ t('terms.contact.legalTitle') }}</h3>
      <p>{{ COMPANY.email }}<br>{{ COMPANY.phoneDisplay }}</p>
      <h3>{{ t('terms.contact.hoursTitle') }}</h3>
      <p class="text-gray-600 dark:text-gray-400">
        {{ t('terms.contact.hours1') }}<br>
        {{ t('terms.contact.hours2') }}<br>
        {{ t('terms.contact.hours3') }}
      </p>
      <h3>{{ t('terms.contact.entityTitle') }}</h3>
      <p>
        <strong>Noktah</strong><br>CV. Amerta Meta Data
        <template v-for="line in COMPANY.addressLines" :key="line"><br>{{ line }}</template>
      </p>
      <h3>{{ t('terms.contact.responseTitle') }}</h3>
      <p class="text-gray-600 dark:text-gray-400">{{ t('terms.contact.responseBody') }}</p>
    </section>

    <section id="legal-compliance">
      <h2>{{ t('terms.compliance.title') }}</h2>
      <p>{{ t('terms.compliance.body') }}</p>
      <p class="text-gray-600 dark:text-gray-400">
        {{ t('terms.compliance.badge1') }} • {{ t('terms.compliance.badge2') }} • {{ t('terms.compliance.badge3') }} • {{ t('terms.hero.lastUpdatedLabel') }} {{ lastUpdated }}
      </p>
    </section>
  </LegalLayout>
</template>

<script setup>
const { t } = useI18n()

useSeoMeta({
  title: () => t('terms.seo.title'),
  description: () => t('terms.seo.description'),
  ogTitle: () => t('terms.seo.title'),
  ogDescription: () => t('terms.seo.description'),
  ogImage: '/images/noktah-logo.png',
  twitterCard: 'summary_large_image',
  keywords: () => t('terms.seo.keywords'),
})

const title = computed(() => `${t('terms.hero.headingPre')} ${t('terms.hero.headingAccent')}`)
const lastUpdated = computed(() => t('terms.lastUpdatedDate'))

// One entry per <section id> above, in page order.
const sections = computed(() => [
  { id: 'introduction', title: t('terms.intro.title') },
  { id: 'accounts', title: t('terms.accounts.title') },
  { id: 'service-usage', title: t('terms.usage.title') },
  { id: 'intellectual-property', title: t('terms.ip.title') },
  { id: 'payment', title: t('terms.payment.title') },
  { id: 'availability', title: t('terms.availability.title') },
  { id: 'user-conduct', title: t('terms.conduct.title') },
  { id: 'termination', title: t('terms.termination.title') },
  { id: 'liability', title: t('terms.liability.title') },
  { id: 'governing-law', title: t('terms.law.title') },
  { id: 'contact', title: t('terms.contact.title') },
  { id: 'legal-compliance', title: t('terms.compliance.title') },
])
</script>
