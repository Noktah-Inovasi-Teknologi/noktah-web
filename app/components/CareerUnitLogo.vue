<template>
  <!-- The logos have dark lettering, so they sit on a white plate in light and dark mode alike. -->
  <span class="inline-flex items-center bg-white ring-1 ring-black/5" :class="size === 'sm' ? 'rounded-lg px-2.5 py-1.5' : 'rounded-xl px-4 py-2'">
    <img v-if="src" :src="src" :alt="name" :class="size === 'sm' ? 'h-5 w-auto' : 'h-7 w-auto sm:h-8'" :height="size === 'sm' ? 20 : 32">
    <span v-else class="font-semibold text-gray-900">{{ name }}</span>
  </span>
</template>

<script setup lang="ts">
const props = defineProps<{ unit: string; name: string; size?: 'sm' | 'md' }>()
const src = computed(() => unitLogo(props.unit))
</script>
