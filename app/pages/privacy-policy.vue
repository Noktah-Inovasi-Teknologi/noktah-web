<template>
  <LegalLayout
    :title="title"
    :description="t('privacy.hero.description')"
    :last-updated="lastUpdated"
    :sections="sections"
  >
    <section id="introduction">
      <h2>{{ t('privacy.intro.title') }}</h2>
      <i18n-t keypath="privacy.intro.appliesTo" tag="p" scope="global">
        <template #company><strong>Noktah</strong></template>
        <template #eskala><strong>Eskala</strong></template>
        <template #venyu><strong>Venyu</strong></template>
        <template #parent><strong>CV. Amerta Meta Data</strong></template>
      </i18n-t>
      <p>{{ t('privacy.intro.roles') }}</p>
      <p>{{ t('privacy.intro.compliance') }}</p>
      <p>{{ t('privacy.intro.ageRequirement') }}</p>
    </section>

    <section id="information-we-collect">
      <h2>{{ t('privacy.collect.title') }}</h2>
      <h3>{{ t('privacy.collect.personalTitle') }}</h3>
      <p>{{ t('privacy.collect.personalLead') }}</p>
      <ul>
        <li><strong>{{ t('privacy.collect.identityLabel') }}</strong> {{ t('privacy.collect.identityBody') }}</li>
        <li><strong>{{ t('privacy.collect.contactLabel') }}</strong> {{ t('privacy.collect.contactBody') }}</li>
        <li><strong>{{ t('privacy.collect.digitalLabel') }}</strong> {{ t('privacy.collect.digitalBody') }}</li>
        <li><strong>{{ t('privacy.collect.personalizedLabel') }}</strong> {{ t('privacy.collect.personalizedBody') }}</li>
        <li><strong>{{ t('privacy.collect.technicalLabel') }}</strong> {{ t('privacy.collect.technicalBody') }}</li>
      </ul>

      <h3>{{ t('privacy.collect.serviceTitle') }}</h3>
      <div class="flex flex-col gap-1.5">
        <h4 class="text-[1.0625rem] font-semibold leading-snug text-gray-900 dark:text-white">{{ t('privacy.collect.eskalaTitle') }}</h4>
        <p>{{ t('privacy.collect.eskalaBody') }}</p>
      </div>
      <div class="flex flex-col gap-1.5">
        <h4 class="text-[1.0625rem] font-semibold leading-snug text-gray-900 dark:text-white">{{ t('privacy.collect.venyuTitle') }}</h4>
        <p>{{ t('privacy.collect.venyuBody') }}</p>
      </div>

      <h3>{{ t('privacy.collect.publicTitle') }}</h3>
      <p>{{ t('privacy.collect.publicBody') }}</p>

      <h3>{{ t('privacy.collect.patientTitle') }}</h3>
      <p>{{ t('privacy.collect.patientBody') }}</p>
    </section>

    <section id="platform-data">
      <h2>{{ t('privacy.platform.title') }}</h2>
      <p>{{ t('privacy.platform.lead') }}</p>
      <ul>
        <li v-for="key in platformRouteKeys" :key="key">{{ t(`privacy.platform.${key}`) }}</li>
      </ul>
      <p>{{ t('privacy.platform.consent') }}</p>

      <h3>{{ t('privacy.platform.readTitle') }}</h3>
      <ul>
        <li v-for="key in platformReadKeys" :key="key">{{ t(`privacy.platform.${key}`) }}</li>
      </ul>

      <h3>{{ t('privacy.platform.notReadTitle') }}</h3>
      <ul>
        <li v-for="key in platformNotReadKeys" :key="key">{{ t(`privacy.platform.${key}`) }}</li>
      </ul>

      <h3>{{ t('privacy.platform.useTitle') }}</h3>
      <ul>
        <li v-for="key in platformUseKeys" :key="key">{{ t(`privacy.platform.${key}`) }}</li>
      </ul>

      <h3>{{ t('privacy.platform.aiTitle') }}</h3>
      <p>{{ t('privacy.platform.aiBody') }}</p>

      <h3>{{ t('privacy.platform.commitTitle') }}</h3>
      <p>{{ t('privacy.platform.commitBody') }}</p>

      <h3>{{ t('privacy.platform.retentionTitle') }}</h3>
      <p>{{ t('privacy.platform.retentionBody') }}</p>

      <h3>{{ t('privacy.platform.disconnectTitle') }}</h3>
      <i18n-t keypath="privacy.platform.disconnectBody" tag="p" scope="global">
        <template #link>
          <NuxtLink :to="localePath('/data-deletion')">{{ t('footer.dataDeletion') }}</NuxtLink>
        </template>
      </i18n-t>

      <h3>{{ t('privacy.platform.thirdPartyTitle') }}</h3>
      <p>{{ t('privacy.platform.thirdPartyBody') }}</p>
    </section>

    <section id="legal-basis">
      <h2>{{ t('privacy.legalBasis.title') }}</h2>
      <p>{{ t('privacy.legalBasis.lead') }}</p>
      <h3>{{ t('privacy.legalBasis.consentTitle') }}</h3>
      <p>{{ t('privacy.legalBasis.consentBody') }}</p>
      <h3>{{ t('privacy.legalBasis.contractTitle') }}</h3>
      <p>{{ t('privacy.legalBasis.contractBody') }}</p>
      <h3>{{ t('privacy.legalBasis.legalTitle') }}</h3>
      <p>{{ t('privacy.legalBasis.legalBody') }}</p>
      <h3>{{ t('privacy.legalBasis.legitimateTitle') }}</h3>
      <p>{{ t('privacy.legalBasis.legitimateBody') }}</p>
    </section>

    <section id="how-we-use">
      <h2>{{ t('privacy.use.title') }}</h2>
      <p>{{ t('privacy.use.lead') }}</p>
      <h3>{{ t('privacy.use.serviceTitle') }}</h3>
      <ul>
        <li>{{ t('privacy.use.service1') }}</li>
        <li>{{ t('privacy.use.service2') }}</li>
        <li>{{ t('privacy.use.service3') }}</li>
        <li>{{ t('privacy.use.service4') }}</li>
      </ul>
      <h3>{{ t('privacy.use.businessTitle') }}</h3>
      <ul>
        <li>{{ t('privacy.use.business1') }}</li>
        <li>{{ t('privacy.use.business2') }}</li>
        <li>{{ t('privacy.use.business3') }}</li>
        <li>{{ t('privacy.use.business4') }}</li>
      </ul>
    </section>

    <section id="content-ownership">
      <h2>{{ t('privacy.content.title') }}</h2>
      <h3>{{ t('privacy.content.professionalTitle') }}</h3>
      <i18n-t keypath="privacy.content.professionalLead" tag="p" scope="global">
        <template #highlight><strong>{{ t('privacy.content.professionalHighlight') }}</strong></template>
      </i18n-t>
      <p>{{ t('privacy.content.professionalDetail') }}</p>

      <h3>{{ t('privacy.content.ugcTitle') }}</h3>
      <i18n-t keypath="privacy.content.ugcLead" tag="p" scope="global">
        <template #highlight><strong>{{ t('privacy.content.ugcHighlight') }}</strong></template>
      </i18n-t>
      <ul>
        <li>{{ t('privacy.content.ugc1') }}</li>
        <li>{{ t('privacy.content.ugc2') }}</li>
        <li>{{ t('privacy.content.ugc3') }}</li>
      </ul>
      <p>{{ t('privacy.content.ugcWithdraw') }}</p>
    </section>

    <section id="data-sharing">
      <h2>{{ t('privacy.sharing.title') }}</h2>
      <p>{{ t('privacy.sharing.lead') }}</p>
      <h3>{{ t('privacy.sharing.internalTitle') }}</h3>
      <p>{{ t('privacy.sharing.internalBody') }}</p>
      <h3>{{ t('privacy.sharing.vendorsTitle') }}</h3>
      <p>{{ t('privacy.sharing.vendorsBody') }}</p>
      <ul>
        <li v-for="key in vendorKeys" :key="key">{{ t(`privacy.sharing.${key}`) }}</li>
      </ul>
      <p>{{ t('privacy.sharing.vendorsNote') }}</p>
      <h3>{{ t('privacy.sharing.legalTitle') }}</h3>
      <p>{{ t('privacy.sharing.legalBody') }}</p>
      <h3>{{ t('privacy.sharing.authorityTitle') }}</h3>
      <p>{{ t('privacy.sharing.authorityBody') }}</p>
      <h3>{{ t('privacy.sharing.safetyTitle') }}</h3>
      <p>{{ t('privacy.sharing.safetyBody') }}</p>
      <h3>{{ t('privacy.sharing.transferTitle') }}</h3>
      <p>{{ t('privacy.sharing.transferBody') }}</p>
      <p>{{ t('privacy.sharing.noSale') }}</p>
    </section>

    <section id="data-security">
      <h2>{{ t('privacy.security.title') }}</h2>
      <p>{{ t('privacy.security.lead') }}</p>
      <ul>
        <li v-for="key in securityKeys" :key="key">{{ t(`privacy.security.${key}`) }}</li>
      </ul>
      <p>{{ t('privacy.security.yourPart') }}</p>
      <h3>{{ t('privacy.security.commitmentTitle') }}</h3>
      <p>{{ t('privacy.security.commitmentBody') }}</p>
      <p>{{ t('privacy.security.breachBody') }}</p>
    </section>

    <section id="your-rights">
      <h2>{{ t('privacy.rights.title') }}</h2>
      <p>{{ t('privacy.rights.lead') }}</p>
      <h3>{{ t('privacy.rights.accessTitle') }}</h3>
      <p>{{ t('privacy.rights.accessBody') }}</p>
      <h3>{{ t('privacy.rights.rectificationTitle') }}</h3>
      <p>{{ t('privacy.rights.rectificationBody') }}</p>
      <h3>{{ t('privacy.rights.erasureTitle') }}</h3>
      <p>{{ t('privacy.rights.erasureBody') }}</p>
      <h3>{{ t('privacy.rights.withdrawTitle') }}</h3>
      <p>{{ t('privacy.rights.withdrawBody') }}</p>
      <h3>{{ t('privacy.rights.objectTitle') }}</h3>
      <p>{{ t('privacy.rights.objectBody') }}</p>
      <h3>{{ t('privacy.rights.portabilityTitle') }}</h3>
      <p>{{ t('privacy.rights.portabilityBody') }}</p>
      <h3>{{ t('privacy.rights.restrictTitle') }}</h3>
      <p>{{ t('privacy.rights.restrictBody') }}</p>
      <h3>{{ t('privacy.rights.informationTitle') }}</h3>
      <p>{{ t('privacy.rights.informationBody') }}</p>

      <h3>{{ t('privacy.rights.exerciseTitle') }}</h3>
      <i18n-t keypath="privacy.rights.exerciseLead" tag="p" scope="global">
        <template #email><strong>{{ COMPANY.email }}</strong></template>
      </i18n-t>
      <i18n-t keypath="privacy.rights.exerciseDeletion" tag="p" scope="global">
        <template #link>
          <NuxtLink :to="localePath('/data-deletion')">{{ t('footer.dataDeletion') }}</NuxtLink>
        </template>
      </i18n-t>
      <p>{{ t('privacy.rights.exerciseVerify') }}</p>
      <p>{{ t('privacy.rights.exerciseNote') }}</p>
    </section>

    <section id="applicants">
      <h2>{{ t('privacy.applicants.title') }}</h2>
      <p>{{ t('privacy.applicants.lead') }}</p>
      <template v-for="k in applicantKeys" :key="k">
        <h3>{{ t(`privacy.applicants.${k}Title`) }}</h3>
        <i18n-t v-if="k === 'requests'" keypath="privacy.applicants.requestsBody" tag="p" scope="global">
          <template #email><strong>{{ COMPANY.email }}</strong></template>
        </i18n-t>
        <p v-else>{{ t(`privacy.applicants.${k}Body`) }}</p>
      </template>
    </section>

    <section id="data-retention">
      <h2>{{ t('privacy.retention.title') }}</h2>
      <p>{{ t('privacy.retention.lead') }}</p>
      <h3>{{ t('privacy.retention.generalTitle') }}</h3>
      <p>{{ t('privacy.retention.generalBody') }}</p>
      <h3>{{ t('privacy.sharing.legalTitle') }}</h3>
      <p>{{ t('privacy.retention.generalNote') }}</p>
      <h3>{{ t('privacy.retention.professionalTitle') }}</h3>
      <p>{{ t('privacy.retention.professionalBody') }}</p>
      <h3>{{ t('privacy.retention.platformTitle') }}</h3>
      <p>{{ t('privacy.retention.platformBody') }}</p>
      <h3>{{ t('privacy.retention.backupTitle') }}</h3>
      <p>{{ t('privacy.retention.backupBody') }}</p>
      <h3>{{ t('privacy.retention.aggregateTitle') }}</h3>
      <p>{{ t('privacy.retention.aggregateBody') }}</p>
    </section>

    <section id="international-transfers">
      <h2>{{ t('privacy.transfers.title') }}</h2>
      <p>{{ t('privacy.transfers.lead') }}</p>
      <p>{{ t('privacy.transfers.detail') }}</p>
    </section>

    <section id="cookies">
      <h2>{{ t('privacy.cookies.title') }}</h2>
      <p>{{ t('privacy.cookies.lead') }}</p>
      <h3>{{ t('privacy.cookies.essentialTitle') }}</h3>
      <p>{{ t('privacy.cookies.essentialBody') }}</p>
      <h3>{{ t('privacy.cookies.nonEssentialTitle') }}</h3>
      <p>{{ t('privacy.cookies.nonEssentialBody') }}</p>
      <h3>{{ t('privacy.cookies.appTitle') }}</h3>
      <p>{{ t('privacy.cookies.appBody') }}</p>
      <p>{{ t('privacy.cookies.manage') }}</p>
    </section>

    <section id="policy-changes">
      <h2>{{ t('privacy.changes.title') }}</h2>
      <p>{{ t('privacy.changes.lead') }}</p>
      <h3>{{ t('privacy.changes.notificationTitle') }}</h3>
      <p>{{ t('privacy.changes.notificationBody') }}</p>
      <h3>{{ t('privacy.changes.effectiveTitle') }}</h3>
      <p>{{ t('privacy.changes.effectiveBody') }}</p>
      <h3>{{ t('privacy.changes.continuedTitle') }}</h3>
      <p>{{ t('privacy.changes.continuedBody') }}</p>
    </section>

    <section id="contact">
      <h2>{{ t('privacy.contact.title') }}</h2>
      <p>{{ t('privacy.contact.lead') }}</p>
      <h3>{{ t('privacy.contact.dpoTitle') }}</h3>
      <p>{{ COMPANY.email }}<br>{{ COMPANY.phoneDisplay }}</p>
      <h3>{{ t('privacy.contact.responseTitle') }}</h3>
      <p class="text-gray-600 dark:text-gray-400">{{ t('privacy.contact.responseBody') }}</p>
      <h3>{{ t('privacy.contact.companyTitle') }}</h3>
      <p>
        <strong>Noktah</strong><br>CV. Amerta Meta Data
        <template v-for="line in COMPANY.addressLines" :key="line"><br>{{ line }}</template>
      </p>
      <h3>{{ t('privacy.contact.authorityTitle') }}</h3>
      <p class="text-gray-600 dark:text-gray-400">{{ t('privacy.contact.authorityBody') }}</p>
    </section>

    <section id="governing-law">
      <h2>{{ t('privacy.compliance.title') }}</h2>
      <p>{{ t('privacy.compliance.body') }}</p>
      <p class="text-gray-600 dark:text-gray-400">
        {{ t('privacy.compliance.badge1') }} • {{ t('privacy.compliance.badge2') }} • {{ t('privacy.hero.lastUpdatedLabel') }} {{ lastUpdated }}
      </p>
    </section>
  </LegalLayout>
