<template>
  <SectionCard>
    <template #title>Localizations</template>

    <div class="grid md:grid-cols-2 gap-8 mb-8">
      <!-- Interface Localization -->
      <div>
        <h3 class="text-xl font-semibold mb-4 text-blue-400">Interface Localization</h3>
        <div class="bg-[#1e1f22] rounded-lg p-6">
          <p class="text-sm text-[#949ba4] mb-4">The UI uses key-based localization so the interface can be extended to more languages over time. Users can toggle language from the top navigation.</p>

          <div class="space-y-3">
            <div class="bg-[#313338] rounded-lg p-4 border border-[#3f4147]">
              <div class="flex items-center justify-between mb-3">
                <span class="font-semibold text-sm text-[#f2f3f5]">Language Toggle</span>
                <div class="flex items-center space-x-1 bg-[#1e1f22] rounded-lg p-0.5">
                  <button class="px-3 py-1 bg-[#5865f2] text-white rounded text-xs font-semibold">EN</button>
                  <button class="px-3 py-1 text-[#949ba4] rounded text-xs">中文</button>
                </div>
              </div>
              <div class="grid grid-cols-2 gap-3 text-sm">
                <div class="p-2 bg-blue-500/10 rounded">
                  <div class="text-xs text-blue-400 font-semibold mb-1">English</div>
                  <span class="text-[#dbdee1]">Submit Attempt</span>
                </div>
                <div class="p-2 bg-red-500/10 rounded">
                  <div class="text-xs text-red-400 font-semibold mb-1">中文</div>
                  <span class="text-[#dbdee1]">提交尝试</span>
                </div>
                <div class="p-2 bg-blue-500/10 rounded">
                  <div class="text-xs text-blue-400 font-semibold mb-1">English</div>
                  <span class="text-[#dbdee1]">Submit Work</span>
                </div>
                <div class="p-2 bg-red-500/10 rounded">
                  <div class="text-xs text-red-400 font-semibold mb-1">中文</div>
                  <span class="text-[#dbdee1]">提交作品</span>
                </div>
                <div class="p-2 bg-blue-500/10 rounded">
                  <div class="text-xs text-blue-400 font-semibold mb-1">English</div>
                  <span class="text-[#dbdee1]">My Wallet</span>
                </div>
                <div class="p-2 bg-red-500/10 rounded">
                  <div class="text-xs text-red-400 font-semibold mb-1">中文</div>
                  <span class="text-[#dbdee1]">我的钱包</span>
                </div>
              </div>
            </div>
          </div>

          <div class="mt-4 p-3 bg-blue-500/10 rounded-lg border border-blue-500/20">
            <p class="text-sm text-blue-300"><i class="fas fa-info-circle mr-1"></i>Interface languages are designed to be extensible: add a new locale pack (strings) without changing product docs or task content. Task localization rules can remain bilingual even if the UI supports many languages.</p>
          </div>
        </div>
      </div>

      <!-- Task Content Localization -->
      <div>
        <h3 class="text-xl font-semibold mb-4 text-green-400">Task Content Localization</h3>
        <div class="bg-[#1e1f22] rounded-lg p-6">
          <p class="text-sm text-[#949ba4] mb-4">Task instructions and templates support bilingual localization. The platform can use an LLM to generate draft translations automatically, with human review before publishing.</p>

          <div class="bg-[#313338] rounded-lg p-4 border border-[#3f4147]">
            <h4 class="font-semibold text-sm mb-3 text-[#f2f3f5]">Task: Voice Recording #42</h4>
            <div class="space-y-3">
              <div class="p-3 bg-blue-500/10 rounded-lg">
                <div class="text-xs text-blue-400 font-semibold mb-1">English</div>
                <p class="text-sm text-[#dbdee1]">Record a 30-second commercial voiceover with clear pronunciation and natural tone. File must be MP3 or WAV format.</p>
              </div>
              <div class="p-3 bg-red-500/10 rounded-lg">
                <div class="text-xs text-red-400 font-semibold mb-1">中文</div>
                <p class="text-sm text-[#dbdee1]">录制一段30秒的商业配音，发音清晰，语调自然。文件格式必须为MP3或WAV。</p>
              </div>
            </div>
          </div>

          <div class="mt-4 p-3 bg-yellow-500/10 rounded-lg border border-yellow-500/20">
            <p class="text-sm text-yellow-300"><i class="fas fa-info-circle mr-1"></i>Workflow: author writes the source language → system generates an LLM translation draft → mod/supermod reviews and approves → publish. The system should keep translation metadata (who/when/model/version) and allow edits for terminology consistency.</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Supported Languages -->
    <div>
      <h3 class="text-xl font-semibold mb-4 text-purple-400">Supported Languages</h3>
      <div class="grid md:grid-cols-2 gap-6">
        <div class="p-4 bg-blue-500/10 rounded-lg">
          <div class="flex items-center space-x-3 mb-3">
            <span class="text-2xl">🇺🇸</span>
            <div>
              <h4 class="font-semibold text-blue-400">English</h4>
              <p class="text-xs text-blue-300">Default language</p>
            </div>
          </div>
          <ul class="text-sm text-blue-300 space-y-1">
            <li>• Full interface translation</li>
            <li>• All task content</li>
            <li>• System messages and notifications</li>
            <li>• Help documentation</li>
          </ul>
        </div>
        <div class="p-4 bg-red-500/10 rounded-lg">
          <div class="flex items-center space-x-3 mb-3">
            <span class="text-2xl">🇨🇳</span>
            <div>
              <h4 class="font-semibold text-red-400">简体中文 (Simplified Chinese)</h4>
              <p class="text-xs text-red-300">Fully supported</p>
            </div>
          </div>
          <ul class="text-sm text-red-300 space-y-1">
            <li>• Full interface translation</li>
            <li>• All task content</li>
            <li>• System messages and notifications</li>
            <li>• Help documentation</li>
          </ul>
        </div>
      </div>

      <div class="mt-4 p-3 bg-purple-500/10 rounded-lg border border-purple-500/20">
        <p class="text-sm text-purple-300"><i class="fas fa-info-circle mr-1"></i>Interface localization should be extendable to more languages in the future (add locale packs). Task content localization can remain limited (e.g., EN + 中文) while still supporting many UI languages.</p>
      </div>
    </div>
  </SectionCard>
</template>

<script setup lang="ts">
import SectionCard from '../components/ui/SectionCard.vue';
</script>
