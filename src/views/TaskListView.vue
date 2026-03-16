<template>
  <SectionCard>
    <template #title>Task List (For Creators)</template>
    <template #subtitle>Browse available tasks across channels. Tasks show localized descriptions, tiered payouts, and template-driven deliverable slots.</template>

    <!-- Controls Bar -->
    <div class="tl-controls">
      <div class="tl-search">
        <i class="fas fa-search tl-search-icon"></i>
        <input type="text" v-model="searchQuery" placeholder="Search tasks..." class="tl-search-input" />
      </div>
      <select v-model="channelFilter" class="tl-select">
        <option value="">All Channels</option>
        <option value="VOICEOVER">#voiceover-basic</option>
        <option value="VIDEO">#video-acting</option>
        <option value="TRANSLATION">#translation</option>
      </select>
      <select v-model="sortBy" class="tl-select">
        <option value="newest">Sort: Newest</option>
        <option value="pay">Sort: Highest Pay</option>
        <option value="deadline">Sort: Deadline</option>
      </select>
      <div class="tl-toggle">
        <button :class="{ active: showOnlyAvailable }" @click="showOnlyAvailable = true">Show Available</button>
        <button :class="{ active: !showOnlyAvailable }" @click="showOnlyAvailable = false">Show All</button>
      </div>
    </div>

    <!-- Stats summary -->
    <div class="tl-stats">
      <span class="tl-stat available"><i class="fas fa-circle text-[10px] mr-1"></i>{{ tasks.filter(t => t.status === 'available').length }} available</span>
      <span class="tl-stat in-progress"><i class="fas fa-clock text-[10px] mr-1"></i>{{ tasks.filter(t => t.status === 'in_progress').length }} in progress</span>
      <span class="tl-stat review"><i class="fas fa-eye text-[10px] mr-1"></i>{{ tasks.filter(t => t.status === 'under_review').length }} under review</span>
      <span class="tl-stat done"><i class="fas fa-check text-[10px] mr-1"></i>{{ tasks.filter(t => t.status === 'done').length }} done</span>
    </div>

    <!-- Task rows -->
    <div class="tl-list">
      <div v-for="task in filteredTasks" :key="task.id" class="tl-row" :class="task.status">
        <div class="tl-row-left">
          <i class="fas tl-status-icon" :class="statusIcon(task.status)"></i>
          <div class="tl-row-info">
            <div class="tl-row-title">
              {{ task.title }}
              <span class="tl-channel-tag" :class="task.channelClass">{{ task.channel }}</span>
              <span v-if="task.tiered" class="tl-tier-tag">TIERED</span>
              <span v-if="task.hasLocalization" class="tl-lang-tag"><i class="fas fa-globe"></i> EN/CN</span>
            </div>
            <div class="tl-row-meta">
              {{ task.description }}
            </div>
            <div v-if="task.slots" class="tl-row-slots">
              <span v-for="(slot, si) in task.slots" :key="si" class="tl-slot-chip">
                <i :class="slot.icon" class="text-[10px]"></i> {{ slot.label }}
              </span>
            </div>
          </div>
        </div>
        <div class="tl-row-right">
          <span class="tl-deadline"><i class="fas fa-clock mr-1"></i>{{ task.deadline }}</span>
          <div class="tl-bounty-col">
            <span class="tl-bounty">{{ task.pay }}</span>
            <span v-if="task.payAlt" class="tl-bounty-alt">{{ task.payAlt }}</span>
            <span v-if="task.bonusPay" class="tl-bounty-bonus">Bonus: {{ task.bonusPay }}</span>
          </div>
          <button v-if="task.status === 'available'" class="tl-action-btn submit">Submit Attempt</button>
          <button v-else-if="task.status === 'in_progress'" class="tl-action-btn continue">Continue</button>
          <span v-else-if="task.status === 'under_review'" class="tl-status-badge review">Under Review</span>
          <span v-else-if="task.status === 'locked'" class="tl-status-badge locked">Locked (Revising)</span>
          <span v-else class="tl-status-badge done">Done</span>
        </div>
      </div>
      <div v-if="filteredTasks.length === 0" class="tl-empty">
        <i class="fas fa-inbox text-2xl mb-2 text-[#72767d]"></i>
        <span>No tasks match your filters</span>
      </div>
    </div>
  </SectionCard>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import SectionCard from '../components/ui/SectionCard.vue';

const searchQuery = ref('');
const channelFilter = ref('');
const sortBy = ref('newest');
const showOnlyAvailable = ref(true);

