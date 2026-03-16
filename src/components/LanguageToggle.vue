<template>
  <div class="language-toggle">
    <div class="flex items-center space-x-1 bg-[#1e1f22] rounded-lg p-0.5">
      <button
        v-for="lang in languages"
        :key="lang.code"
        @click="setLanguage(lang.code as Language)"
        :class="[
          'px-3 py-1 rounded text-xs font-semibold transition-all',
          currentLanguage === lang.code
            ? 'bg-[#5865f2] text-white'
            : 'text-[#949ba4] hover:text-[#dbdee1] hover:bg-[#2b2d31]'
        ]"
        :title="lang.name"
      >
        <span class="mr-1">{{ lang.flag }}</span>
        {{ lang.code.toUpperCase() }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useLocalization } from '../composables/useLocalization'
import type { Language } from '../composables/useLocalization'

const { currentLanguage, setLanguage, getLanguageName, getLanguageFlag } = useLocalization()

const languages = computed(() => [
  {
    code: 'en',
    name: getLanguageName('en'),
    flag: getLanguageFlag('en')
  },
  {
    code: 'zh',
    name: getLanguageName('zh'),
    flag: getLanguageFlag('zh')
  }
])
</script>

<style scoped>
.language-toggle {
  display: inline-flex;
  align-items: center;
}
</style>
