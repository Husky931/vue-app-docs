<template>
  <SectionCard>
    <template #title>My Tasks (Creator Channel)</template>
    <template #subtitle>A dedicated space for creators to track all their in-progress, submitted, and completed tasks across channels.</template>

    <!-- Status Filter Tabs -->
    <div class="flex flex-wrap gap-2 mb-6 p-1 bg-[#1e1f22] rounded-lg border border-[#3f4147]">
      <button
        v-for="tab in statusTabs"
        :key="tab.value"
        class="px-4 py-1.5 rounded text-sm font-semibold transition"
        :class="activeTab === tab.value ? tab.activeClass : 'text-[#949ba4] hover:text-[#dbdee1] hover:bg-[#35373c]'"
        @click="activeTab = tab.value"
      >
        <i :class="tab.icon" class="mr-1.5"></i>{{ tab.label }}
        <span class="ml-1 text-xs opacity-70">({{ countByStatus(tab.value) }})</span>
      </button>
    </div>

    <!-- Stats Banner -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      <div class="p-4 bg-blue-500/10 rounded-lg border border-blue-500/20 text-center">
        <div class="text-2xl font-bold text-blue-400">{{ countByStatus('in_progress') }}</div>
        <div class="text-xs text-blue-300 mt-1">In Progress</div>
      </div>
      <div class="p-4 bg-yellow-500/10 rounded-lg border border-yellow-500/20 text-center">
        <div class="text-2xl font-bold text-yellow-400">{{ countByStatus('submitted') }}</div>
        <div class="text-xs text-yellow-300 mt-1">Under Review</div>
      </div>
      <div class="p-4 bg-orange-500/10 rounded-lg border border-orange-500/20 text-center">
        <div class="text-2xl font-bold text-orange-400">{{ countByStatus('locked') }}</div>
        <div class="text-xs text-orange-300 mt-1">Locked (Revising)</div>
      </div>
      <div class="p-4 bg-green-500/10 rounded-lg border border-green-500/20 text-center">
        <div class="text-2xl font-bold text-green-400">{{ countByStatus('approved') + countByStatus('paid') }}</div>
        <div class="text-xs text-green-300 mt-1">Approved / Paid</div>
      </div>
    </div>

    <!-- Task Cards -->
    <div class="space-y-4">
      <div v-for="task in filteredTasks" :key="task.id" class="bg-[#1e1f22] rounded-lg border border-[#3f4147] overflow-hidden">
        <div class="p-4">
          <!-- Header row -->
          <div class="flex items-start justify-between mb-3">
            <div>
              <div class="flex items-center gap-2 mb-1">
                <span class="px-2 py-0.5 rounded text-xs font-semibold" :class="task.channelClass">{{ task.channel }}</span>
                <span class="px-2 py-0.5 rounded text-xs font-semibold" :class="statusBadgeClass(task.status)">{{ statusLabel(task.status) }}</span>
                <span v-if="task.tieredPayout" class="px-2 py-0.5 bg-amber-500/20 text-amber-300 rounded text-xs font-semibold">TIERED</span>
              </div>
              <h4 class="font-semibold text-[#f2f3f5]">{{ task.title }}</h4>
              <p class="text-sm text-[#949ba4] mt-1">{{ task.description }}</p>
            </div>
            <div class="text-right shrink-0 ml-4">
              <div class="text-green-400 font-bold">{{ task.bounty }}</div>
              <div v-if="task.bountyAlt" class="text-xs text-[#72767d]">{{ task.bountyAlt }}</div>
              <div v-if="task.tieredPayout" class="text-xs text-amber-300 mt-0.5">Bonus: {{ task.bonusBounty }}</div>
            </div>
          </div>

          <!-- Deliverable slots summary -->
          <div v-if="task.slots && task.slots.length > 0" class="mb-3">
            <div class="text-xs font-semibold text-[#72767d] mb-1.5">DELIVERABLE SLOTS</div>
            <div class="flex flex-wrap gap-2">
              <div v-for="(slot, idx) in task.slots" :key="idx"
                class="flex items-center gap-1.5 px-2.5 py-1 rounded text-xs border"
                :class="slot.uploaded ? 'bg-green-500/10 border-green-500/20 text-green-300' : 'bg-[#313338] border-[#3f4147] text-[#949ba4]'"
              >
                <i :class="slot.icon" class="text-[10px]"></i>
                <span>{{ slot.label }}</span>
                <i v-if="slot.uploaded" class="fas fa-check text-green-400 text-[10px]"></i>
                <i v-else class="fas fa-circle text-[#72767d] text-[8px]"></i>
              </div>
            </div>
          </div>

          <!-- Automated check results (if submitted) -->
          <div v-if="task.autoChecks && task.autoChecks.length > 0" class="mb-3">
            <div class="text-xs font-semibold text-[#72767d] mb-1.5">AUTOMATED CHECKS</div>
            <div class="flex flex-wrap gap-2">
              <span v-for="(check, idx) in task.autoChecks" :key="idx"
                class="px-2 py-0.5 rounded text-xs"
                :class="check.passed ? 'bg-green-500/15 text-green-300' : 'bg-red-500/15 text-red-300'"
              >
                <i :class="check.passed ? 'fas fa-check' : 'fas fa-times'" class="mr-1"></i>{{ check.label }}
              </span>
            </div>
          </div>

          <!-- Localization indicator -->
          <div v-if="task.hasLocalization" class="mb-3 flex items-center gap-2 text-xs text-sky-300">
            <i class="fas fa-globe"></i>
            <span>Task description available in {{ task.languages?.join(' & ') || 'EN & CN' }}</span>
          </div>

          <!-- Footer row -->
          <div class="flex items-center justify-between pt-3 border-t border-[#3f4147]">
            <div class="flex items-center gap-4 text-xs text-[#72767d]">
              <span><i class="fas fa-clock mr-1"></i>{{ task.deadline }}</span>
              <span><i class="fas fa-redo mr-1"></i>Attempt {{ task.attemptNum }} / {{ task.maxAttempts }}</span>
            </div>
            <div class="flex gap-2">
              <button v-if="task.status === 'in_progress'" class="px-3 py-1.5 bg-[#5865f2] text-white rounded text-xs font-semibold hover:bg-[#4752c4] transition">
                <i class="fas fa-upload mr-1"></i>Submit Work
              </button>
              <button v-if="task.status === 'locked'" class="px-3 py-1.5 bg-orange-500 text-white rounded text-xs font-semibold hover:bg-orange-600 transition">
                <i class="fas fa-redo mr-1"></i>Revise & Resubmit
              </button>
              <button v-if="task.status === 'rejected'" class="px-3 py-1.5 bg-red-500/20 text-red-300 rounded text-xs font-semibold hover:bg-red-500/30 transition">
                <i class="fas fa-redo mr-1"></i>Resubmit
              </button>
              <button class="px-3 py-1.5 bg-[#35373c] text-[#949ba4] rounded text-xs hover:bg-[#3f4147] transition">
                View Details
              </button>
            </div>
          </div>
        </div>

        <!-- Lock banner (if locked) -->
        <div v-if="task.status === 'locked'" class="px-4 py-2.5 bg-orange-500/15 border-t border-orange-500/30 flex items-center justify-between">
          <div class="flex items-center gap-2">
            <i class="fas fa-lock text-orange-400"></i>
            <span class="text-xs text-orange-300 font-semibold">Locked for your exclusive revision — free attempts during lock window</span>
          </div>
          <span class="font-mono text-orange-300 text-sm font-bold">{{ task.lockTimer || '47h 32m' }}</span>
        </div>
      </div>

      <!-- Empty state -->
      <div v-if="filteredTasks.length === 0" class="text-center py-12">
        <i class="fas fa-inbox text-3xl text-[#72767d] mb-3"></i>
        <p class="text-[#949ba4]">No tasks in this category</p>
      </div>
    </div>

    <!-- FSM Reference -->
    <div class="mt-8">
      <h3 class="text-lg font-semibold mb-4 text-[#f2f3f5]">Task Lifecycle (Creator View)</h3>
      <div class="grid grid-cols-3 md:grid-cols-6 gap-3">
        <div class="p-3 bg-[#35373c] rounded-lg text-center">
          <i class="fas fa-edit text-xl text-[#949ba4] mb-1"></i>
          <div class="font-semibold text-xs text-[#f2f3f5]">DRAFT</div>
          <p class="text-[10px] text-[#72767d] mt-0.5">Being written by mod</p>
        </div>
        <div class="p-3 bg-green-500/15 rounded-lg text-center">
          <i class="fas fa-play-circle text-xl text-green-400 mb-1"></i>
          <div class="font-semibold text-xs text-[#f2f3f5]">ACTIVE</div>
          <p class="text-[10px] text-[#72767d] mt-0.5">Open for attempts</p>
        </div>
        <div class="p-3 bg-orange-500/15 rounded-lg text-center">
          <i class="fas fa-lock text-xl text-orange-400 mb-1"></i>
          <div class="font-semibold text-xs text-[#f2f3f5]">LOCKED</div>
          <p class="text-[10px] text-[#72767d] mt-0.5">48h exclusive revision</p>
        </div>
        <div class="p-3 bg-blue-500/15 rounded-lg text-center">
          <i class="fas fa-check-circle text-xl text-blue-400 mb-1"></i>
          <div class="font-semibold text-xs text-[#f2f3f5]">APPROVED</div>
          <p class="text-[10px] text-[#72767d] mt-0.5">Winner chosen</p>
        </div>
        <div class="p-3 bg-yellow-500/15 rounded-lg text-center">
          <i class="fas fa-dollar-sign text-xl text-yellow-400 mb-1"></i>
          <div class="font-semibold text-xs text-[#f2f3f5]">PAID</div>
          <p class="text-[10px] text-[#72767d] mt-0.5">Bounty processed</p>
        </div>
        <div class="p-3 bg-[#35373c] rounded-lg text-center">
          <i class="fas fa-archive text-xl text-[#949ba4] mb-1"></i>
          <div class="font-semibold text-xs text-[#f2f3f5]">ARCHIVED</div>
          <p class="text-[10px] text-[#72767d] mt-0.5">Terminal / cancelled</p>
        </div>
      </div>
      <div class="mt-3 p-3 bg-[#1e1f22] rounded-lg border border-[#3f4147]">
        <p class="text-xs text-[#949ba4]">
          <strong class="text-[#dbdee1]">Note:</strong> Tasks follow the full FSM: Draft → Active → Locked → Approved → Paid → Archived.
          A mod can pull a task back to Draft for editing. When locked, the selected creator gets 48h of exclusive free revision attempts.
          See the <strong>State Machine</strong> page for the complete interactive FSM diagram.
        </p>
      </div>
    </div>
  </SectionCard>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import SectionCard from '../components/ui/SectionCard.vue';

