<template>
  <!--
    A floating glass capsule rather than an edge-to-edge bar.
    The glass belongs on the thing content passes *behind*.
  -->
  <header class="sticky top-0 z-50 px-4 pt-3 sm:px-6 sm:pt-4 lg:px-8">
    <nav
      :aria-label="t('nav.label')"
      class="glass mx-auto max-w-7xl rounded-full transition-[box-shadow,background-color] duration-500"
      :class="scrolled ? 'glass-thick' : ''"
    >
      <div class="flex h-14 items-center gap-3 pl-2.5 pr-2 sm:h-15 sm:pl-3.5">
        <!-- Logo / wordmark -->
        <NuxtLink :to="localePath('/')" class="flex shrink-0 items-center gap-2.5">
          <!-- No nested glass: a backdrop-filter inside a backdrop-filter
               samples its parent's already-blurred output and muddies it. -->
          <span class="flex h-9 w-9 items-center justify-center rounded-full bg-white/75 p-1 ring-1 ring-white/60 sm:h-10 sm:w-10 dark:bg-white/10 dark:ring-white/15">
            <img src="/images/noktah-logo.png" :alt="t('common.logoAlt')" class="h-full w-full object-contain">
          </span>
          <span class="wordmark text-lg text-gray-900 sm:text-xl dark:text-white">NOKTAH</span>
        </NuxtLink>

        <!-- Desktop navigation -->
        <div class="ml-auto hidden items-center gap-0.5 lg:flex">
          <NuxtLink
            v-for="item in navItems"
            :key="item.to"
            :to="localePath(item.to)"
            class="rounded-full px-4 py-2 text-sm font-medium text-gray-700 transition-colors duration-200 hover:bg-black/4 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-white/10 dark:hover:text-white"
            :exact-active-class="item.to === '/' ? '!bg-primary !text-inverted font-semibold' : undefined"
            :active-class="item.to === '/' ? undefined : '!bg-primary !text-inverted font-semibold'"
          >
            {{ t(item.key) }}
          </NuxtLink>
        </div>

        <!-- Controls -->
        <div class="ml-auto flex items-center gap-1.5 sm:gap-2">
          <!-- Language switcher. Uses switchLocalePath so the reader stays
               on the same page when changing language, and sets the
               detection cookie so the choice sticks. -->
          <div class="flex items-center rounded-full bg-black/5 p-0.5 dark:bg-white/10">
            <NuxtLink
              v-for="l in locales"
              :key="l.code"
              :to="switchLocalePath(l.code)"
              class="rounded-full px-2.5 py-1.5 text-xs font-bold uppercase transition-colors duration-200"
              :class="l.code === locale
                ? 'bg-white text-gray-900 shadow-sm dark:bg-white/20 dark:text-white'
                : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white'"
              :aria-label="l.name"
              :aria-current="l.code === locale ? 'true' : undefined"
              :lang="l.code"
            >
              {{ l.code }}
            </NuxtLink>
          </div>

          <!-- Theme: an icon button showing the mode it switches to. -->
          <ClientOnly>
            <button
              type="button"
              class="flex h-10 w-10 items-center justify-center rounded-full text-gray-700 transition-colors hover:bg-black/4 dark:text-gray-300 dark:hover:bg-white/10"
              :aria-label="isDark ? t('nav.lightMode') : t('nav.darkMode')"
              @click="colorMode.preference = isDark ? 'light' : 'dark'"
            >
              <UIcon :name="isDark ? 'i-heroicons-sun' : 'i-heroicons-moon'" class="text-xl" />
            </button>
            <template #fallback>
              <span class="h-10 w-10" aria-hidden="true" />
            </template>
          </ClientOnly>

          <UButton
            :to="localePath('/contact')"
            class="hidden rounded-full px-4.5 py-2.5 font-semibold sm:inline-flex"
            :class="isContact ? 'ring-2 ring-teal-500 ring-offset-2 ring-offset-transparent' : ''"
            :aria-current="isContact ? 'page' : undefined"
          >
            {{ t('nav.contact') }}
          </UButton>

          <UButton
            :icon="mobileMenuOpen ? 'i-heroicons-x-mark' : 'i-heroicons-bars-3'"
            variant="ghost"
            color="neutral"
            size="lg"
            class="rounded-full lg:hidden"
            :aria-expanded="mobileMenuOpen"
            :aria-label="t('nav.toggleMenu')"
            @click="mobileMenuOpen = !mobileMenuOpen"
          />
        </div>
      </div>
    </nav>

    <!-- Mobile menu: its own floating pane, so it reads as a separate
         sheet of glass rather than a dropdown welded to the bar. -->
    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div v-if="mobileMenuOpen" class="lg:hidden">
        <div class="glass glass-thick mx-auto mt-2 max-w-7xl rounded-3xl p-2">
          <NuxtLink
            v-for="item in mobileItems"
            :key="item.to"
            :to="localePath(item.to)"
            class="block rounded-2xl px-4 py-3 text-base font-medium text-gray-700 transition-colors hover:bg-black/4 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-white/10 dark:hover:text-white"
            :exact-active-class="item.to === '/' ? '!bg-primary !text-inverted' : undefined"
            :active-class="item.to === '/' ? undefined : '!bg-primary !text-inverted'"
          >
            {{ t(item.key) }}
          </NuxtLink>
        </div>
      </div>
    </Transition>
  </header>
</template>

<script setup>
const { t, locale, locales } = useI18n()
const localePath = useLocalePath()
const switchLocalePath = useSwitchLocalePath()
const route = useRoute()
const colorMode = useColorMode()

const isDark = computed(() => colorMode.value === 'dark')
const isContact = computed(() => route.path === localePath('/contact'))

const mobileMenuOpen = ref(false)
watch(() => route.fullPath, () => { mobileMenuOpen.value = false })

// Contact is the one button on the right, so it is not repeated among the links.
const navItems = [
  { to: '/', key: 'nav.home' },
  { to: '/about', key: 'nav.about' },
  { to: '/brands', key: 'nav.brands' },
  { to: '/career', key: 'nav.career' },
]
// On phones the Contact button is hidden, so the menu carries it.
const mobileItems = [...navItems, { to: '/contact', key: 'nav.contact' }]

// The bar thickens once content is behind it — Apple's toolbars are
// nearly clear at rest and densify as you scroll, which keeps labels
// legible over arbitrary content.
const scrolled = ref(false)

const onScroll = () => {
  scrolled.value = window.scrollY > 8
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>
