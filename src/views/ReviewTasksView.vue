<template>
  <SectionCard>
    <template #title>Review-Type Tasks</template>
    <template #subtitle>Mod/SuperMod review interface. Submissions show automated check results, multiple deliverable slots, and support tiered ratings (OK / Really Good / Not Good).</template>

    <div class="grid md:grid-cols-2 gap-8">
      <!-- Review Queue -->
      <div>
        <h3 class="text-xl font-semibold mb-4 text-orange-400">Review Queue</h3>
        <div class="bg-[#1e1f22] rounded-lg p-6">
          <div class="flex items-center justify-between mb-4">
            <span class="font-semibold text-[#f2f3f5]">Pending Reviews</span>
            <span class="px-2 py-1 bg-orange-500/20 text-orange-300 text-xs font-semibold rounded">5 items</span>
          </div>
          <div class="space-y-3">
            <div v-for="item in reviewQueue" :key="item.id" class="bg-[#313338] rounded-lg p-4 border border-[#3f4147]">
              <div class="flex items-center justify-between mb-2">
                <div>
                  <span class="font-medium text-sm text-[#f2f3f5]">{{ item.task }}</span>
                  <span class="text-xs text-[#72767d] ml-2">by {{ item.creator }}</span>
                </div>
                <span class="text-xs text-[#72767d]">{{ item.submitted }}</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-xs px-2 py-0.5 rounded" :class="item.typeClass">{{ item.type }}</span>
                <div class="flex space-x-2">
                  <button class="px-3 py-1 bg-[#5865f2] text-white rounded text-xs hover:bg-[#4752c4]">
                    Review
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Review Interface -->
      <div>
        <h3 class="text-xl font-semibold mb-4 text-blue-400">Review Interface</h3>
        <div class="bg-[#1e1f22] rounded-lg p-6">
          <div class="bg-[#313338] rounded-lg shadow-md p-4 border border-[#3f4147]">
            <div class="mb-4">
              <div class="flex items-center justify-between mb-2">
                <h4 class="font-semibold text-[#f2f3f5]">Voice Recording #42</h4>
                <span class="px-2 py-1 bg-blue-500/20 text-blue-300 text-xs font-semibold rounded">VOICEOVER</span>
              </div>
              <p class="text-sm text-[#72767d]">Submitted by User_A • 2 hours ago</p>
            </div>

            <!-- Bounty Info -->
            <div class="mb-3 flex items-center gap-3">
              <span class="text-green-400 font-bold text-sm">$25.00</span>
              <span class="text-xs text-[#72767d]">¥178.00</span>
              <span class="px-2 py-0.5 bg-amber-500/20 text-amber-300 text-xs font-semibold rounded">TIERED — Bonus: $35.00</span>
            </div>

            <!-- Submission Preview (multi-slot capable) -->
            <div class="mb-4 space-y-2">
              <div class="text-xs font-semibold text-[#72767d]">DELIVERABLE SLOTS</div>
              <div class="p-3 bg-[#1e1f22] rounded-lg">
                <div class="flex items-center space-x-3">
                  <i class="fas fa-file-audio text-blue-400 text-xl"></i>
                  <div>
                    <div class="text-sm font-medium text-[#f2f3f5]">Slot 1: Audio — recording_v2.mp3</div>
                    <div class="text-xs text-[#72767d]">2.1 MB • 00:32</div>
                  </div>
                  <button class="ml-auto px-3 py-1 bg-blue-500/20 text-blue-300 rounded text-xs">
                    <i class="fas fa-play mr-1"></i>Play
                  </button>
                </div>
              </div>
            </div>

            <!-- Automated Check Results -->
            <div class="mb-4 p-3 bg-[#1e1f22] rounded-lg border border-[#3f4147]">
              <div class="text-xs font-semibold text-[#72767d] mb-2">AUTOMATED CHECKS (pre-verified)</div>
              <div class="flex flex-wrap gap-2">
                <span class="px-2 py-0.5 bg-green-500/15 text-green-300 rounded text-xs"><i class="fas fa-check mr-1"></i>Format: MP3</span>
                <span class="px-2 py-0.5 bg-green-500/15 text-green-300 rounded text-xs"><i class="fas fa-check mr-1"></i>Sample rate: 44.1kHz</span>
                <span class="px-2 py-0.5 bg-green-500/15 text-green-300 rounded text-xs"><i class="fas fa-check mr-1"></i>Duration: 32s</span>
                <span class="px-2 py-0.5 bg-green-500/15 text-green-300 rounded text-xs"><i class="fas fa-check mr-1"></i>File size: 2.1MB</span>
              </div>
            </div>

            <!-- Review Criteria -->
            <div class="mb-4 space-y-2">
              <h5 class="text-sm font-semibold text-[#f2f3f5]">Review Checklist:</h5>
              <p class="text-xs text-[#949ba4] mb-1">All items start checked. Uncheck any item that fails — unchecked items become rejection reasons.</p>
              <label v-for="item in reviewChecklist" :key="item.label" class="flex items-center space-x-2 text-sm cursor-pointer">
                <input type="checkbox" class="rounded" v-model="item.checked" />
                <span :class="item.checked ? 'text-[#dbdee1]' : 'text-red-400 line-through'">{{ item.label }}</span>
              </label>
              <div v-if="hasFailedItems" class="mt-2 p-2 bg-red-500/10 border border-red-500/20 rounded-lg">
                <div class="text-xs font-semibold text-red-400 mb-1">FAILED ITEMS (will cause rejection):</div>
                <ul class="text-xs text-red-300 space-y-0.5">
                  <li v-for="item in failedItems" :key="item.label">• {{ item.label }}</li>
                </ul>
              </div>
            </div>

            <!-- Feedback -->
            <div class="mb-4">
              <label class="block text-sm font-medium mb-1 text-[#dbdee1]">Feedback</label>
              <textarea class="w-full p-2 border border-[#3f4147] bg-[#1e1f22] text-[#f2f3f5] rounded-lg text-sm" rows="2" placeholder="Provide feedback to the creator..."></textarea>
            </div>

            <!-- Actions -->
            <div class="flex space-x-2">
              <button class="flex-1 py-2 bg-green-600 text-white rounded-lg text-sm hover:bg-green-700">
                <i class="fas fa-check mr-1"></i>Approve
              </button>
              <button class="flex-1 py-2 bg-red-600 text-white rounded-lg text-sm hover:bg-red-700">
                <i class="fas fa-times mr-1"></i>Reject
              </button>
              <button class="px-4 py-2 bg-orange-500/20 text-orange-300 rounded-lg text-sm hover:bg-orange-500/30 border border-orange-500/30">
                <i class="fas fa-lock mr-1"></i>Lock (48h Revision)
              </button>
            </div>
            <p class="text-[10px] text-[#72767d] mt-2">
              <strong>Lock:</strong> Gives the creator exclusive 48h to revise. Revision attempts are free (not deducted). Task goes to LOCKED state.
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Rating Templates for Tasks -->
    <div class="mt-8">
      <h3 class="text-xl font-semibold mb-4 text-pink-400">Rating Templates</h3>
      <p class="text-sm text-[#949ba4] mb-4">Tasks use a curation-style rating: OK (standard payout), Really Good (bonus tier payout), or Not Good (rejected). Reviewers provide feedback and can suggest alternatives for text tasks.</p>

      <div class="grid md:grid-cols-2 gap-6">
        <!-- Rating for Upload tasks (file-based) -->
        <div class="bg-[#1e1f22] rounded-lg p-6">
          <div class="flex items-center gap-2 mb-3">
            <i class="fas fa-file-upload text-blue-400"></i>
            <h4 class="font-semibold text-[#f2f3f5]">Upload Task Rating</h4>
          </div>
          <p class="text-xs text-[#949ba4] mb-4">For file uploads (audio, video, images). The reviewer sees the file and rates it.</p>

          <div class="bg-[#313338] rounded-lg p-4 border border-[#3f4147]">
            <!-- Submission preview -->
            <div class="mb-3 p-3 bg-[#1e1f22] rounded-lg flex items-center gap-3">
              <i class="fas fa-file-audio text-blue-400 text-lg"></i>
              <div>
                <div class="text-sm font-medium text-[#f2f3f5]">recording_v2.mp3</div>
                <div class="text-xs text-[#72767d]">2.1 MB • 00:32</div>
              </div>
              <button class="ml-auto px-3 py-1 bg-blue-500/20 text-blue-300 rounded text-xs">
                <i class="fas fa-play mr-1"></i>Play
              </button>
            </div>

            <!-- Rating buttons -->
            <div class="mb-3">
              <div class="text-xs font-semibold text-[#72767d] mb-2">RATE THIS SUBMISSION</div>
              <div class="flex flex-wrap gap-2">
                <button
                  v-for="r in uploadRatingOptions" :key="r.value"
                  class="px-4 py-1.5 rounded text-sm font-medium transition"
                  :class="uploadRating === r.value ? r.activeClass : r.defaultClass"
                  @click="uploadRating = r.value"
                >{{ r.label }}</button>
              </div>
            </div>

            <!-- Reason (shown when Not Good) -->
            <div v-if="uploadRating === 'not_good'" class="mb-3">
              <label class="block text-sm font-medium mb-1 text-[#dbdee1]">Why is it not good?</label>
              <textarea class="w-full p-2 border border-[#3f4147] bg-[#1e1f22] text-[#f2f3f5] rounded-lg text-sm" rows="2" placeholder="Describe the issue..."></textarea>
            </div>

            <button class="w-full py-2 bg-[#5865f2] text-white rounded-lg text-sm hover:bg-[#4752c4] transition">
              Submit Rating
            </button>
          </div>
        </div>

        <!-- Rating for Text-input tasks (translation, categorization) -->
        <div class="bg-[#1e1f22] rounded-lg p-6">
          <div class="flex items-center gap-2 mb-3">
            <i class="fas fa-keyboard text-green-400"></i>
            <h4 class="font-semibold text-[#f2f3f5]">Text Task Rating</h4>
          </div>
          <p class="text-xs text-[#949ba4] mb-4">For text-based tasks (translation, categorization). The reviewer sees the text and can suggest an alternative.</p>

          <div class="bg-[#313338] rounded-lg p-4 border border-[#3f4147]">
            <!-- Source + submission preview -->
            <div class="mb-3 p-3 bg-[#1e1f22] rounded-lg space-y-2">
              <div>
                <div class="text-xs font-semibold text-[#72767d] mb-1">SOURCE</div>
                <div class="text-sm text-[#dbdee1]">Hello, how are you?</div>
              </div>
              <div class="border-t border-[#3f4147] pt-2">
                <div class="text-xs font-semibold text-[#72767d] mb-1">SUBMISSION</div>
                <div class="text-sm text-[#f2f3f5]">&#x4F60;&#x597D;&#xFF0C;&#x4F60;&#x600E;&#x4E48;&#x6837;&#xFF1F;</div>
              </div>
            </div>

            <!-- Rating buttons -->
            <div class="mb-3">
              <div class="text-xs font-semibold text-[#72767d] mb-2">RATE THIS SUBMISSION</div>
              <div class="flex flex-wrap gap-2">
                <button
                  v-for="r in textRatingOptions" :key="r.value"
                  class="px-4 py-1.5 rounded text-sm font-medium transition"
                  :class="textRating === r.value ? r.activeClass : r.defaultClass"
                  @click="textRating = r.value"
                >{{ r.label }}</button>
              </div>
            </div>

            <!-- Reason + Alternative (shown when Not Good) -->
            <div v-if="textRating === 'not_good'" class="space-y-3 mb-3">
              <div>
                <label class="block text-sm font-medium mb-1 text-[#dbdee1]">Why is it not good?</label>
                <textarea class="w-full p-2 border border-[#3f4147] bg-[#1e1f22] text-[#f2f3f5] rounded-lg text-sm" rows="2" placeholder="Describe the issue..."></textarea>
              </div>
              <div>
                <label class="block text-sm font-medium mb-1 text-[#dbdee1]">Suggest an alternative</label>
                <input type="text" class="w-full p-2 border border-[#3f4147] bg-[#1e1f22] text-[#f2f3f5] rounded-lg text-sm" placeholder="e.g. a better translation or category" />
              </div>
            </div>

            <button class="w-full py-2 bg-[#5865f2] text-white rounded-lg text-sm hover:bg-[#4752c4] transition">
              Submit Rating
            </button>
          </div>
        </div>
      </div>
    </div>
  </SectionCard>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import SectionCard from '../components/ui/SectionCard.vue';

