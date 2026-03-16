<template>
  <SectionCard>
    <template #title>Notifications</template>

    <div class="grid md:grid-cols-2 gap-8">
      <!-- Notification Center -->
      <div>
        <h3 class="text-xl font-semibold mb-4 text-blue-400">Notification Center</h3>
        <div class="bg-[#1e1f22] rounded-lg p-6">
          <div class="flex items-center justify-between mb-4">
            <span class="font-semibold text-[#f2f3f5]">Recent Notifications</span>
            <button class="text-xs text-blue-400 hover:text-blue-300">Mark all read</button>
          </div>
          <div class="space-y-2">
            <div v-for="notif in notifications" :key="notif.id" class="bg-[#313338] rounded-lg p-3 border border-[#3f4147]" :class="{ 'border-l-4 border-l-blue-500': !notif.read }">
              <div class="flex items-start space-x-3">
                <div class="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm" :class="notif.iconClass">
                  <i :class="notif.icon"></i>
                </div>
                <div class="flex-1">
                  <p class="text-sm" :class="notif.read ? 'text-[#72767d]' : 'text-[#f2f3f5] font-medium'">{{ notif.message }}</p>
                  <span class="text-xs text-[#72767d]">{{ notif.time }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Notification Types -->
      <div>
        <h3 class="text-xl font-semibold mb-4 text-purple-400">Notification Types</h3>
        <div class="space-y-3">
          <div class="p-4 bg-green-500/10 rounded-lg">
            <h4 class="font-semibold text-green-400 mb-2"><i class="fas fa-check-circle mr-2"></i>Task Notifications</h4>
            <ul class="text-sm text-green-300 space-y-1">
              <li>• Task approved — payment issued</li>
              <li>• Task rejected — with feedback</li>
              <li>• New task available in your channels</li>
              <li>• Task deadline approaching</li>
            </ul>
          </div>
          <div class="p-4 bg-blue-500/10 rounded-lg">
            <h4 class="font-semibold text-blue-400 mb-2"><i class="fas fa-comments mr-2"></i>Channel Notifications</h4>
            <ul class="text-sm text-blue-300 space-y-1">
              <li>• New message in subscribed channel</li>
              <li>• Reply to your message</li>
              <li>• Mentioned by another user</li>
              <li>• System announcements</li>
            </ul>
          </div>
          <div class="p-4 bg-orange-500/10 rounded-lg">
            <h4 class="font-semibold text-orange-400 mb-2"><i class="fas fa-wallet mr-2"></i>Wallet Notifications</h4>
            <ul class="text-sm text-orange-300 space-y-1">
              <li>• Payment received</li>
              <li>• Monthly payout settled</li>
              <li>• Bounty awarded</li>
            </ul>
          </div>
          <div class="p-4 bg-red-500/10 rounded-lg">
            <h4 class="font-semibold text-red-400 mb-2"><i class="fas fa-exclamation-triangle mr-2"></i>System Notifications</h4>
            <ul class="text-sm text-red-300 space-y-1">
              <li>• Account suspension warning</li>
              <li>• Appeal decision</li>
              <li>• Training/test results</li>
              <li>• New channel unlocked</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </SectionCard>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import SectionCard from '../components/ui/SectionCard.vue';

const notifications = ref([
  { id: 1, icon: 'fas fa-check', iconClass: 'bg-green-500', message: 'Your submission for Voice Recording #42 was approved! $25.00 added to wallet.', time: '10 min ago', read: false },
  { id: 2, icon: 'fas fa-tasks', iconClass: 'bg-blue-500', message: 'New task available: "Product Demo Acting" in #video-acting', time: '1 hour ago', read: false },
  { id: 3, icon: 'fas fa-reply', iconClass: 'bg-purple-500', message: 'Mod_Alice replied to your message in #voiceover-basic', time: '2 hours ago', read: true },
  { id: 4, icon: 'fas fa-clock', iconClass: 'bg-orange-500', message: 'Deadline approaching: Translation #28 due in 1 day', time: '5 hours ago', read: true },
  { id: 5, icon: 'fas fa-wallet', iconClass: 'bg-green-500', message: 'Monthly payout of $200.00 has been settled by admin', time: 'Yesterday', read: true },
]);
</script>