type TaskStatus = 'all' | 'in_progress' | 'submitted' | 'locked' | 'approved' | 'paid' | 'rejected';

const activeTab = ref<TaskStatus>('all');

const statusTabs = [
  { value: 'all' as TaskStatus, label: 'All', icon: 'fas fa-th-list', activeClass: 'bg-[#5865f2] text-white' },
  { value: 'in_progress' as TaskStatus, label: 'In Progress', icon: 'fas fa-spinner', activeClass: 'bg-blue-500/20 text-blue-300' },
  { value: 'submitted' as TaskStatus, label: 'Under Review', icon: 'fas fa-eye', activeClass: 'bg-yellow-500/20 text-yellow-300' },
  { value: 'locked' as TaskStatus, label: 'Locked (Revising)', icon: 'fas fa-lock', activeClass: 'bg-orange-500/20 text-orange-300' },
  { value: 'approved' as TaskStatus, label: 'Approved', icon: 'fas fa-check-circle', activeClass: 'bg-green-500/20 text-green-300' },
  { value: 'paid' as TaskStatus, label: 'Paid', icon: 'fas fa-coins', activeClass: 'bg-emerald-500/20 text-emerald-300' },
  { value: 'rejected' as TaskStatus, label: 'Rejected', icon: 'fas fa-times-circle', activeClass: 'bg-red-500/20 text-red-300' },
];