const tasks = ref([
  { id: 1, channel: 'VOICEOVER', title: 'Voice Recording #42 — English Narration', description: 'Record a 2-minute narration for an educational video', pay: '$25.00', payAlt: '¥178.00', bonusPay: '$35.00', tiered: true, hasLocalization: true, deadline: '2 days left', status: 'available', channelClass: 'ch-voiceover', slots: [{ label: 'Audio (MP3)', icon: 'fas fa-file-audio' }] },
  { id: 2, channel: 'VOICEOVER', title: 'Voice Recording #43 — Product Demo', description: 'Record a product demo voiceover with upbeat tone', pay: '$30.00', payAlt: '¥213.00', bonusPay: null, tiered: false, hasLocalization: true, deadline: '3 days left', status: 'available', channelClass: 'ch-voiceover', slots: [{ label: 'Audio (MP3)', icon: 'fas fa-file-audio' }] },
  { id: 3, channel: 'VIDEO', title: 'Product Demo Acting #15', description: 'Act in a 60-second product demo. Multiple deliverables: raw + edited.', pay: '$45.00', payAlt: '¥320.00', bonusPay: '$60.00', tiered: true, hasLocalization: true, deadline: '5 days left', status: 'available', channelClass: 'ch-video', slots: [{ label: 'Raw Video (MP4)', icon: 'fas fa-video' }, { label: 'Edited Final (MP4)', icon: 'fas fa-film' }] },
  { id: 4, channel: 'TRANSLATION', title: 'UI Strings EN→CN Batch #12', description: 'Translate 200 UI strings from English to Simplified Chinese', pay: '$30.00', payAlt: '¥213.00', bonusPay: '$40.00', tiered: true, hasLocalization: true, deadline: '3 days left', status: 'available', channelClass: 'ch-translation', slots: [{ label: 'Text', icon: 'fas fa-keyboard' }] },
  { id: 5, channel: 'VOICEOVER', title: 'Voice Recording #40 — Tutorial', description: 'Record tutorial narration with clear instructions', pay: '$20.00', payAlt: '¥142.00', bonusPay: null, tiered: false, hasLocalization: true, deadline: '1 day left', status: 'in_progress', channelClass: 'ch-voiceover', slots: [{ label: 'Audio (MP3)', icon: 'fas fa-file-audio' }] },
  { id: 6, channel: 'VIDEO', title: 'Promo Video Edit #22', description: 'Edit a 30s promo clip from raw footage + music', pay: '$45.00', payAlt: '¥320.00', bonusPay: '$60.00', tiered: true, hasLocalization: true, deadline: 'Due today', status: 'in_progress', channelClass: 'ch-video', slots: [{ label: 'Final Video (MP4)', icon: 'fas fa-film' }, { label: 'Thumbnail (PNG)', icon: 'fas fa-image' }] },
  { id: 7, channel: 'TRANSLATION', title: 'Translation Batch #11', description: 'Translate marketing copy EN→JP', pay: '$28.00', payAlt: '¥199.00', bonusPay: null, tiered: false, hasLocalization: true, deadline: 'Submitted', status: 'under_review', channelClass: 'ch-translation', slots: [{ label: 'Text', icon: 'fas fa-keyboard' }] },
  { id: 8, channel: 'VOICEOVER', title: 'Voice Recording #38', description: 'Completed narration for training module', pay: '$22.00', payAlt: '¥156.00', bonusPay: null, tiered: false, hasLocalization: false, deadline: 'Completed', status: 'done', channelClass: 'ch-voiceover', slots: [{ label: 'Audio (MP3)', icon: 'fas fa-file-audio' }] },
  { id: 9, channel: 'VOICEOVER', title: 'Illustration Batch #8 — 2 Words', description: 'Illustrate 2 vocabulary words, 1 image per word', pay: '$30.00', payAlt: '¥213.00', bonusPay: '$45.00', tiered: true, hasLocalization: true, deadline: 'Lock: 47h left', status: 'locked', channelClass: 'ch-voiceover', slots: [{ label: 'Image 1 (PNG)', icon: 'fas fa-image' }, { label: 'Image 2 (PNG)', icon: 'fas fa-image' }] },
]);

const statusIcon = (status: string) => {
  switch (status) {
    case 'available': return 'fa-circle';
    case 'in_progress': return 'fa-clock';
    case 'under_review': return 'fa-eye';
    case 'done': return 'fa-check-circle';
    default: return 'fa-circle';
  }
};

const filteredTasks = computed(() => {
  let result = tasks.value;
  if (showOnlyAvailable.value) {
    result = result.filter(t => t.status === 'available');
  }
  if (channelFilter.value) {
    result = result.filter(t => t.channel === channelFilter.value);
  }
  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase();
    result = result.filter(t => t.title.toLowerCase().includes(q) || t.description.toLowerCase().includes(q));
  }
  return result;
});
</script>

