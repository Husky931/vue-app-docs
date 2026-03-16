<template>
  <SectionCard>
    <template #title>Navigation Flow & Sitemap</template>

    <!-- Role Selector -->
    <div class="mb-6">
      <h3 class="text-lg font-semibold mb-3 text-[#f2f3f5]">Select a role to view their sitemap:</h3>
      <div class="flex flex-wrap gap-2">
        <button
          v-for="role in roles"
          :key="role.id"
          @click="selectedRole = role.id"
          class="px-4 py-2 rounded-lg text-sm font-semibold border-2 transition-all"
          :class="selectedRole === role.id
            ? `${role.activeBg} ${role.activeText} ${role.activeBorder} shadow-md`
            : 'bg-[#313338] text-[#949ba4] border-[#3f4147] hover:border-[#72767d]'"
        >
          <i :class="role.icon" class="mr-1.5"></i>{{ role.label }}
        </button>
      </div>
    </div>

    <!-- Role Description -->
    <div class="mb-6 p-4 rounded-lg border" :class="currentRole.descBg">
      <div class="flex items-center mb-2">
        <i :class="[currentRole.icon, currentRole.descIconColor]" class="mr-2 text-lg"></i>
        <h4 class="font-semibold" :class="currentRole.descTitleColor">{{ currentRole.label }}</h4>
      </div>
      <p class="text-sm text-[#949ba4]">{{ currentRole.description }}</p>
    </div>

    <!-- Sitemap Tree -->
    <div class="space-y-4">
      <div
        v-for="section in filteredSitemap"
        :key="section.title"
        class="p-4 rounded-lg border"
        :class="section.bgClass"
      >
        <h4 class="font-semibold mb-2" :class="section.titleClass">
          <i :class="section.icon" class="mr-2"></i>{{ section.title }}
        </h4>
        <ul class="text-sm space-y-1.5" :class="section.textClass">
          <li v-for="(page, idx) in section.pages" :key="idx" class="flex items-start">
            <span class="mr-2 mt-0.5 opacity-50">•</span>
            <div>
              <span class="font-medium">{{ page.name }}</span>
              <span v-if="page.note" class="text-xs opacity-70 ml-1">({{ page.note }})</span>
            </div>
          </li>
          <!-- Sub-sections -->
          <li v-if="section.subsections">
            <div
              v-for="sub in section.subsections"
              :key="sub.title"
              class="ml-2 mt-3 p-3 rounded-lg"
              :class="sub.bgClass"
            >
              <h5 class="font-semibold text-sm mb-1.5" :class="sub.titleClass">{{ sub.title }}</h5>
              <ul class="text-sm space-y-1" :class="sub.textClass">
                <li v-for="(page, idx2) in sub.pages" :key="idx2" class="flex items-start">
                  <span class="mr-2 mt-0.5 opacity-50">–</span>
                  <div>
                    <span>{{ page.name }}</span>
                    <span v-if="page.note" class="text-xs opacity-70 ml-1">({{ page.note }})</span>
                  </div>
                </li>
              </ul>
            </div>
          </li>
        </ul>
      </div>
    </div>

    <!-- Legend -->
    <div class="mt-6 p-4 bg-[#1e1f22] rounded-lg border border-[#3f4147]">
      <p class="text-xs text-[#72767d]">
        <strong>Note:</strong> Each role inherits access from lower roles. For example, a Moderator can also see all Creator pages.
        Grayed-out/locked channels are shown to indicate awareness but are not accessible. Guest can only see public/auth pages.
      </p>
    </div>
  </SectionCard>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import SectionCard from '../components/ui/SectionCard.vue';

type RoleId = 'guest' | 'creator' | 'super_creator' | 'mod' | 'super_mod' | 'admin';

interface Role {
  id: RoleId;
  label: string;
  icon: string;
  activeBg: string;
  activeText: string;
  activeBorder: string;
  descBg: string;
  descIconColor: string;
  descTitleColor: string;
  description: string;
}

interface Page {
  name: string;
  note?: string;
}

interface SubSection {
  title: string;
  bgClass: string;
  titleClass: string;
  textClass: string;
  pages: Page[];
}

interface SitemapSection {
  title: string;
  icon: string;
  bgClass: string;
  titleClass: string;
  textClass: string;
  roles: RoleId[];
  pages: Page[];
  subsections?: SubSection[];
}

const selectedRole = ref<RoleId>('creator');

