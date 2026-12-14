<template>
  <!-- The brand's own gradient with its logo on a white plate. Brand colour, not ambient decoration. -->
  <div class="flex flex-col items-center justify-center gap-3" :style="{ background: brand.gradient }">
    <span class="flex rounded-2xl bg-white px-4 py-2.5">
      <img :src="brand.logo" alt="" class="h-6 w-auto sm:h-7" height="28">
    </span>
    <span class="h-1 w-14 rounded-full" :style="{ background: brand.accent }" aria-hidden="true" />
  </div>
</template>

<script setup lang="ts">
defineProps<{ brand: Brand }>()
</script>
