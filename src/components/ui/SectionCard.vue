<template>
  <section class="mb-12">
    <div class="bg-[#2b2d31] rounded-xl shadow-lg p-8 border border-[#3f4147]">
      <h2 class="text-3xl font-bold mb-6 text-[#f2f3f5]">
        <slot name="title" />
      </h2>
      <p v-if="$slots.subtitle" class="text-[#949ba4] mb-6">
        <slot name="subtitle" />
      </p>
      <slot />
    </div>
  </section>
</template>

<script setup lang="ts">
</script>