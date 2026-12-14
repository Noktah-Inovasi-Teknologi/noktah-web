<template>
  <div class="flex max-w-3xl flex-col gap-3">
    <h2 :id="id" class="text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-[2.125rem] dark:text-white">
      {{ title }}<NDot />
    </h2>
    <p v-if="description" class="text-base leading-relaxed text-gray-600 sm:text-lg dark:text-gray-400">
      {{ description }}
    </p>
  </div>
</template>

<script setup lang="ts">
defineProps<{ title: string; description?: string; id?: string }>()
</script>
