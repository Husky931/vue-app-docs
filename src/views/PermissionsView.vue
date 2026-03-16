<template>
  <SectionCard>
    <template #title>Role-Based Permissions</template>

    <p class="text-sm text-[#949ba4] mb-6">
      Permissions are organized by functional area. Each role inherits all permissions from roles below it.
    </p>

    <!-- Permission sections -->
    <div class="space-y-8">
      <div v-for="section in permissionSections" :key="section.title">
        <!-- Section Header -->
        <div class="flex items-center mb-3">
          <div class="w-8 h-8 rounded-lg flex items-center justify-center mr-3" :class="section.iconBg">
            <i :class="section.icon" class="text-white text-sm"></i>
          </div>
          <h3 class="text-lg font-semibold" :class="section.titleColor">{{ section.title }}</h3>
        </div>

        <!-- Permission Table -->
        <div class="overflow-x-auto rounded-lg border" :class="section.borderColor">
          <table class="w-full border-collapse">
            <thead>
              <tr :class="section.headerBg">
                <th class="p-3 text-left font-semibold text-sm text-[#dbdee1] w-2/5">Permission</th>
                <th class="p-2 text-center w-[12%]">
                  <div class="flex flex-col items-center text-xs font-semibold text-[#949ba4]">
                    <i class="fas fa-user mb-0.5 text-blue-500"></i>Creator
                  </div>
                </th>
                <th class="p-2 text-center w-[12%]">
                  <div class="flex flex-col items-center text-xs font-semibold text-[#949ba4]">
                    <i class="fas fa-user-plus mb-0.5 text-cyan-500"></i>S.Creator
                  </div>
                </th>
                <th class="p-2 text-center w-[12%]">
                  <div class="flex flex-col items-center text-xs font-semibold text-[#949ba4]">
                    <i class="fas fa-shield-alt mb-0.5 text-green-500"></i>Mod
                  </div>
                </th>
                <th class="p-2 text-center w-[12%]">
                  <div class="flex flex-col items-center text-xs font-semibold text-[#949ba4]">
                    <i class="fas fa-user-check mb-0.5 text-indigo-500"></i>S.Mod
                  </div>
                </th>
                <th class="p-2 text-center w-[12%]">
                  <div class="flex flex-col items-center text-xs font-semibold text-[#949ba4]">
                    <i class="fas fa-user-shield mb-0.5 text-red-500"></i>Admin
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="(perm, index) in section.permissions"
                :key="perm.name"
                :class="index % 2 === 0 ? 'bg-[#2b2d31]' : section.stripeBg"
              >
                <td class="p-3 text-sm">
                  <span class="font-medium text-[#f2f3f5]">{{ perm.name }}</span>
                  <span v-if="perm.note" class="text-xs text-[#72767d] ml-1">({{ perm.note }})</span>
                </td>
                <td class="p-2 text-center">
                  <i v-if="perm.creator" class="fas fa-check text-green-500"></i>
                  <i v-else class="fas fa-times text-red-500/40"></i>
                </td>
                <td class="p-2 text-center">
                  <i v-if="perm.superCreator" class="fas fa-check text-green-500"></i>
                  <i v-else class="fas fa-times text-red-500/40"></i>
                </td>
                <td class="p-2 text-center">
                  <i v-if="perm.moderator" class="fas fa-check text-green-500"></i>
                  <i v-else class="fas fa-times text-red-500/40"></i>
                </td>
                <td class="p-2 text-center">
                  <i v-if="perm.supermod" class="fas fa-check text-green-500"></i>
                  <i v-else class="fas fa-times text-red-500/40"></i>
                </td>
                <td class="p-2 text-center">
                  <i v-if="perm.admin" class="fas fa-check text-green-500"></i>
                  <i v-else class="fas fa-times text-red-500/40"></i>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Additional Notes -->
    <div class="mt-8 grid md:grid-cols-2 gap-6">
      <div class="p-4 bg-blue-500/10 rounded-lg border border-blue-500/20">
        <h4 class="font-semibold text-blue-400 mb-2"><i class="fas fa-info-circle mr-1"></i>Channel Access Rules</h4>
        <ul class="text-sm text-blue-300 space-y-1">
          <li>• <strong>Task Channels:</strong> Require matching proficiency tags</li>
          <li>• <strong>Discussion Channels:</strong> All authenticated users</li>
          <li>• <strong>Announcement Channel:</strong> Read-only for creators; mods+ can post</li>
          <li>• <strong>Training Channel:</strong> Visible to all; content gated by tag status</li>
          <li>• <strong>Locked Channels:</strong> Visible but inaccessible without required tags</li>
        </ul>
      </div>
      <div class="p-4 bg-purple-500/10 rounded-lg border border-purple-500/20">
        <h4 class="font-semibold text-purple-400 mb-2"><i class="fas fa-key mr-1"></i>Key Principles</h4>
        <ul class="text-sm text-purple-300 space-y-1">
          <li>• <strong>Least Privilege:</strong> Each role gets only what it needs</li>
          <li>• <strong>Own Channel vs Any:</strong> Mods are scoped to their channel; Super Mods are cross-channel</li>
          <li>• <strong>Financial Separation:</strong> Only Admin can audit/process money</li>
          <li>• <strong>Appeal Independence:</strong> Arbitrator ≠ original reviewer</li>
          <li>• <strong>Deliverable Privacy:</strong> Creators can only see their own uploads</li>
        </ul>
      </div>
    </div>
  </SectionCard>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import SectionCard from '../components/ui/SectionCard.vue';

