<template>
  <SectionCard>
    <template #title>User Management</template>

    <div class="grid md:grid-cols-2 gap-8 mb-8">
      <!-- User List -->
      <div>
        <h3 class="text-xl font-semibold mb-4 text-blue-400">User List</h3>
        <div class="bg-[#1e1f22] rounded-lg p-6">
          <div class="flex items-center space-x-3 mb-4">
            <input type="text" class="flex-1 p-2 border border-[#3f4147] bg-[#313338] text-[#f2f3f5] rounded-lg text-sm" placeholder="Search users..." />
            <select class="p-2 border border-[#3f4147] bg-[#313338] text-[#f2f3f5] rounded-lg text-sm">
              <option>All Roles</option>
              <option>Creator</option>
              <option>Super Creator</option>
              <option>Moderator</option>
              <option>Supermod</option>
            </select>
          </div>
          <div class="space-y-2">
            <div v-for="user in users" :key="user.id" class="bg-[#313338] rounded-lg p-3 border border-[#3f4147] flex items-center justify-between">
              <div class="flex items-center space-x-3">
                <div class="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold" :class="user.avatarClass">
                  {{ user.initials }}
                </div>
                <div>
                  <div class="font-medium text-sm text-[#f2f3f5]">{{ user.name }}</div>
                  <div class="text-xs text-[#72767d]">{{ user.email }}</div>
                </div>
              </div>
              <div class="flex items-center space-x-2">
                <span class="px-2 py-0.5 rounded text-xs" :class="user.roleClass">{{ user.role }}</span>
                <button class="text-[#72767d] hover:text-blue-400"><i class="fas fa-ellipsis-v"></i></button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Mod List -->
      <div>
        <h3 class="text-xl font-semibold mb-4 text-purple-400">Mod List</h3>
        <div class="bg-[#1e1f22] rounded-lg p-6">
          <div class="space-y-2">
            <div v-for="mod in mods" :key="mod.id" class="bg-[#313338] rounded-lg p-3 border border-[#3f4147] flex items-center justify-between">
              <div class="flex items-center space-x-3">
                <div class="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                  {{ mod.initials }}
                </div>
                <div>
                  <div class="font-medium text-sm text-[#f2f3f5]">{{ mod.name }}</div>
                  <div class="text-xs text-[#72767d]">{{ mod.channels }}</div>
                </div>
              </div>
              <span class="px-2 py-0.5 rounded text-xs" :class="mod.roleClass">{{ mod.role }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Management Actions -->
    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
      <div class="p-4 bg-green-500/10 rounded-lg">
        <h4 class="font-semibold text-green-400 mb-2"><i class="fas fa-ticket-alt mr-2"></i>Creating Invite Codes</h4>
        <div class="bg-[#313338] rounded-lg p-3 border border-[#3f4147] mb-3">
          <div class="flex items-center justify-between mb-2">
            <span class="font-mono text-sm text-[#f2f3f5]">INV-AB3X-9K2M</span>
            <span class="text-xs text-green-400">Active</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="font-mono text-sm text-[#f2f3f5]">INV-QZ7W-4P1N</span>
            <span class="text-xs text-[#72767d]">Used</span>
          </div>
        </div>
        <button class="w-full py-2 bg-green-600 text-white rounded-lg text-sm hover:bg-green-700">
          <i class="fas fa-plus mr-1"></i>Generate Code
        </button>
      </div>

      <div class="p-4 bg-blue-500/10 rounded-lg">
        <h4 class="font-semibold text-blue-400 mb-2"><i class="fas fa-user-edit mr-2"></i>Creator Management</h4>
        <ul class="text-sm text-blue-300 space-y-1 mb-3">
          <li>• View creator profiles</li>
          <li>• Check task history</li>
          <li>• Manage proficiency tags</li>
          <li>• Adjust channel access</li>
        </ul>
      </div>

      <div class="p-4 bg-red-500/10 rounded-lg">
        <h4 class="font-semibold text-red-400 mb-2"><i class="fas fa-gavel mr-2"></i>Bans & Suspensions</h4>
        <div class="space-y-2 mb-3">
          <div class="bg-[#313338] rounded-lg p-3 border border-[#3f4147]">
            <div class="flex items-center justify-between">
              <span class="text-sm font-medium text-[#f2f3f5]">User_X</span>
              <span class="text-xs px-2 py-0.5 bg-red-500/20 text-red-300 rounded">Banned</span>
            </div>
            <p class="text-xs text-[#72767d] mt-1">Reason: Repeated low-quality submissions</p>
          </div>
          <div class="bg-[#313338] rounded-lg p-3 border border-[#3f4147]">
            <div class="flex items-center justify-between">
              <span class="text-sm font-medium text-[#f2f3f5]">User_Y</span>
              <span class="text-xs px-2 py-0.5 bg-yellow-500/20 text-yellow-300 rounded">Suspended 7d</span>
            </div>
            <p class="text-xs text-[#72767d] mt-1">Reason: Spam in #general</p>
          </div>
        </div>
      </div>
    </div>

    <div class="grid md:grid-cols-2 gap-6">
      <div class="p-4 bg-purple-500/10 rounded-lg">
        <h4 class="font-semibold text-purple-400 mb-2"><i class="fas fa-user-cog mr-2"></i>Mod Management</h4>
        <ul class="text-sm text-purple-300 space-y-1">
          <li>• Assign mod roles to users</li>
          <li>• Assign channels to mods</li>
          <li>• Promote to supermod</li>
          <li>• Review mod activity logs</li>
        </ul>
      </div>

      <div class="p-4 bg-orange-500/10 rounded-lg">
        <h4 class="font-semibold text-orange-400 mb-2"><i class="fas fa-tags mr-2"></i>Tag Management</h4>
        <div class="flex flex-wrap gap-2 mb-3">
          <span class="px-2 py-1 bg-blue-500/20 text-blue-300 text-xs rounded-full">Voiceover</span>
          <span class="px-2 py-1 bg-purple-500/20 text-purple-300 text-xs rounded-full">Video Acting</span>
          <span class="px-2 py-1 bg-green-500/20 text-green-300 text-xs rounded-full">Translation</span>
          <span class="px-2 py-1 bg-orange-500/20 text-orange-300 text-xs rounded-full">Pro Voiceover</span>
        </div>
        <ul class="text-sm text-orange-300 space-y-1">
          <li>• Create/edit proficiency tags</li>
          <li>• Set tag requirements (training/test)</li>
          <li>• Map tags to channel access</li>
        </ul>
      </div>
    </div>
  </SectionCard>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import SectionCard from '../components/ui/SectionCard.vue';

const users = ref([
  { id: 1, name: 'Alice Chen', email: 'alice@example.com', initials: 'AC', role: 'Creator', avatarClass: 'bg-blue-500', roleClass: 'bg-blue-500/20 text-blue-300' },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com', initials: 'BS', role: 'Super Creator', avatarClass: 'bg-green-500', roleClass: 'bg-green-500/20 text-green-300' },
  { id: 3, name: 'Carol Wang', email: 'carol@example.com', initials: 'CW', role: 'Creator', avatarClass: 'bg-orange-500', roleClass: 'bg-blue-500/20 text-blue-300' },
]);

const mods = ref([
  { id: 1, name: 'Mod_Alice', initials: 'MA', channels: '#voiceover-basic, #voiceover-pro', role: 'Moderator', roleClass: 'bg-purple-500/20 text-purple-300' },
  { id: 2, name: 'Mod_Bob', initials: 'MB', channels: '#video-acting', role: 'Moderator', roleClass: 'bg-purple-500/20 text-purple-300' },
  { id: 3, name: 'Super_Carol', initials: 'SC', channels: 'All channels', role: 'Supermod', roleClass: 'bg-indigo-500/20 text-indigo-300' },
]);
</script>
