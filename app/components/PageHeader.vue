<template>
  <!-- Compact header: the page's content starts on the first screen. -->
  <section class="pt-14 pb-4 sm:pt-16">
    <div class="mx-auto flex max-w-7xl flex-col gap-4 px-4 sm:px-6 lg:px-8">
      <h1 class="text-4xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-5xl dark:text-white">
        {{ title }}<NDot />
      </h1>
      <p v-if="lead" class="max-w-3xl text-lg leading-relaxed text-gray-600 sm:text-xl dark:text-gray-400">
        {{ lead }}
      </p>
      <slot />
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{ title: string; lead?: string }>()
</script>