interface Permission {
  name: string;
  note?: string;
  creator: boolean;
  superCreator: boolean;
  moderator: boolean;
  supermod: boolean;
  admin: boolean;
}

interface PermissionSection {
  title: string;
  icon: string;
  iconBg: string;
  titleColor: string;
  headerBg: string;
  borderColor: string;
  stripeBg: string;
  permissions: Permission[];
}

const permissionSections = ref<PermissionSection[]>([
  {
    title: 'Doing Tasks',
    icon: 'fas fa-clipboard-list',
    iconBg: 'bg-green-500',
    titleColor: 'text-green-400',
    headerBg: 'bg-green-500/10',
    borderColor: 'border-green-500/20',
    stripeBg: 'bg-green-500/5',
    permissions: [
      { name: 'View Task Channels', note: 'tag-gated', creator: true, superCreator: true, moderator: true, supermod: true, admin: true },
      { name: 'Browse Available Tasks', creator: true, superCreator: true, moderator: true, supermod: true, admin: true },
      { name: 'Submit Attempts', creator: true, superCreator: true, moderator: true, supermod: true, admin: true },
      { name: 'Submit Deliverables', creator: true, superCreator: true, moderator: true, supermod: true, admin: true },
      { name: 'View My Task Status', creator: true, superCreator: true, moderator: true, supermod: true, admin: true },
    ],
  },
  {
    title: 'Task Management',
    icon: 'fas fa-tasks',
    iconBg: 'bg-orange-500',
    titleColor: 'text-orange-400',
    headerBg: 'bg-orange-500/10',
    borderColor: 'border-orange-500/20',
    stripeBg: 'bg-orange-500/5',
    permissions: [
      { name: 'Create Tasks', note: 'own channel', creator: false, superCreator: false, moderator: true, supermod: true, admin: true },
      { name: 'Edit / Modify Tasks', note: 'own channel', creator: false, superCreator: false, moderator: true, supermod: true, admin: true },
      { name: 'Review Submissions', note: 'own channel', creator: false, superCreator: false, moderator: true, supermod: true, admin: true },
      { name: 'Create/Review Tasks in Any Channel', creator: false, superCreator: false, moderator: false, supermod: true, admin: true },
      { name: 'Approve Tasks', note: 'final sign-off', creator: false, superCreator: false, moderator: false, supermod: true, admin: true },
      { name: 'Issue Manual Bounties', note: 'special tasks', creator: false, superCreator: false, moderator: false, supermod: true, admin: true },
      { name: 'Senior Audit of Approved Work', creator: false, superCreator: false, moderator: false, supermod: true, admin: true },
    ],
  },
  {
    title: 'Channel & Chatting',
    icon: 'fab fa-discord',
    iconBg: 'bg-indigo-500',
    titleColor: 'text-indigo-400',
    headerBg: 'bg-indigo-500/10',
    borderColor: 'border-indigo-500/20',
    stripeBg: 'bg-indigo-500/5',
    permissions: [
      { name: 'View Channels', note: 'discussion + unlocked task', creator: true, superCreator: true, moderator: true, supermod: true, admin: true },
      { name: 'Send Messages', creator: true, superCreator: true, moderator: true, supermod: true, admin: true },
      { name: 'Reply & React to Messages', creator: true, superCreator: true, moderator: true, supermod: true, admin: true },
      { name: 'Report Messages', creator: true, superCreator: true, moderator: true, supermod: true, admin: true },
      { name: 'Post in #announcements', creator: false, superCreator: false, moderator: true, supermod: true, admin: true },
      { name: 'Pin / Delete Messages', creator: false, superCreator: false, moderator: true, supermod: true, admin: true },
      { name: 'Ban/Suspend User from Channel', note: 'own channel', creator: false, superCreator: false, moderator: true, supermod: true, admin: true },
      { name: 'Ban Users Platform-wide', creator: false, superCreator: false, moderator: false, supermod: true, admin: true },
    ],
  },
  {
    title: 'Training & Tests',
    icon: 'fas fa-graduation-cap',
    iconBg: 'bg-purple-500',
    titleColor: 'text-purple-400',
    headerBg: 'bg-purple-500/10',
    borderColor: 'border-purple-500/20',
    stripeBg: 'bg-purple-500/5',
    permissions: [
      { name: 'Take Training Modules', creator: true, superCreator: true, moderator: true, supermod: true, admin: true },
      { name: 'Take Tests', note: 'limited attempts', creator: true, superCreator: true, moderator: true, supermod: true, admin: true },
      { name: 'Evaluate Test Submissions', creator: false, superCreator: false, moderator: true, supermod: true, admin: true },
      { name: 'Configure Training & Tests', creator: false, superCreator: false, moderator: false, supermod: true, admin: true },
      { name: 'Approve Training & Test Content', creator: false, superCreator: false, moderator: false, supermod: false, admin: true },
    ],
  },
  {
    title: 'Channel Management',
    icon: 'fas fa-sliders-h',
    iconBg: 'bg-blue-500',
    titleColor: 'text-blue-400',
    headerBg: 'bg-blue-500/10',
    borderColor: 'border-blue-500/20',
    stripeBg: 'bg-blue-500/5',
    permissions: [
      { name: 'Create / Edit Channels', creator: false, superCreator: false, moderator: false, supermod: false, admin: true },
      { name: 'Configure Channel Type & Tags', creator: false, superCreator: false, moderator: false, supermod: false, admin: true },
      { name: 'Assign Mods to Channels', creator: false, superCreator: false, moderator: false, supermod: false, admin: true },
    ],
  },
  {
    title: 'User Management',
    icon: 'fas fa-users-cog',
    iconBg: 'bg-red-500',
    titleColor: 'text-red-400',
    headerBg: 'bg-red-500/10',
    borderColor: 'border-red-500/20',
    stripeBg: 'bg-red-500/5',
    permissions: [
      { name: 'Manage All Users & Mods', creator: false, superCreator: false, moderator: false, supermod: false, admin: true },
      { name: 'Create Invite Codes', creator: false, superCreator: false, moderator: false, supermod: false, admin: true },
      { name: 'Manage Proficiency Tags', creator: false, superCreator: false, moderator: false, supermod: false, admin: true },
    ],
  },
  {
    title: 'Appeals',
    icon: 'fas fa-gavel',
    iconBg: 'bg-yellow-500',
    titleColor: 'text-yellow-400',
    headerBg: 'bg-yellow-500/10',
    borderColor: 'border-yellow-500/20',
    stripeBg: 'bg-yellow-500/5',
    permissions: [
      { name: 'File an Appeal', note: 'on own rejected task', creator: true, superCreator: true, moderator: true, supermod: true, admin: true },
      { name: 'Arbitrate Appeals', note: 'independent from reviewer', creator: false, superCreator: false, moderator: false, supermod: true, admin: true },
    ],
  },
  {
    title: 'Financial',
    icon: 'fas fa-coins',
    iconBg: 'bg-emerald-500',
    titleColor: 'text-emerald-400',
    headerBg: 'bg-emerald-500/10',
    borderColor: 'border-emerald-500/20',
    stripeBg: 'bg-emerald-500/5',
    permissions: [
      { name: 'View Own Earnings Ledger', creator: true, superCreator: true, moderator: true, supermod: true, admin: true },
      { name: 'View Transaction History', creator: true, superCreator: true, moderator: true, supermod: true, admin: true },
      { name: 'Audit Financial Records', creator: false, superCreator: false, moderator: false, supermod: false, admin: true },
      { name: 'Process Monthly Payouts', creator: false, superCreator: false, moderator: false, supermod: false, admin: true },
      { name: 'Make Bounty Adjustments', creator: false, superCreator: false, moderator: false, supermod: false, admin: true },
    ],
  },
]);
</script>