</template>

<script setup>
const { t } = useI18n()
const localePath = useLocalePath()

// Key names only — strings are looked up with t() in the template so they
// follow a language switch without a reload.
const platformRouteKeys = ['route1', 'route2', 'route3']
const platformReadKeys = ['read1', 'read2', 'read3', 'read4', 'read5']
const platformNotReadKeys = ['notRead1', 'notRead2', 'notRead3', 'notRead4', 'notRead5']
const platformUseKeys = ['use1', 'use2', 'use3', 'use4']
const vendorKeys = ['vendor1', 'vendor2', 'vendor3']
const securityKeys = ['measure1', 'measure2', 'measure3', 'measure4']
const applicantKeys = ['apply', 'task', 'interview', 'offer', 'ai', 'kept', 'requests', 'contactForm']

useSeoMeta({
  title: () => t('privacy.seo.title'),
  description: () => t('privacy.seo.description'),
  ogTitle: () => t('privacy.seo.title'),
  ogDescription: () => t('privacy.seo.description'),
  ogImage: '/images/noktah-logo.png',
  twitterCard: 'summary_large_image',
  keywords: () => t('privacy.seo.keywords'),
})

const title = computed(() => `${t('privacy.hero.headingPre')} ${t('privacy.hero.headingAccent')}`)
const lastUpdated = computed(() => t('privacy.lastUpdatedDate'))

// One entry per <section id> above, in page order. The ids "platform-data"
// and "applicants" are linked to from elsewhere; keep them.
const sections = computed(() => [
  { id: 'introduction', title: t('privacy.intro.title') },
  { id: 'information-we-collect', title: t('privacy.collect.title') },
  { id: 'platform-data', title: t('privacy.platform.title') },
  { id: 'legal-basis', title: t('privacy.legalBasis.title') },
  { id: 'how-we-use', title: t('privacy.use.title') },
  { id: 'content-ownership', title: t('privacy.content.title') },
  { id: 'data-sharing', title: t('privacy.sharing.title') },
  { id: 'data-security', title: t('privacy.security.title') },
  { id: 'your-rights', title: t('privacy.rights.title') },
  { id: 'applicants', title: t('privacy.applicants.title') },
  { id: 'data-retention', title: t('privacy.retention.title') },
  { id: 'international-transfers', title: t('privacy.transfers.title') },
  { id: 'cookies', title: t('privacy.cookies.title') },
  { id: 'policy-changes', title: t('privacy.changes.title') },
  { id: 'contact', title: t('privacy.contact.title') },
  { id: 'governing-law', title: t('privacy.compliance.title') },
])
</script>
