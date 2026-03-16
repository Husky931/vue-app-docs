<template>
  <SectionCard>
    <template #title>Admin Role & Capabilities</template>

    <div class="grid md:grid-cols-2 gap-8">
      <div>
        <h3 class="text-xl font-semibold mb-4 text-red-400">Admin Privileges</h3>
        <div class="space-y-3">
          <div class="p-4 bg-red-500/10 rounded-lg">
            <h4 class="font-semibold text-red-400 mb-2">User & Mod Management</h4>
            <ul class="text-sm text-red-300 space-y-1">
              <li>• Manage all users and mods</li>
            </ul>
          </div>

          <div class="p-4 bg-purple-500/10 rounded-lg">
            <h4 class="font-semibold text-purple-400 mb-2">Training & Test Approval</h4>
            <ul class="text-sm text-purple-300 space-y-1">
              <li>• Approve training and tests</li>
            </ul>
          </div>

          <div class="p-4 bg-orange-500/10 rounded-lg">
            <h4 class="font-semibold text-orange-400 mb-2">Financial Control</h4>
            <ul class="text-sm text-orange-300 space-y-1">
              <li>• Audit money</li>
              <li>• Process money</li>
            </ul>
          </div>
        </div>
      </div>

      <div>
        <h3 class="text-xl font-semibold mb-4 text-blue-400">Admin Dashboard</h3>
        <div class="bg-[#1e1f22] rounded-lg p-6">
          <div class="grid grid-cols-2 gap-4 mb-6">
            <div class="bg-[#313338] p-4 rounded-lg text-center border border-[#3f4147]">
              <div class="text-2xl font-bold text-blue-400">1,247</div>
              <div class="text-sm text-[#949ba4]">Total Users</div>
            </div>
            <div class="bg-[#313338] p-4 rounded-lg text-center border border-[#3f4147]">
              <div class="text-2xl font-bold text-green-400">$45,230</div>
              <div class="text-sm text-[#949ba4]">Monthly Payout</div>
            </div>
            <div class="bg-[#313338] p-4 rounded-lg text-center border border-[#3f4147]">
              <div class="text-2xl font-bold text-purple-400">89</div>
              <div class="text-sm text-[#949ba4]">Active Tasks</div>
            </div>
            <div class="bg-[#313338] p-4 rounded-lg text-center border border-[#3f4147]">
              <div class="text-2xl font-bold text-orange-400">12</div>
              <div class="text-sm text-[#949ba4]">Pending Appeals</div>
            </div>
          </div>

          <div class="space-y-3">
            <button class="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
              <i class="fas fa-users mr-2"></i>Manage Users
            </button>
            <button class="w-full py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
              <i class="fas fa-dollar-sign mr-2"></i>Process Payouts
            </button>
            <button class="w-full py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition">
              <i class="fas fa-cog mr-2"></i>System Settings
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