interface TaskSlot {
  label: string;
  icon: string;
  uploaded: boolean;
}

interface AutoCheck {
  label: string;
  passed: boolean;
}

interface MyTask {
  id: number;
  title: string;
  description: string;
  channel: string;
  channelClass: string;
  status: TaskStatus;
  bounty: string;
  bountyAlt?: string;
  tieredPayout: boolean;
  bonusBounty?: string;
  deadline: string;
  attemptNum: number;
  maxAttempts: number;
  hasLocalization: boolean;
  languages?: string[];
  slots?: TaskSlot[];
  autoChecks?: AutoCheck[];
  lockTimer?: string;
}

const myTasks = ref<MyTask[]>([
  {
    id: 1,
    title: 'Voice Recording #42 — English Narration',
    description: 'Record a 2-minute narration for an educational video. See attached script and reference audio.',
    channel: '#voiceover-basic',
    channelClass: 'bg-blue-500/20 text-blue-300',
    status: 'in_progress',
    bounty: '$25.00',
    bountyAlt: '¥178.00',
    tieredPayout: true,
    bonusBounty: '$35.00',
    deadline: '2 days left',
    attemptNum: 1,
    maxAttempts: 3,
    hasLocalization: true,
    languages: ['EN', 'CN'],
    slots: [
      { label: 'Audio File (MP3)', icon: 'fas fa-file-audio', uploaded: false },
    ],
  },
  {
    id: 2,
    title: 'Product Demo Acting #15',
    description: 'Act in a 60-second product demo. Multiple deliverables: raw video + edited final cut.',
    channel: '#video-acting',
    channelClass: 'bg-purple-500/20 text-purple-300',
    status: 'in_progress',
    bounty: '$45.00',
    bountyAlt: '¥320.00',
    tieredPayout: true,
    bonusBounty: '$60.00',
    deadline: '5 days left',
    attemptNum: 1,
    maxAttempts: 2,
    hasLocalization: true,
    languages: ['EN', 'CN'],
    slots: [
      { label: 'Raw Video (MP4)', icon: 'fas fa-video', uploaded: true },
      { label: 'Edited Final (MP4)', icon: 'fas fa-film', uploaded: false },
    ],
  },
  {
    id: 3,
    title: 'Voice Recording #40 — Tutorial',
    description: 'Record tutorial narration with clear instructions. Attached: script + reference tone.',
    channel: '#voiceover-basic',
    channelClass: 'bg-blue-500/20 text-blue-300',
    status: 'submitted',
    bounty: '$20.00',
    bountyAlt: '¥142.00',
    tieredPayout: false,
    deadline: 'Submitted 1d ago',
    attemptNum: 2,
    maxAttempts: 3,
    hasLocalization: true,
    languages: ['EN', 'CN'],
    slots: [
      { label: 'Audio File (MP3)', icon: 'fas fa-file-audio', uploaded: true },
    ],
    autoChecks: [
      { label: 'Format: MP3', passed: true },
      { label: 'Sample rate ≥ 44.1kHz', passed: true },
      { label: 'Duration 25-35s', passed: true },
      { label: 'File size ≤ 50MB', passed: true },
    ],
  },
  {
    id: 4,
    title: 'Illustration Batch #8 — 2 Words',
    description: 'Illustrate 2 vocabulary words. 1 image per word, PNG format, specific resolution required.',
    channel: '#illustration',
    channelClass: 'bg-pink-500/20 text-pink-300',
    status: 'locked',
    bounty: '$30.00',
    bountyAlt: '¥213.00',
    tieredPayout: true,
    bonusBounty: '$45.00',
    deadline: 'Lock expires in 47h',
    attemptNum: 2,
    maxAttempts: 3,
    hasLocalization: true,
    languages: ['EN', 'CN'],
    slots: [
      { label: 'Word 1 Image (PNG)', icon: 'fas fa-image', uploaded: true },
      { label: 'Word 2 Image (PNG)', icon: 'fas fa-image', uploaded: true },
    ],
    autoChecks: [
      { label: 'Resolution ≥ 1080px', passed: true },
      { label: 'Aspect 1:1 or 4:3', passed: true },
      { label: 'File size ≤ 10MB', passed: false },
    ],
    lockTimer: '47h 32m',
  },
  {
    id: 5,
    title: 'UI Strings EN→CN Batch #12',
    description: 'Translate 200 UI strings from English to Simplified Chinese. Keep placeholders unchanged.',
    channel: '#translation',
    channelClass: 'bg-green-500/20 text-green-300',
    status: 'approved',
    bounty: '$30.00',
    bountyAlt: '¥213.00',
    tieredPayout: true,
    bonusBounty: '$40.00',
    deadline: 'Approved 2d ago',
    attemptNum: 1,
    maxAttempts: 3,
    hasLocalization: true,
    languages: ['EN', 'CN'],
    slots: [
      { label: 'Translation (Text)', icon: 'fas fa-keyboard', uploaded: true },
    ],
    autoChecks: [
      { label: 'Encoding: UTF-8', passed: true },
      { label: 'Placeholders intact', passed: true },
    ],
  },
  {
    id: 6,
    title: 'Voice Recording #38 — Walkthrough',
    description: 'App walkthrough narration — completed and paid.',
    channel: '#voiceover-basic',
    channelClass: 'bg-blue-500/20 text-blue-300',
    status: 'paid',
    bounty: '$22.00',
    bountyAlt: '¥156.00',
    tieredPayout: false,
    deadline: 'Paid 5d ago',
    attemptNum: 1,
    maxAttempts: 3,
    hasLocalization: false,
    slots: [
      { label: 'Audio File (MP3)', icon: 'fas fa-file-audio', uploaded: true },
    ],
  },
  {
    id: 7,
    title: 'Video Edit #22 — Promo Clip',
    description: 'Edit a 30s promo clip from provided raw footage + music. Rejected: audio sync issue.',
    channel: '#video-acting',
    channelClass: 'bg-purple-500/20 text-purple-300',
    status: 'rejected',
    bounty: '$35.00',
    bountyAlt: '¥249.00',
    tieredPayout: false,
    deadline: 'Rejected 1d ago',
    attemptNum: 1,
    maxAttempts: 3,
    hasLocalization: true,
    languages: ['EN', 'CN'],
    slots: [
      { label: 'Source Video 1 (MP4)', icon: 'fas fa-video', uploaded: true },
      { label: 'Source Music (MP3)', icon: 'fas fa-music', uploaded: true },
      { label: 'Final Edit (MP4)', icon: 'fas fa-film', uploaded: true },
    ],
    autoChecks: [
      { label: 'Duration 25-35s', passed: true },
      { label: 'Resolution ≥ 1080p', passed: true },
      { label: 'Audio sync', passed: false },
    ],
  },
]);