const reviewChecklist = ref([
  { label: 'Audio quality meets requirements', checked: true },
  { label: 'Correct duration (25-35s)', checked: true },
  { label: 'Script followed accurately', checked: true },
  { label: 'No background noise', checked: true },
]);

const failedItems = computed(() => reviewChecklist.value.filter(i => !i.checked));
const hasFailedItems = computed(() => failedItems.value.length > 0);

const uploadRating = ref<string | null>(null);
const textRating = ref<string | null>(null);

const uploadRatingOptions = [
  { value: 'ok', label: 'OK (Standard Tier)', activeClass: 'bg-green-500 text-white', defaultClass: 'bg-green-500/20 text-green-300 hover:bg-green-500/30' },
  { value: 'really_good', label: 'Really Good (Bonus Tier)', activeClass: 'bg-amber-500 text-white', defaultClass: 'bg-amber-500/20 text-amber-300 hover:bg-amber-500/30' },
  { value: 'not_good', label: 'Not Good', activeClass: 'bg-red-500 text-white', defaultClass: 'bg-red-500/20 text-red-300 hover:bg-red-500/30' },
];

const textRatingOptions = [
  { value: 'ok', label: 'OK (Standard Tier)', activeClass: 'bg-green-500 text-white', defaultClass: 'bg-green-500/20 text-green-300 hover:bg-green-500/30' },
  { value: 'really_good', label: 'Really Good (Bonus Tier)', activeClass: 'bg-amber-500 text-white', defaultClass: 'bg-amber-500/20 text-amber-300 hover:bg-amber-500/30' },
  { value: 'not_good', label: 'Not Good', activeClass: 'bg-red-500 text-white', defaultClass: 'bg-red-500/20 text-red-300 hover:bg-red-500/30' },
];

const reviewQueue = ref([
  { id: 1, task: 'Voice Recording #42', creator: 'User_A', submitted: '2h ago', type: 'Voiceover', typeClass: 'bg-blue-500/20 text-blue-300' },
  { id: 2, task: 'Video Acting #15', creator: 'User_B', submitted: '3h ago', type: 'Video', typeClass: 'bg-purple-500/20 text-purple-300' },
  { id: 3, task: 'Translation #28', creator: 'User_C', submitted: '5h ago', type: 'Translation', typeClass: 'bg-orange-500/20 text-orange-300' },
  { id: 4, task: 'Voice Recording #43', creator: 'User_D', submitted: '6h ago', type: 'Voiceover', typeClass: 'bg-blue-500/20 text-blue-300' },
  { id: 5, task: 'Video Acting #16', creator: 'User_E', submitted: '8h ago', type: 'Video', typeClass: 'bg-purple-500/20 text-purple-300' },
]);
</script>
