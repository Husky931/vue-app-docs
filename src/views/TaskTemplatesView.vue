<template>
  <SectionCard>
    <template #title>Task Template System</template>
    <template #subtitle>Standardized task creation with flexible, reusable templates</template>

    <div class="grid md:grid-cols-3 gap-6 mb-8">
      <div
        class="template-card bg-linear-to-br from-blue-500/10 to-blue-500/20 rounded-lg p-6 cursor-pointer"
        :class="{ 'ring-2 ring-blue-500': selectedTemplate === 'voiceover' }"
        @click="selectTemplate('voiceover')"
      >
        <div class="flex items-center mb-3">
          <i class="fas fa-microphone-alt text-2xl text-blue-400 mr-3"></i>
          <h3 class="font-semibold text-[#f2f3f5]">Voiceover Template</h3>
        </div>
        <div class="flex flex-wrap gap-1.5 mb-3">
          <span class="px-1.5 py-0.5 bg-blue-500/20 text-blue-300 text-[10px] rounded font-semibold">1 AUDIO SLOT</span>
          <span class="px-1.5 py-0.5 bg-amber-500/20 text-amber-300 text-[10px] rounded font-semibold">TIERED</span>
          <span class="px-1.5 py-0.5 bg-sky-500/15 text-sky-300 text-[10px] rounded font-semibold">EN/CN</span>
        </div>
        <ul class="text-sm text-[#949ba4] space-y-1">
          <li>• Slot: MP3 upload (max 50MB)</li>
          <li>• Auto-checks: sample rate, duration, file size</li>
          <li>• Self-checklist: no background noise, clear pronunciation</li>
        </ul>
      </div>

      <div
        class="template-card bg-linear-to-br from-purple-500/10 to-purple-500/20 rounded-lg p-6 cursor-pointer"
        :class="{ 'ring-2 ring-blue-500': selectedTemplate === 'video' }"
        @click="selectTemplate('video')"
      >
        <div class="flex items-center mb-3">
          <i class="fas fa-video text-2xl text-purple-400 mr-3"></i>
          <h3 class="font-semibold text-[#f2f3f5]">Video Acting Template</h3>
        </div>
        <div class="flex flex-wrap gap-1.5 mb-3">
          <span class="px-1.5 py-0.5 bg-purple-500/20 text-purple-300 text-[10px] rounded font-semibold">2 SLOTS</span>
          <span class="px-1.5 py-0.5 bg-amber-500/20 text-amber-300 text-[10px] rounded font-semibold">TIERED</span>
          <span class="px-1.5 py-0.5 bg-sky-500/15 text-sky-300 text-[10px] rounded font-semibold">EN/CN</span>
        </div>
        <ul class="text-sm text-[#949ba4] space-y-1">
          <li>• Slot 1: Raw video (MP4, max 500MB)</li>
          <li>• Slot 2: Edited final (MP4, max 500MB)</li>
          <li>• Auto-checks: resolution, duration, aspect ratio, codec</li>
        </ul>
      </div>

      <div
        class="template-card bg-linear-to-br from-green-500/10 to-green-500/20 rounded-lg p-6 cursor-pointer"
        :class="{ 'ring-2 ring-blue-500': selectedTemplate === 'translation' }"
        @click="selectTemplate('translation')"
      >
        <div class="flex items-center mb-3">
          <i class="fas fa-language text-2xl text-green-400 mr-3"></i>
          <h3 class="font-semibold text-[#f2f3f5]">Translation Template</h3>
        </div>
        <div class="flex flex-wrap gap-1.5 mb-3">
          <span class="px-1.5 py-0.5 bg-green-500/20 text-green-300 text-[10px] rounded font-semibold">1 TEXT SLOT</span>
          <span class="px-1.5 py-0.5 bg-amber-500/20 text-amber-300 text-[10px] rounded font-semibold">TIERED</span>
          <span class="px-1.5 py-0.5 bg-sky-500/15 text-sky-300 text-[10px] rounded font-semibold">EN/CN</span>
        </div>
        <ul class="text-sm text-[#949ba4] space-y-1">
          <li>• Slot: Text input (UTF-8 required)</li>
          <li>• Auto-checks: encoding, placeholder integrity, structured data</li>
          <li>• Review: OK / Really Good / Not Good + suggest alternative</li>
        </ul>
      </div>
    </div>

    <!-- Template Builder -->
    <div ref="templateBuilder" class="bg-[#1e1f22] rounded-lg p-6">
      <h3 class="text-lg font-semibold mb-4 text-[#f2f3f5]">Template Builder</h3>
      <div class="grid md:grid-cols-2 gap-6">
        <div>
          <h4 class="font-medium mb-3 text-[#dbdee1]">Basic Information</h4>
          <div class="space-y-3">
            <div>
              <label class="block text-sm font-medium mb-1 text-[#dbdee1]">Template Name</label>
              <input type="text" class="w-full p-2 border border-[#3f4147] bg-[#313338] text-[#f2f3f5] rounded-lg" placeholder="Enter template name...">
            </div>
            <div>
              <label class="block text-sm font-medium mb-1 text-[#dbdee1]">Description</label>
              <textarea class="w-full p-2 border border-[#3f4147] bg-[#313338] text-[#f2f3f5] rounded-lg" rows="3" placeholder="Template description..."></textarea>
            </div>
            <div>
              <label class="block text-sm font-medium mb-1 text-[#dbdee1]">Category</label>
              <select class="w-full p-2 border border-[#3f4147] bg-[#313338] text-[#f2f3f5] rounded-lg">
                <option>Voiceover</option>
                <option>Video Acting</option>
                <option>Translation</option>
                <option>Other</option>
              </select>
            </div>
          </div>
        </div>

        <div>
          <h4 class="font-medium mb-3 text-[#dbdee1]">Deliverable Slots & Checks</h4>
          <div class="space-y-3">
            <div class="p-3 bg-[#313338] rounded-lg border border-[#3f4147]">
              <div class="flex items-center justify-between mb-2">
                <span class="font-medium text-[#f2f3f5] text-sm">Slot 1: File Upload</span>
                <button class="text-red-500 hover:text-red-700">
                  <i class="fas fa-trash"></i>
                </button>
              </div>
              <div class="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <label class="block text-xs text-[#72767d] mb-0.5">File Type</label>
                  <select class="w-full p-1 border border-[#3f4147] bg-[#1e1f22] text-[#f2f3f5] rounded text-sm">
                    <option>Audio (MP3)</option>
                    <option>Video (MP4)</option>
                    <option>Image (PNG/JPG)</option>
                    <option>Text (TSV/SRT/MD)</option>
                  </select>
                </div>
                <div>
                  <label class="block text-xs text-[#72767d] mb-0.5">Max Size</label>
                  <input type="text" class="w-full p-1 border border-[#3f4147] bg-[#1e1f22] text-[#f2f3f5] rounded text-sm" value="50 MB" />
                </div>
              </div>
              <div class="mt-2">
                <label class="block text-xs text-[#72767d] mb-1">Automated Checks</label>
                <div class="flex flex-wrap gap-1.5">
                  <span class="px-1.5 py-0.5 bg-[#1e1f22] text-[#949ba4] text-[10px] rounded border border-[#3f4147]">Sample rate ≥ 44.1kHz</span>
                  <span class="px-1.5 py-0.5 bg-[#1e1f22] text-[#949ba4] text-[10px] rounded border border-[#3f4147]">Duration 25-35s</span>
                  <button class="px-1.5 py-0.5 bg-[#35373c] text-[#72767d] text-[10px] rounded hover:bg-[#3f4147]">+ Add</button>
                </div>
              </div>
            </div>

            <button class="w-full py-2 border-2 border-dashed border-[#3f4147] rounded-lg text-[#949ba4] hover:border-[#5865f2]">
              <i class="fas fa-plus mr-2"></i>Add Deliverable Slot
            </button>
          </div>

          <h4 class="font-medium mt-5 mb-3 text-[#dbdee1]">Payout & Localization</h4>
          <div class="space-y-2">
            <label class="flex items-center gap-2 text-sm text-amber-300 cursor-pointer">
              <input type="checkbox" class="rounded" checked />
              <span>Enable tiered payout (OK + Really Good bonus)</span>
            </label>
            <div class="p-2 bg-sky-500/10 rounded border border-sky-500/20">
              <p class="text-xs text-sky-300"><i class="fas fa-globe mr-1"></i>Task descriptions support dual languages (EN + CN). Both bounty currencies (USD + RMB) required.</p>
            </div>
          </div>
        </div>
      </div>

      <div class="mt-6 flex space-x-3">
        <button class="px-6 py-2 bg-[#5865f2] text-white rounded-lg hover:bg-[#4752c4] transition">
          Save Template
        </button>
        <button class="px-6 py-2 bg-[#35373c] text-[#949ba4] rounded-lg hover:bg-[#3f4147] transition">
          Preview
        </button>
      </div>
    </div>
  </SectionCard>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import SectionCard from '../components/ui/SectionCard.vue';

const selectedTemplate = ref<string | null>(null);
const templateBuilder = ref<HTMLElement | null>(null);

function selectTemplate(template: string) {
  selectedTemplate.value = template;
  templateBuilder.value?.scrollIntoView({ behavior: 'smooth' });
}
</script>