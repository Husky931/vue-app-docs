<template>
  <div class="flex h-screen bg-[#313338] font-sans">
    <SideNavigation />
    <main class="flex-1 overflow-y-auto">
      <div class="p-8">
        <RouterView />
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import SideNavigation from './SideNavigation.vue';
</script>