const roles: Role[] = [
  {
    id: 'guest', label: 'Guest (Not Logged In)', icon: 'fas fa-user-slash',
    activeBg: 'bg-[#35373c]', activeText: 'text-[#f2f3f5]', activeBorder: 'border-[#72767d]',
    descBg: 'bg-[#1e1f22] border-[#3f4147]', descIconColor: 'text-[#949ba4]', descTitleColor: 'text-[#f2f3f5]',
    description: 'Not logged in. Can only see public pages: landing, login, signup with invite code.'
  },
  {
    id: 'creator', label: 'Creator', icon: 'fas fa-user',
    activeBg: 'bg-blue-500/15', activeText: 'text-blue-300', activeBorder: 'border-blue-400',
    descBg: 'bg-blue-500/10 border-blue-500/20', descIconColor: 'text-blue-400', descTitleColor: 'text-blue-300',
    description: 'Basic content creator. Can browse channels, claim tasks, submit work, chat, view earnings, take training/tests, and file appeals.'
  },
  {
    id: 'super_creator', label: 'Super Creator', icon: 'fas fa-user-plus',
    activeBg: 'bg-cyan-500/15', activeText: 'text-cyan-300', activeBorder: 'border-cyan-400',
    descBg: 'bg-cyan-500/10 border-cyan-500/20', descIconColor: 'text-cyan-400', descTitleColor: 'text-cyan-300',
    description: 'Experienced creator with higher trust. Same as Creator but may have access to premium task channels and priority claiming.'
  },
  {
    id: 'mod', label: 'Moderator', icon: 'fas fa-shield-alt',
    activeBg: 'bg-green-500/15', activeText: 'text-green-300', activeBorder: 'border-green-400',
    descBg: 'bg-green-500/10 border-green-500/20', descIconColor: 'text-green-400', descTitleColor: 'text-green-300',
    description: 'Channel moderator. Can create/review tasks in own channel, ban/suspend users from channel, evaluate test submissions, and post mod announcements.'
  },
  {
    id: 'super_mod', label: 'Super Moderator', icon: 'fas fa-user-check',
    activeBg: 'bg-indigo-500/15', activeText: 'text-indigo-300', activeBorder: 'border-indigo-400',
    descBg: 'bg-indigo-500/10 border-indigo-500/20', descIconColor: 'text-indigo-400', descTitleColor: 'text-indigo-300',
    description: 'Senior moderator. Can operate across all channels: create/review/approve tasks anywhere, issue manual bounties, configure training/tests, and arbitrate appeals.'
  },
  {
    id: 'admin', label: 'Admin', icon: 'fas fa-user-shield',
    activeBg: 'bg-red-500/15', activeText: 'text-red-300', activeBorder: 'border-red-400',
    descBg: 'bg-red-500/10 border-red-500/20', descIconColor: 'text-red-400', descTitleColor: 'text-red-300',
    description: 'Full platform admin. All capabilities plus: user/mod management, channel management, invite codes, tag management, financial auditing, payout processing, and localization settings.'
  },
];

const currentRole = computed(() => roles.find(r => r.id === selectedRole.value)!);

