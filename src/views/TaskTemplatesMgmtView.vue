<template>
  <SectionCard>
    <template #title>Task Templates Management</template>
    <template #subtitle>Define reusable task templates with multiple deliverable slots, per-slot automated checks, review checklists, and tiered payout support.</template>

    <div class="grid md:grid-cols-2 gap-8">
      <!-- Creating/Editing Templates -->
      <div>
        <h3 class="text-xl font-semibold mb-4 text-blue-400">Creating / Editing Templates</h3>
        <div class="bg-[#1e1f22] rounded-lg p-6">
          <div class="bg-[#313338] rounded-lg shadow-md p-4 border border-[#3f4147]">
            <h4 class="font-semibold mb-3 text-[#f2f3f5]">Template Builder</h4>
            <div class="space-y-3">
              <div>
                <label class="block text-sm font-medium mb-1 text-[#dbdee1]">Template Name</label>
                <input type="text" class="w-full p-2 border border-[#3f4147] bg-[#1e1f22] text-[#f2f3f5] rounded-lg text-sm" placeholder="e.g. Voice Recording Standard" />
              </div>
              <div>
                <label class="block text-sm font-medium mb-1 text-[#dbdee1]">Task Type</label>
                <select class="w-full p-2 border border-[#3f4147] bg-[#1e1f22] text-[#f2f3f5] rounded-lg text-sm">
                  <option>Upload-type</option>
                  <option>Text-type</option>
                  <option>Review-type</option>
                </select>
              </div>

              <!-- Tiered Payout Toggle -->
              <div class="p-3 bg-amber-500/10 rounded-lg border border-amber-500/20">
                <label class="flex items-center gap-2 text-sm font-medium text-amber-300 cursor-pointer">
                  <input type="checkbox" class="rounded" checked />
                  <span>Enable Tiered Payout</span>
                </label>
                <p class="text-xs text-amber-300/70 mt-1 ml-6">"Really Good" submissions get a bonus tier bounty.</p>
              </div>

              <!-- Deliverable Slots -->
              <div>
                <label class="block text-sm font-medium mb-1 text-[#dbdee1]">Deliverable Slots</label>
                <p class="text-xs text-[#72767d] mb-2">Each slot defines one required file or text input from the creator, with its own automated checks.</p>
                <div class="space-y-3">
                  <!-- Slot 1 -->
                  <div class="p-3 bg-[#1e1f22] rounded-lg border border-[#3f4147]">
                    <div class="flex items-center justify-between mb-2">
                      <span class="text-xs font-semibold text-[#f2f3f5]">Slot 1: Audio File</span>
                      <button class="text-red-400 hover:text-red-600 text-xs"><i class="fas fa-trash"></i></button>
                    </div>
                    <div class="grid grid-cols-2 gap-2 mb-2">
                      <div>
                        <span class="text-[10px] text-[#72767d]">Accepted formats</span>
                        <div class="flex gap-1 mt-0.5">
                          <span class="px-1.5 py-0.5 bg-blue-500/20 text-blue-300 text-[10px] rounded">MP3</span>
                        </div>
                      </div>
                      <div>
                        <span class="text-[10px] text-[#72767d]">Max size</span>
                        <div class="text-xs text-[#dbdee1] mt-0.5">50 MB</div>
                      </div>
                    </div>
                    <div>
                      <span class="text-[10px] font-semibold text-[#72767d]">AUTOMATED CHECKS</span>
                      <div class="flex flex-wrap gap-1.5 mt-1">
                        <span class="px-1.5 py-0.5 bg-[#313338] text-[#949ba4] text-[10px] rounded border border-[#3f4147]">Sample rate ≥ 44.1kHz</span>
                        <span class="px-1.5 py-0.5 bg-[#313338] text-[#949ba4] text-[10px] rounded border border-[#3f4147]">Duration 25-35s</span>
                        <span class="px-1.5 py-0.5 bg-[#313338] text-[#949ba4] text-[10px] rounded border border-[#3f4147]">File size ≤ 50MB</span>
                        <button class="px-1.5 py-0.5 bg-[#35373c] text-[#72767d] text-[10px] rounded hover:bg-[#3f4147]">+ Check</button>
                      </div>
                    </div>
                  </div>
                  <button class="w-full py-2 bg-[#35373c] text-[#949ba4] rounded-lg text-xs hover:bg-[#3f4147] border border-dashed border-[#3f4147]">
                    <i class="fas fa-plus mr-1"></i>Add Deliverable Slot
                  </button>
                </div>
              </div>

              <!-- Self-Checklist (non-interactive, guidance for creators) -->
              <div>
                <label class="block text-sm font-medium mb-1 text-[#dbdee1]">Self-Checklist (creator guidance)</label>
                <p class="text-xs text-[#72767d] mb-2">Non-interactive guidance shown to creators before they submit. They don't need to click anything.</p>
                <div class="space-y-2">
                  <div class="flex items-center space-x-2">
                    <input type="text" class="flex-1 p-2 border border-[#3f4147] bg-[#1e1f22] text-[#f2f3f5] rounded-lg text-sm" value="Audio quality meets requirements" />
                    <button class="text-red-400 hover:text-red-600"><i class="fas fa-trash text-sm"></i></button>
                  </div>
                  <div class="flex items-center space-x-2">
                    <input type="text" class="flex-1 p-2 border border-[#3f4147] bg-[#1e1f22] text-[#f2f3f5] rounded-lg text-sm" value="No background noise" />
                    <button class="text-red-400 hover:text-red-600"><i class="fas fa-trash text-sm"></i></button>
                  </div>
                  <button class="text-blue-400 text-sm hover:text-blue-300">
                    <i class="fas fa-plus mr-1"></i>Add checklist item
                  </button>
                </div>
              </div>

              <!-- Review Checklist (for mods) -->
              <div>
                <label class="block text-sm font-medium mb-1 text-[#dbdee1]">Review Checklist (for mods)</label>
                <p class="text-xs text-[#72767d] mb-2">Mod-facing checklist used during QA review. Unchecked items become rejection reasons.</p>
                <div class="space-y-2">
                  <div class="flex items-center space-x-2">
                    <input type="text" class="flex-1 p-2 border border-[#3f4147] bg-[#1e1f22] text-[#f2f3f5] rounded-lg text-sm" value="Audio quality meets requirements" />
                    <button class="text-red-400 hover:text-red-600"><i class="fas fa-trash text-sm"></i></button>
                  </div>
                  <div class="flex items-center space-x-2">
                    <input type="text" class="flex-1 p-2 border border-[#3f4147] bg-[#1e1f22] text-[#f2f3f5] rounded-lg text-sm" value="Correct duration (25-35s)" />
                    <button class="text-red-400 hover:text-red-600"><i class="fas fa-trash text-sm"></i></button>
                  </div>
                  <button class="text-blue-400 text-sm hover:text-blue-300">
                    <i class="fas fa-plus mr-1"></i>Add checklist item
                  </button>
                </div>
              </div>

              <!-- Default Description (dual language) -->
              <div>
                <label class="block text-sm font-medium mb-1 text-[#dbdee1]">Default Description — English (Markdown)</label>
                <textarea class="w-full p-2 border border-[#3f4147] bg-[#1e1f22] text-[#f2f3f5] rounded-lg text-sm" rows="2" placeholder="Default task instructions in English..."></textarea>
              </div>
              <div>
                <label class="block text-sm font-medium mb-1 text-[#dbdee1]">Default Description — 中文 (Markdown)</label>
                <textarea class="w-full p-2 border border-[#3f4147] bg-[#1e1f22] text-[#f2f3f5] rounded-lg text-sm" rows="2" placeholder="默认中文任务说明..."></textarea>
              </div>

              <div class="flex space-x-2">
                <button class="flex-1 py-2 bg-[#5865f2] text-white rounded-lg text-sm hover:bg-[#4752c4]">
                  Save Template
                </button>
                <button class="flex-1 py-2 bg-[#35373c] text-[#949ba4] rounded-lg text-sm hover:bg-[#3f4147]">
                  Preview
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Existing Templates List -->
      <div>
        <h3 class="text-xl font-semibold mb-4 text-purple-400">Existing Templates</h3>
        <div class="bg-[#1e1f22] rounded-lg p-6">
          <div class="space-y-3">
            <div v-for="tpl in templates" :key="tpl.id" class="bg-[#313338] rounded-lg p-4 border border-[#3f4147] hover:shadow-md transition">
              <div class="flex items-center justify-between mb-2">
                <span class="font-medium text-[#f2f3f5]">{{ tpl.name }}</span>
                <span class="px-2 py-0.5 rounded text-xs" :class="tpl.typeClass">{{ tpl.type }}</span>
              </div>
              <p class="text-sm text-[#949ba4] mb-3">{{ tpl.description }}</p>
              <div class="flex items-center justify-between">
                <span class="text-xs text-[#72767d]">Used {{ tpl.usageCount }} times</span>
                <div class="flex space-x-2">
                  <button class="px-3 py-1 bg-blue-500/20 text-blue-300 rounded text-xs hover:bg-blue-500/30">
                    <i class="fas fa-edit mr-1"></i>Edit
                  </button>
                  <button class="px-3 py-1 bg-[#35373c] text-[#949ba4] rounded text-xs hover:bg-[#3f4147]">
                    <i class="fas fa-copy mr-1"></i>Clone
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </SectionCard>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import SectionCard from '../components/ui/SectionCard.vue';

