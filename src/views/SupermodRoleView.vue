<template>
  <SectionCard>
    <template #title>Super Moderator Role & Capabilities</template>

    <div class="grid md:grid-cols-2 gap-8">
      <div>
        <h3 class="text-xl font-semibold mb-4 text-indigo-400">Supermod Privileges</h3>
        <div class="space-y-3">
          <div class="p-4 bg-indigo-500/10 rounded-lg">
            <h4 class="font-semibold text-indigo-400 mb-2">User Moderation</h4>
            <ul class="text-sm text-indigo-300 space-y-1">
              <li>• Moderate users (ban)</li>
            </ul>
          </div>

          <div class="p-4 bg-blue-500/10 rounded-lg">
            <h4 class="font-semibold text-blue-400 mb-2">Task Management (Any Channel)</h4>
            <ul class="text-sm text-blue-300 space-y-1">
              <li>• Create tasks for any channel</li>
              <li>• Review tasks for any channel</li>
              <li>• Approve tasks</li>
            </ul>
          </div>

          <div class="p-4 bg-green-500/10 rounded-lg">
            <h4 class="font-semibold text-green-400 mb-2">Financial & Bounties</h4>
            <ul class="text-sm text-green-300 space-y-1">
              <li>• Issue manual bounties</li>
            </ul>
          </div>

          <div class="p-4 bg-orange-500/10 rounded-lg">
            <h4 class="font-semibold text-orange-400 mb-2">Training & Appeals</h4>
            <ul class="text-sm text-orange-300 space-y-1">
              <li>• Configure training and tests</li>
              <li>• Arbitrate appeals</li>
            </ul>
          </div>
        </div>
      </div>

      <div>
        <h3 class="text-xl font-semibold mb-4 text-orange-400">Supermod Dashboard</h3>
        <div class="bg-[#1e1f22] rounded-lg p-6">
          <div class="grid grid-cols-2 gap-4 mb-6">
            <div class="bg-[#313338] p-4 rounded-lg text-center border border-[#3f4147]">
              <div class="text-2xl font-bold text-indigo-400">24</div>
              <div class="text-sm text-[#949ba4]">Pending Tasks</div>
            </div>
            <div class="bg-[#313338] p-4 rounded-lg text-center border border-[#3f4147]">
              <div class="text-2xl font-bold text-green-400">7</div>
              <div class="text-sm text-[#949ba4]">Open Appeals</div>
            </div>
            <div class="bg-[#313338] p-4 rounded-lg text-center border border-[#3f4147]">
              <div class="text-2xl font-bold text-orange-400">3</div>
              <div class="text-sm text-[#949ba4]">Bounties Pending</div>
            </div>
            <div class="bg-[#313338] p-4 rounded-lg text-center border border-[#3f4147]">
              <div class="text-2xl font-bold text-blue-400">5</div>
              <div class="text-sm text-[#949ba4]">Training Configs</div>
            </div>
          </div>

          <div class="space-y-3">
            <button class="w-full py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
              <i class="fas fa-tasks mr-2"></i>Review All Channel Tasks
            </button>
            <button class="w-full py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
              <i class="fas fa-coins mr-2"></i>Issue Bounties
            </button>
            <button class="w-full py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition">
              <i class="fas fa-gavel mr-2"></i>Arbitrate Appeals
            </button>
          </div>
        </div>
      </div>
    </div>
  </SectionCard>
</template>

<script setup lang="ts">
import SectionCard from '../components/ui/SectionCard.vue';
</script>
