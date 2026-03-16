<template>
  <SectionCard>
    <template #title>Appeal Management</template>

    <div class="grid md:grid-cols-2 gap-8">
      <!-- Appeal Queue -->
      <div>
        <h3 class="text-xl font-semibold mb-4 text-red-400">Appeal Queue</h3>
        <div class="bg-[#1e1f22] rounded-lg p-6">
          <div class="flex items-center justify-between mb-4">
            <span class="font-semibold text-[#f2f3f5]">Open Appeals</span>
            <span class="px-2 py-1 bg-red-500/20 text-red-300 text-xs font-semibold rounded">{{ appeals.length }} pending</span>
          </div>
          <div class="space-y-3">
            <div v-for="appeal in appeals" :key="appeal.id" class="bg-[#313338] rounded-lg p-4 border border-[#3f4147]">
              <div class="flex items-center justify-between mb-2">
                <span class="font-medium text-sm text-[#f2f3f5]">{{ appeal.task }}</span>
                <span class="px-2 py-0.5 rounded text-xs" :class="appeal.priorityClass">{{ appeal.priority }}</span>
              </div>
              <p class="text-xs text-[#72767d] mb-2">Filed by {{ appeal.user }} • {{ appeal.filed }}</p>
              <p class="text-sm text-[#949ba4] mb-3">{{ appeal.reason }}</p>
              <div class="flex space-x-2">
                <button class="px-3 py-1 bg-[#5865f2] text-white rounded text-xs hover:bg-[#4752c4]">
                  Review
                </button>
                <button class="px-3 py-1 bg-[#35373c] text-[#949ba4] rounded text-xs hover:bg-[#3f4147]">
                  Details
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Appeal Review Interface -->
      <div>
        <h3 class="text-xl font-semibold mb-4 text-indigo-400">Appeal Review</h3>
        <div class="bg-[#1e1f22] rounded-lg p-6">
          <div class="bg-[#313338] rounded-lg shadow-md p-4 border border-[#3f4147]">
            <div class="flex items-center justify-between mb-3">
              <h4 class="font-semibold text-[#f2f3f5]">Appeal #127</h4>
              <span class="px-2 py-0.5 bg-red-500/20 text-red-300 text-xs rounded">High Priority</span>
            </div>

            <div class="space-y-3 mb-4">
              <div class="p-3 bg-[#1e1f22] rounded-lg">
                <div class="text-xs font-semibold text-[#72767d] mb-1">ORIGINAL TASK</div>
                <span class="text-sm text-[#dbdee1]">Voice Recording #38 — Rejected by Mod_Alice</span>
              </div>
              <div class="p-3 bg-red-500/10 rounded-lg">
                <div class="text-xs font-semibold text-red-400 mb-1">REJECTION REASON</div>
                <span class="text-sm text-red-300">Background noise detected in recording</span>
              </div>
              <div class="p-3 bg-blue-500/10 rounded-lg">
                <div class="text-xs font-semibold text-blue-400 mb-1">CREATOR'S APPEAL</div>
                <span class="text-sm text-blue-300">I believe the noise level is within acceptable range. The recording was done in a treated room and passed my local quality check.</span>
              </div>
            </div>

            <div class="mb-4 p-3 bg-[#1e1f22] rounded-lg">
              <div class="text-xs font-semibold text-[#72767d] mb-1">SUBMISSION</div>
              <div class="flex items-center space-x-2">
                <i class="fas fa-file-audio text-blue-400"></i>
                <span class="text-sm text-[#dbdee1]">recording_v2.mp3</span>
                <button class="ml-auto px-2 py-1 bg-blue-500/20 text-blue-300 rounded text-xs">
                  <i class="fas fa-play mr-1"></i>Play
                </button>
              </div>
            </div>

            <div class="mb-4">
              <label class="block text-sm font-medium mb-1 text-[#dbdee1]">Arbitration Notes</label>
              <textarea class="w-full p-2 border border-[#3f4147] bg-[#1e1f22] text-[#f2f3f5] rounded-lg text-sm" rows="2" placeholder="Your decision reasoning..."></textarea>
            </div>

            <div class="flex space-x-2">
              <button class="flex-1 py-2 bg-green-600 text-white rounded-lg text-sm hover:bg-green-700">
                <i class="fas fa-check mr-1"></i>Uphold Appeal
              </button>
              <button class="flex-1 py-2 bg-red-600 text-white rounded-lg text-sm hover:bg-red-700">
                <i class="fas fa-times mr-1"></i>Deny Appeal
              </button>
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

const appeals = ref([
  { id: 1, task: 'Voice Recording #38', user: 'User_A', filed: '1 day ago', reason: 'Believes rejection was unfair — noise level within range', priority: 'High', priorityClass: 'bg-red-500/20 text-red-300' },
  { id: 2, task: 'Video Acting #12', user: 'User_C', filed: '2 days ago', reason: 'Script was followed but reviewer marked as incorrect', priority: 'Medium', priorityClass: 'bg-yellow-500/20 text-yellow-300' },
  { id: 3, task: 'Translation #25', user: 'User_D', filed: '3 days ago', reason: 'Translation was accurate but rejected for style preference', priority: 'Low', priorityClass: 'bg-[#35373c] text-[#949ba4]' },
]);
</script>