const templates = ref([
  { id: 1, name: 'Voice Recording Standard', type: 'Upload', description: '1 audio slot (MP3), auto-checks: sample rate, duration, file size. Tiered payout enabled.', usageCount: 45, typeClass: 'bg-blue-500/20 text-blue-300' },
  { id: 2, name: 'Video Acting Basic', type: 'Upload', description: '2 slots: raw video + edited final (MP4). Auto-checks: resolution, duration, aspect ratio.', usageCount: 23, typeClass: 'bg-purple-500/20 text-purple-300' },
  { id: 3, name: 'Translation Review', type: 'Text', description: '1 text slot. Auto-checks: encoding (UTF-8), placeholder integrity. Tiered payout enabled.', usageCount: 31, typeClass: 'bg-orange-500/20 text-orange-300' },
  { id: 4, name: 'Illustration Batch', type: 'Upload', description: 'N image slots (PNG). Auto-checks: resolution, aspect ratio, file size per slot.', usageCount: 12, typeClass: 'bg-pink-500/20 text-pink-300' },
  { id: 5, name: 'Video Edit Pro', type: 'Upload', description: '2 slots: final video (MP4) + thumbnail (PNG/JPG). Auto-checks: codec, resolution, aspect ratios.', usageCount: 8, typeClass: 'bg-purple-500/20 text-purple-300' },
]);
</script>