const sitemap: SitemapSection[] = [
  {
    title: 'Authentication',
    icon: 'fas fa-sign-in-alt',
    bgClass: 'bg-[#1e1f22] border-[#3f4147]',
    titleClass: 'text-[#f2f3f5]',
    textClass: 'text-[#dbdee1]',
    roles: ['guest', 'creator', 'super_creator', 'mod', 'super_mod', 'admin'],
    pages: [
      { name: 'Landing Page', note: 'public' },
      { name: 'Login' },
      { name: 'Sign Up with Invite Code' },
      { name: 'Forgot Password' },
    ],
  },
  {
    title: 'Onboarding',
    icon: 'fas fa-hand-sparkles',
    bgClass: 'bg-cyan-500/10 border-cyan-500/20',
    titleClass: 'text-cyan-400',
    textClass: 'text-cyan-300',
    roles: ['creator', 'super_creator', 'mod', 'super_mod', 'admin'],
    pages: [
      { name: 'Welcome Screen' },
      { name: 'Select Payout Currency', note: 'USD or RMB — permanent, cannot be changed' },
      { name: 'Initial Profile Setup', note: 'display name, avatar, bio' },
    ],
  },
  {
    title: 'Community (Discord-like)',
    icon: 'fab fa-discord',
    bgClass: 'bg-indigo-500/10 border-indigo-500/20',
    titleClass: 'text-indigo-400',
    textClass: 'text-indigo-300',
    roles: ['creator', 'super_creator', 'mod', 'super_mod', 'admin'],
    pages: [
      { name: 'Channel List', note: 'left sidebar' },
      { name: 'Channel Chat Feed', note: 'messages + system events + task cards' },
      { name: 'Send Messages / Reply / React' },
      { name: '#announcements', note: 'read-only for creators' },
      { name: '#general / #tips / #off-topic', note: 'discussion channels' },
    ],
  },
  {
    title: 'Tasks — Doing Work',
    icon: 'fas fa-clipboard-list',
    bgClass: 'bg-green-500/10 border-green-500/20',
    titleClass: 'text-green-400',
    textClass: 'text-green-300',
    roles: ['creator', 'super_creator', 'mod', 'super_mod', 'admin'],
    pages: [
      { name: 'Task Channel Feed', note: 'browse available tasks in channel' },
      { name: 'Task Detail / Claim Task' },
      { name: 'Upload Deliverable', note: 'submit work for a claimed task' },
      { name: 'My Tasks', note: 'view claimed / in-progress / completed tasks' },
      { name: 'Task Status Tracking', note: 'pending review → approved / rejected' },
    ],
  },
  {
    title: 'Training & Tests',
    icon: 'fas fa-graduation-cap',
    bgClass: 'bg-purple-500/10 border-purple-500/20',
    titleClass: 'text-purple-400',
    textClass: 'text-purple-300',
    roles: ['creator', 'super_creator', 'mod', 'super_mod', 'admin'],
    pages: [
      { name: '#beginner-training Channel' },
      { name: 'Pick a Training / Test' },
      { name: 'Training Interface', note: 'videos, guides, multiple-choice — unlimited retries' },
      { name: 'Test Interface', note: 'upload deliverable for mod review — limited attempts' },
      { name: 'Tag Earned Confirmation', note: 'auto-unlocks matching task channels' },
    ],
  },
  {
    title: 'Wallet & Earnings',
    icon: 'fas fa-wallet',
    bgClass: 'bg-teal-500/10 border-teal-500/20',
    titleClass: 'text-teal-400',
    textClass: 'text-teal-300',
    roles: ['creator', 'super_creator', 'mod', 'super_mod', 'admin'],
    pages: [
      { name: 'Earnings Balance', note: 'view-only ledger' },
      { name: 'Transaction History', note: 'approved tasks, bonuses, adjustments' },
    ],
  },
  {
    title: 'Appeals',
    icon: 'fas fa-gavel',
    bgClass: 'bg-yellow-500/10 border-yellow-500/20',
    titleClass: 'text-yellow-400',
    textClass: 'text-yellow-300',
    roles: ['creator', 'super_creator', 'mod', 'super_mod', 'admin'],
    pages: [
      { name: 'File an Appeal', note: 'when task is rejected' },
      { name: 'Appeal Thread', note: 'explain case, attach evidence' },
      { name: 'Appeal Status', note: 'pending / granted / denied' },
    ],
  },
  {
    title: 'Notifications',
    icon: 'fas fa-bell',
    bgClass: 'bg-pink-500/10 border-pink-500/20',
    titleClass: 'text-pink-400',
    textClass: 'text-pink-300',
    roles: ['creator', 'super_creator', 'mod', 'super_mod', 'admin'],
    pages: [
      { name: 'Notification List', note: 'task updates, messages, system alerts' },
      { name: 'Notification Settings', note: 'configure what to receive' },
    ],
  },
  {
    title: 'Profile & Settings',
    icon: 'fas fa-cog',
    bgClass: 'bg-[#1e1f22] border-[#3f4147]',
    titleClass: 'text-[#f2f3f5]',
    textClass: 'text-[#dbdee1]',
    roles: ['creator', 'super_creator', 'mod', 'super_mod', 'admin'],
    pages: [
      { name: 'Edit Profile', note: 'bio, avatar — LLM auto-moderated for policy compliance' },
      { name: 'Change Password' },
      { name: 'Change Email', note: 'requires re-verification' },
      { name: 'Change Phone Number', note: 'requires SMS verification' },
      { name: 'Language Toggle', note: 'English / Simplified Chinese' },
      { name: 'My Tags', note: 'view earned proficiency tags' },
      { name: 'Logout' },
    ],
  },
  {
    title: 'Task Management',
    icon: 'fas fa-tasks',
    bgClass: 'bg-orange-500/10 border-orange-500/20',
    titleClass: 'text-orange-400',
    textClass: 'text-orange-300',
    roles: ['mod', 'super_mod', 'admin'],
    pages: [
      { name: 'Create Task', note: 'pick template, fill details, publish' },
      { name: 'Edit / Modify Tasks' },
      { name: 'Review Submissions', note: 'approve / reject / request revision' },
      { name: 'Task Review Queue', note: 'mod: own channel only' },
    ],
    subsections: [
      {
        title: 'Super Mod+ Only',
        bgClass: 'bg-orange-500/15',
        titleClass: 'text-orange-400',
        textClass: 'text-orange-300',
        pages: [
          { name: 'Create/Review Tasks in Any Channel' },
          { name: 'Approve Tasks', note: 'final sign-off before bounty credit' },
          { name: 'Issue Manual Bounties', note: 'for special/hard tasks' },
          { name: 'Senior Audit Queue', note: 'audit approved work before payment' },
        ],
      }
    ],
  },
  {
    title: 'Moderation Actions',
    icon: 'fas fa-shield-alt',
    bgClass: 'bg-green-500/10 border-green-500/20',
    titleClass: 'text-green-400',
    textClass: 'text-green-300',
    roles: ['mod', 'super_mod', 'admin'],
    pages: [
      { name: 'Ban/Suspend User from Channel', note: 'mod: own channel' },
      { name: 'Delete / Pin Messages' },
      { name: 'Post Mod Announcements' },
      { name: 'Evaluate Test Submissions' },
    ],
    subsections: [
      {
        title: 'Super Mod+ Only',
        bgClass: 'bg-green-500/15',
        titleClass: 'text-green-400',
        textClass: 'text-green-300',
        pages: [
          { name: 'Ban Users Platform-wide' },
          { name: 'Arbitrate Appeals' },
          { name: 'Configure Training & Tests' },
        ],
      }
    ],
  },
  {
    title: 'Task Template Management',
    icon: 'fas fa-file-alt',
    bgClass: 'bg-amber-500/10 border-amber-500/20',
    titleClass: 'text-amber-400',
    textClass: 'text-amber-300',
    roles: ['mod', 'super_mod', 'admin'],
    pages: [
      { name: 'Browse Task Templates' },
      { name: 'Create Task Template', note: 'define upload types, specs, format' },
      { name: 'Edit Task Template' },
    ],
  },
  {
    title: 'User Management',
    icon: 'fas fa-users-cog',
    bgClass: 'bg-red-500/10 border-red-500/20',
    titleClass: 'text-red-400',
    textClass: 'text-red-300',
    roles: ['admin'],
    pages: [
      { name: 'User List', note: 'search, filter, view details' },
      { name: 'Mod List & Mod Management' },
      { name: 'Creator Management', note: 'tags, status, history' },
      { name: 'Create Invite Codes' },
      { name: 'Bans & Suspensions', note: 'platform-wide' },
      { name: 'Tag Management', note: 'create / edit / revoke proficiency tags' },
    ],
  },
  {
    title: 'Channel Management',
    icon: 'fas fa-sliders-h',
    bgClass: 'bg-violet-500/10 border-violet-500/20',
    titleClass: 'text-violet-400',
    textClass: 'text-violet-300',
    roles: ['admin'],
    pages: [
      { name: 'Create / Edit Channels' },
      { name: 'Configure Channel Type', note: 'special / task / discussion' },
      { name: 'Set Tag Requirements', note: 'which tags unlock which channels' },
      { name: 'Assign Mods to Channels' },
    ],
  },
  {
    title: 'Training & Test Management',
    icon: 'fas fa-chalkboard-teacher',
    bgClass: 'bg-purple-500/10 border-purple-500/20',
    titleClass: 'text-purple-400',
    textClass: 'text-purple-300',
    roles: ['admin'],
    pages: [
      { name: 'Create Training Modules' },
      { name: 'Create Tests' },
      { name: 'Edit / Deactivate Training & Tests' },
      { name: 'Approve Training & Test Content' },
    ],
  },
  {
    title: 'Financial Management',
    icon: 'fas fa-coins',
    bgClass: 'bg-emerald-500/10 border-emerald-500/20',
    titleClass: 'text-emerald-400',
    textClass: 'text-emerald-300',
    roles: ['admin'],
    pages: [
      { name: 'Audit Financial Records' },
      { name: 'Process Monthly Payouts', note: 'off-platform settlement' },
      { name: 'Bounty Adjustments' },
      { name: 'Platform Earnings Dashboard' },
    ],
  }
];

const roleHierarchy: Record<RoleId, RoleId[]> = {
  guest: ['guest'],
  creator: ['guest', 'creator'],
  super_creator: ['guest', 'creator', 'super_creator'],
  mod: ['guest', 'creator', 'super_creator', 'mod'],
  super_mod: ['guest', 'creator', 'super_creator', 'mod', 'super_mod'],
  admin: ['guest', 'creator', 'super_creator', 'mod', 'super_mod', 'admin'],
};

const filteredSitemap = computed(() => {
  const accessibleRoles = roleHierarchy[selectedRole.value];
  return sitemap.filter(section =>
    section.roles.some(r => accessibleRoles.includes(r))
  );
});
</script>