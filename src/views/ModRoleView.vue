<template>
  <SectionCard>
    <template #title>Moderator Role & Capabilities</template>

    <div class="grid md:grid-cols-2 gap-8">
      <div>
        <h3 class="text-xl font-semibold mb-4 text-purple-400">Moderator Privileges</h3>
        <div class="space-y-3">
          <div class="p-4 bg-purple-500/10 rounded-lg">
            <h4 class="font-semibold text-purple-400 mb-2">Channel Moderation</h4>
            <ul class="text-sm text-purple-300 space-y-1">
              <li>• Moderate assigned channels</li>
              <li>• Ban users from channel</li>
              <li>• Suspend users from channel</li>
            </ul>
          </div>

          <div class="p-4 bg-blue-500/10 rounded-lg">
            <h4 class="font-semibold text-blue-400 mb-2">Test Evaluation</h4>
            <ul class="text-sm text-blue-300 space-y-1">
              <li>• Evaluate tests</li>
            </ul>
          </div>

          <div class="p-4 bg-green-500/10 rounded-lg">
            <h4 class="font-semibold text-green-400 mb-2">Task Management (Own Channel)</h4>
            <ul class="text-sm text-green-300 space-y-1">
              <li>• Create tasks for their own channel</li>
              <li>• Review tasks for their own channel</li>
            </ul>
          </div>
        </div>
      </div>

      <div>
        <h3 class="text-xl font-semibold mb-4 text-orange-400">Review Queue Interface</h3>
        <div class="bg-[#1e1f22] rounded-lg p-6">
          <div class="mb-4">
            <div class="flex items-center justify-between mb-2">
              <span class="font-semibold text-[#f2f3f5]">Pending Reviews</span>
              <span class="px-2 py-1 bg-orange-500/20 text-orange-300 text-xs font-semibold rounded">8</span>
            </div>
          </div>

          <div class="space-y-3">
            <div v-for="review in reviews" :key="review.id" class="bg-[#313338] p-4 rounded-lg border border-[#3f4147]">
              <div class="flex items-center justify-between mb-2">
                <span class="font-medium text-[#f2f3f5]">{{ review.task }} - {{ review.user }}</span>
                <span class="text-sm text-[#72767d]">{{ review.time }}</span>
              </div>
              <div class="flex space-x-2">
                <button class="flex-1 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700">
                  Approve
                </button>
                <button class="flex-1 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700">
                  Reject
                </button>
                <button class="px-3 py-1 bg-[#35373c] text-[#949ba4] rounded text-sm hover:bg-[#3f4147]">
                  Details
                </button>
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

interface Review {
  id: number;
  task: string;
  user: string;
  time: string;
}

const reviews = ref<Review[]>([
  { id: 1, task: 'Voice Recording', user: 'User_A', time: '2 hours ago' },
  { id: 2, task: 'Video Acting', user: 'User_B', time: '3 hours ago' }
]);
</script>