const countByStatus = (status: TaskStatus) => {
  if (status === 'all') return myTasks.value.length;
  return myTasks.value.filter(t => t.status === status).length;
};

const filteredTasks = computed(() => {
  if (activeTab.value === 'all') return myTasks.value;
  return myTasks.value.filter(t => t.status === activeTab.value);
});

const statusBadgeClass = (status: TaskStatus) => {
  switch (status) {
    case 'in_progress': return 'bg-blue-500/20 text-blue-300';
    case 'submitted': return 'bg-yellow-500/20 text-yellow-300';
    case 'locked': return 'bg-orange-500/20 text-orange-300';
    case 'approved': return 'bg-green-500/20 text-green-300';
    case 'paid': return 'bg-emerald-500/20 text-emerald-300';
    case 'rejected': return 'bg-red-500/20 text-red-300';
    default: return 'bg-[#35373c] text-[#949ba4]';
  }
};

const statusLabel = (status: TaskStatus) => {
  switch (status) {
    case 'in_progress': return 'IN PROGRESS';
    case 'submitted': return 'UNDER REVIEW';
    case 'locked': return 'LOCKED (REVISING)';
    case 'approved': return 'APPROVED';
    case 'paid': return 'PAID';
    case 'rejected': return 'REJECTED';
    default: return status.toUpperCase();
  }
};
</script>