<style scoped>
.tl-controls {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  flex-wrap: wrap;
}
.tl-search {
  flex: 1;
  min-width: 180px;
  position: relative;
}
.tl-search-icon {
  position: absolute;
  left: 10px;
  top: 50%;
  transform: translateY(-50%);
  color: #72767d;
  font-size: 13px;
}
.tl-search-input {
  width: 100%;
  padding: 7px 10px 7px 32px;
  border: 1px solid #3f4147;
  background: #1e1f22;
  color: #f2f3f5;
  border-radius: 6px;
  font-size: 13px;
  outline: none;
}
.tl-search-input:focus {
  border-color: #5865f2;
}
.tl-search-input::placeholder {
  color: #72767d;
}
.tl-select {
  padding: 7px 10px;
  border: 1px solid #3f4147;
  background: #1e1f22;
  color: #f2f3f5;
  border-radius: 6px;
  font-size: 13px;
  outline: none;
}
.tl-toggle {
  display: flex;
  gap: 2px;
  padding: 3px;
  background: #1e1f22;
  border-radius: 6px;
  border: 1px solid #3f4147;
}
.tl-toggle button {
  padding: 4px 14px;
  border: none;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  background: transparent;
  color: #949ba4;
  transition: all 0.15s;
}
.tl-toggle button.active {
  background: #5865f2;
  color: white;
}
.tl-toggle button:not(.active):hover {
  background: #35373c;
  color: #dbdee1;
}

.tl-stats {
  display: flex;
  gap: 16px;
  margin-bottom: 12px;
  padding: 8px 12px;
  background: #1e1f22;
  border-radius: 6px;
  font-size: 12px;
}
.tl-stat {
  display: flex;
  align-items: center;
  font-weight: 500;
}
.tl-stat.available { color: #57f287; }
.tl-stat.in-progress { color: #faa61a; }
.tl-stat.review { color: #5865f2; }
.tl-stat.done { color: #949ba4; }

.tl-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.tl-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 14px;
  background: #2b2d31;
  border-radius: 6px;
  transition: background 0.15s;
}
.tl-row:hover {
  background: #35373c;
}
.tl-row-left {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  flex: 1;
}
.tl-status-icon {
  font-size: 14px;
  flex-shrink: 0;
  width: 16px;
  text-align: center;
}
.tl-row.available .tl-status-icon { color: #57f287; }
.tl-row.in_progress .tl-status-icon { color: #faa61a; }
.tl-row.under_review .tl-status-icon { color: #5865f2; }
.tl-row.done .tl-status-icon { color: #949ba4; }

.tl-row-info {
  min-width: 0;
}
.tl-row-title {
  color: #f2f3f5;
  font-size: 14px;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 8px;
}
.tl-row-meta {
  color: #949ba4;
  font-size: 12px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.tl-channel-tag {
  font-size: 9px;
  font-weight: 700;
  padding: 1px 6px;
  border-radius: 3px;
  text-transform: uppercase;
  flex-shrink: 0;
}
.ch-voiceover { background: rgba(52, 152, 219, 0.2); color: #3498db; }
.ch-video { background: rgba(155, 89, 182, 0.2); color: #9b59b6; }
.ch-translation { background: rgba(243, 156, 18, 0.2); color: #f39c12; }

.tl-row-right {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
  margin-left: 12px;
}
.tl-deadline {
  color: #72767d;
  font-size: 12px;
  white-space: nowrap;
}
.tl-bounty {
  color: #57f287;
  font-weight: 700;
  font-size: 14px;
  white-space: nowrap;
}
.tl-action-btn {
  border: none;
  padding: 5px 16px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
}
.tl-action-btn.submit {
  background: #57f287;
  color: #1e1f22;
}
.tl-action-btn.submit:hover {
  background: #45d66e;
}
.tl-action-btn.continue {
  background: #faa61a;
  color: #1e1f22;
}
.tl-action-btn.continue:hover {
  background: #e89a15;
}
.tl-status-badge {
  font-size: 11px;
  padding: 3px 10px;
  border-radius: 4px;
  font-weight: 600;
  white-space: nowrap;
}
.tl-status-badge.review {
  background: rgba(88, 101, 242, 0.15);
  color: #5865f2;
}
.tl-status-badge.done {
  background: rgba(149, 155, 164, 0.15);
  color: #949ba4;
}
.tl-status-badge.locked {
  background: rgba(243, 156, 18, 0.15);
  color: #f39c12;
}
.tl-tier-tag {
  font-size: 9px;
  font-weight: 700;
  padding: 1px 6px;
  border-radius: 3px;
  background: rgba(245, 158, 11, 0.2);
  color: #f59e0b;
  flex-shrink: 0;
}
.tl-lang-tag {
  font-size: 9px;
  font-weight: 600;
  padding: 1px 6px;
  border-radius: 3px;
  background: rgba(56, 189, 248, 0.15);
  color: #38bdf8;
  flex-shrink: 0;
}
.tl-row-slots {
  display: flex;
  gap: 6px;
  margin-top: 3px;
  flex-wrap: wrap;
}
.tl-slot-chip {
  font-size: 10px;
  font-weight: 500;
  padding: 1px 8px;
  border-radius: 3px;
  background: rgba(88, 101, 242, 0.1);
  color: #949ba4;
  border: 1px solid #3f4147;
}
.tl-bounty-col {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0;
}
.tl-bounty-alt {
  color: #72767d;
  font-size: 10px;
  white-space: nowrap;
}
.tl-bounty-bonus {
  color: #f59e0b;
  font-size: 10px;
  font-weight: 600;
  white-space: nowrap;
}
.tl-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px;
  color: #949ba4;
  font-size: 14px;
}
</style>
