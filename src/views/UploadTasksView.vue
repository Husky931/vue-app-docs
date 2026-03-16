<template>
  <SectionCard>
    <template #title>Task Submission</template>
    <template #subtitle>Creator-facing submission interface. View task details, see who else is attempting, track your own attempts, and submit work.</template>

    <!-- ===== Task Info Header ===== -->
    <div class="tu-task-header">
      <div class="tu-task-header-top">
        <div class="tu-task-tags">
          <span class="tu-tag channel">VOICEOVER</span>
          <span class="tu-tag status open">OPEN</span>
          <span class="tu-tag tiered">TIERED</span>
        </div>
        <div class="tu-bounty-group">
          <div class="tu-bounty-pill">
            <i class="fas fa-coins mr-1"></i>${{ task.bounty.toFixed(2) }}
          </div>
          <div class="tu-bounty-bonus">Bonus: ${{ task.bonusBounty.toFixed(2) }}</div>
        </div>
      </div>

      <!-- Localization toggle -->
      <div class="tu-lang-toggle">
        <i class="fas fa-globe text-sky-400 text-sm"></i>
        <button
          class="tu-lang-btn"
          :class="{ active: descLang === 'en' }"
          @click="descLang = 'en'"
        >English</button>
        <button
          class="tu-lang-btn"
          :class="{ active: descLang === 'cn' }"
          @click="descLang = 'cn'"
        >中文</button>
      </div>

      <h2 class="tu-task-title">
        {{ descLang === 'en' ? task.title : task.titleCn }}
      </h2>
      <p class="tu-task-desc">
        {{ descLang === 'en' ? task.description : task.descriptionCn }}
      </p>

      <!-- Task meta stats -->
      <div class="tu-meta-row">
        <div class="tu-meta-item">
          <i class="fas fa-clock"></i>
          <span>{{ task.deadline }}</span>
        </div>
        <div class="tu-meta-item">
          <i class="fas fa-users"></i>
          <span>{{ othersAttempting.length }} others attempting</span>
        </div>
        <div class="tu-meta-item" :class="attemptsLeftClass">
          <i class="fas fa-redo"></i>
          <span>{{ attemptsLeft }} attempt{{ attemptsLeft !== 1 ? 's' : '' }} remaining (you)</span>
        </div>
        <div class="tu-meta-item">
          <i class="fas fa-hashtag"></i>
          <span>{{ task.channel }}</span>
        </div>
      </div>
    </div>

    <!-- ===== Requirements ===== -->
    <div class="tu-section">
      <h3 class="tu-section-heading"><i class="fas fa-clipboard-list mr-2"></i>Requirements</h3>
      <div class="tu-requirements">
        <div v-for="(req, i) in task.requirements" :key="i" class="tu-req-item">
          <i class="fas fa-check-circle tu-req-icon"></i>
          <span>{{ req }}</span>
        </div>
      </div>
    </div>

    <!-- ===== Attachments ===== -->
    <div class="tu-section">
      <h3 class="tu-section-heading"><i class="fas fa-paperclip mr-2"></i>Attachments</h3>
      <div class="tu-attachments">
        <div class="tu-attachment-item">
          <i class="fas fa-file-alt text-blue-400"></i> script_v2.md
        </div>
        <div class="tu-attachment-item">
          <i class="fas fa-file-audio text-green-400"></i> reference_tone.mp3
        </div>
      </div>
    </div>

    <!-- ===== Others Attempting (pending only — no disapprovals visible) ===== -->
    <div class="tu-section">
      <h3 class="tu-section-heading">
        <i class="fas fa-users mr-2"></i>Others Currently Attempting
        <span class="tu-count-badge">{{ othersAttempting.length }}</span>
      </h3>

      <div class="tu-privacy-note" style="margin-bottom: 8px;">
        <i class="fas fa-info-circle mr-1"></i>
        You can only see attempts that are pending review. Rejected attempts are not shown to other creators.
      </div>

      <div v-if="othersAttempting.length === 0" class="tu-empty-state">
        <i class="fas fa-inbox"></i>
        <span>No other creators are currently attempting this task.</span>
      </div>

      <div v-else class="tu-others-list">
        <div v-for="other in othersAttempting" :key="other.id" class="tu-other-attempt">
          <div class="tu-other-avatar" :style="{ background: other.color }">
            {{ other.initials }}
          </div>
          <div class="tu-other-info">
            <div class="tu-other-name">{{ other.name }}</div>
            <div class="tu-other-meta">
              <span>Submitted {{ other.submittedAt }}</span>
              <span class="tu-other-sep">·</span>
              <span>{{ other.fileName }}</span>
            </div>
          </div>
          <span class="tu-other-status">
            <i class="fas fa-hourglass-half mr-1"></i>Pending Review
          </span>
        </div>
      </div>
    </div>

    <!-- ===== Your Previous Attempts ===== -->
    <div class="tu-section">
      <h3 class="tu-section-heading">
        <i class="fas fa-history mr-2"></i>Your Previous Attempts
        <span class="tu-count-badge">{{ myAttempts.length }}</span>
      </h3>

      <div v-if="myAttempts.length === 0" class="tu-empty-state">
        <i class="fas fa-inbox"></i>
        <span>No previous attempts. This will be your first submission.</span>
      </div>

      <div v-else class="tu-attempts-list">
        <div v-for="attempt in myAttempts" :key="attempt.id" class="tu-attempt" :class="attempt.status">
          <div class="tu-attempt-header">
            <div class="tu-attempt-left">
              <span class="tu-attempt-label">#{{ attempt.id }}</span>
              <span class="tu-attempt-date">{{ attempt.date }}</span>
            </div>
            <span class="tu-attempt-status" :class="attempt.status">
              <i class="fas" :class="statusIcon(attempt.status)"></i>
              {{ statusText(attempt.status) }}
            </span>
          </div>
          <div class="tu-attempt-file">
            <i class="fas fa-file-audio mr-2"></i>{{ attempt.fileName }}
          </div>
          <!-- Rejection reason -->
          <div v-if="attempt.status === 'rejected'" class="tu-rejection">
            <div class="tu-rejection-header">
              <i class="fas fa-times-circle mr-1"></i>Reason for rejection:
            </div>
            <div class="tu-rejection-reason">{{ attempt.rejectionReason }}</div>
            <div v-if="attempt.reviewerNote" class="tu-reviewer-note">
              <i class="fas fa-user-shield mr-1"></i>
              <strong>Mod note:</strong> {{ attempt.reviewerNote }}
            </div>
          </div>
          <!-- Pending notice -->
          <div v-if="attempt.status === 'pending'" class="tu-pending-notice">
            <i class="fas fa-hourglass-half mr-1"></i>This attempt is currently under review. You'll be notified when a mod reviews it.
          </div>
        </div>
      </div>

      <div class="tu-privacy-note">
        <i class="fas fa-eye-slash mr-1"></i>Only you and moderators can see your rejection details. Other creators cannot see your submissions.
      </div>
    </div>

    <!-- ===== Submit New Attempt ===== -->
    <div class="tu-section">
      <h3 class="tu-section-heading"><i class="fas fa-upload mr-2"></i>Submit New Attempt</h3>

      <!-- Remaining attempts warning -->
      <div v-if="attemptsLeft <= 1 && attemptsLeft > 0" class="tu-warning">
        <i class="fas fa-exclamation-triangle mr-2"></i>
        This is your <strong>last attempt</strong>. Make sure your submission meets all requirements.
      </div>
      <div v-if="attemptsLeft === 0" class="tu-error-box">
        <i class="fas fa-ban mr-2"></i>
        You have <strong>no attempts remaining</strong> for this task. Contact a moderator if you believe this is an error.
      </div>
      <div v-if="hasPendingAttempt" class="tu-info-box">
        <i class="fas fa-info-circle mr-2"></i>
        You already have an attempt under review. You can still submit a new one, but the previous submission will remain in the queue.
      </div>

      <div :class="{ 'tu-disabled': attemptsLeft === 0 }">
        <!-- Attempts gauge -->
        <div class="tu-gauge">
          <div class="tu-gauge-label">Attempts used</div>
          <div class="tu-gauge-bar">
            <div class="tu-gauge-fill" :style="{ width: gaugePercent + '%' }" :class="gaugeClass"></div>
          </div>
          <div class="tu-gauge-text">{{ task.maxAttempts - attemptsLeft }} / {{ task.maxAttempts }}</div>
        </div>

        <!-- Task type toggle -->
        <div class="tu-type-toggle">
          <button
            class="tu-type-btn"
            :class="{ active: taskType === 'upload' }"
            @click="taskType = 'upload'"
          ><i class="fas fa-cloud-upload-alt mr-1.5"></i>Upload Task</button>
          <button
            class="tu-type-btn"
            :class="{ active: taskType === 'text' }"
            @click="taskType = 'text'"
          ><i class="fas fa-keyboard mr-1.5"></i>Text Task</button>
          <button
            class="tu-type-btn"
            :class="{ active: taskType === 'multi' }"
            @click="taskType = 'multi'"
          ><i class="fas fa-th-list mr-1.5"></i>Multi-Slot Task</button>
        </div>

        <!-- Self-Checklist (non-interactive guidance) -->
        <div class="tu-checklist">
          <span class="tu-checklist-title">Self-Checklist (guidance):</span>
          <p class="tu-checklist-hint">Verify these before submitting — this is guidance only, no need to click.</p>
          <ul class="tu-checklist-items">
            <li v-for="(item, i) in currentChecklist" :key="i">• {{ item }}</li>
          </ul>
        </div>

        <!-- ========== UPLOAD TASK (single file) ========== -->
        <template v-if="taskType === 'upload'">
          <div class="tu-submission-card">
            <h5 class="tu-slot-title">Deliverable Slot: Audio File</h5>
            <div class="tu-upload-zone">
              <i class="fas fa-cloud-upload-alt text-3xl text-[#72767d] mb-3"></i>
              <p class="text-sm font-medium text-[#949ba4]">Drag & drop your file here</p>
              <p class="text-xs text-[#72767d] mt-1">MP3 up to 50MB</p>
            </div>

            <!-- Uploaded File Preview -->
            <div class="tu-file-preview">
              <div class="flex items-center space-x-2">
                <i class="fas fa-file-audio text-green-400"></i>
                <span class="text-sm font-medium text-[#f2f3f5]">recording_final.mp3</span>
                <span class="text-xs text-[#72767d]">2.4 MB</span>
              </div>
              <button class="text-red-400 hover:text-red-600"><i class="fas fa-times"></i></button>
            </div>

            <!-- Automated Checks -->
            <div class="tu-auto-checks">
              <div class="tu-auto-checks-title">AUTOMATED CHECKS (template-defined)</div>
              <div class="space-y-1.5">
                <div class="flex items-center gap-2 text-xs">
                  <i class="fas fa-check-circle text-green-400"></i>
                  <span class="text-green-300">Format: MP3</span>
                </div>
                <div class="flex items-center gap-2 text-xs">
                  <i class="fas fa-check-circle text-green-400"></i>
                  <span class="text-green-300">Sample rate: 44.1kHz</span>
                </div>
                <div class="flex items-center gap-2 text-xs">
                  <i class="fas fa-check-circle text-green-400"></i>
                  <span class="text-green-300">Duration: 31s (within 25-35s range)</span>
                </div>
                <div class="flex items-center gap-2 text-xs">
                  <i class="fas fa-check-circle text-green-400"></i>
                  <span class="text-green-300">File size: 2.4MB (under 50MB)</span>
                </div>
              </div>
              <p class="text-[10px] text-[#72767d] mt-2">Checks run automatically on upload. All must pass before submission.</p>
            </div>
          </div>
        </template>

        <!-- ========== TEXT TASK ========== -->
        <template v-else-if="taskType === 'text'">
          <div class="tu-submission-card">
            <h5 class="tu-slot-title">Deliverable Slot: Text Translations</h5>

            <div v-for="(field, idx) in textFields" :key="idx" class="tu-text-field">
              <div>
                <div class="text-xs font-semibold text-[#72767d] mb-1">SOURCE #{{ idx + 1 }}</div>
                <div class="text-sm text-[#dbdee1]">{{ field.source }}</div>
              </div>
              <div>
                <div class="text-xs font-semibold text-[#72767d] mb-1">YOUR TRANSLATION</div>
                <input
                  type="text"
                  v-model="field.answer"
                  class="tu-text-input"
                  :placeholder="field.placeholder"
                />
              </div>
            </div>

            <!-- Automated Checks (text) -->
            <div class="tu-auto-checks">
              <div class="tu-auto-checks-title">AUTOMATED CHECKS</div>
              <div class="space-y-1.5">
                <div class="flex items-center gap-2 text-xs">
                  <i class="fas fa-check-circle text-green-400"></i>
                  <span class="text-green-300">Encoding: UTF-8</span>
                </div>
                <div class="flex items-center gap-2 text-xs">
                  <i class="fas fa-check-circle text-green-400"></i>
                  <span class="text-green-300">Placeholders preserved</span>
                </div>
                <div class="flex items-center gap-2 text-xs">
                  <i class="fas fa-check-circle text-green-400"></i>
                  <span class="text-green-300">All fields filled</span>
                </div>
              </div>
            </div>
          </div>
        </template>

        <!-- ========== MULTI-SLOT TASK ========== -->
        <template v-else>
          <div class="tu-submission-card">
            <h5 class="tu-slot-title">Deliverable Slots</h5>

            <div v-for="(slot, idx) in multiSlots" :key="idx" class="tu-multi-slot">
              <div class="tu-multi-slot-header">
                <div class="flex items-center gap-2">
                  <i :class="slot.icon" class="text-sm"></i>
                  <span class="font-semibold text-sm text-[#f2f3f5]">Slot {{ idx + 1 }}: {{ slot.label }}</span>
                </div>
                <span class="text-xs text-[#72767d]">{{ slot.accepts }}</span>
              </div>

              <div v-if="slot.uploaded" class="tu-file-preview">
                <div class="flex items-center space-x-2">
                  <i :class="slot.fileIcon" class="text-green-400"></i>
                  <span class="text-sm font-medium text-[#f2f3f5]">{{ slot.fileName }}</span>
                  <span class="text-xs text-[#72767d]">{{ slot.fileSize }}</span>
                </div>
                <button class="text-red-400 hover:text-red-600"><i class="fas fa-times"></i></button>
              </div>
              <div v-else class="tu-upload-zone small">
                <i class="fas fa-cloud-upload-alt text-2xl text-[#72767d] mb-2"></i>
                <p class="text-xs text-[#949ba4]">{{ slot.accepts }} up to {{ slot.maxSize }}</p>
              </div>

              <div v-if="slot.checks && slot.checks.length > 0" class="space-y-1 mt-2">
                <div class="text-[10px] font-semibold text-[#72767d]">AUTOMATED CHECKS</div>
                <div v-for="(check, ci) in slot.checks" :key="ci" class="flex items-center gap-2 text-xs">
                  <i :class="check.passed ? 'fas fa-check-circle text-green-400' : check.pending ? 'fas fa-circle text-[#72767d]' : 'fas fa-times-circle text-red-400'"></i>
                  <span :class="check.passed ? 'text-green-300' : check.pending ? 'text-[#72767d]' : 'text-red-300'">{{ check.label }}</span>
                </div>
              </div>
            </div>
          </div>
        </template>

        <!-- Notes + Submit (shared) -->
        <div class="tu-notes">
          <label class="tu-notes-label">Notes for reviewer (optional)</label>
          <textarea class="tu-notes-input" rows="3" placeholder="Any additional context about your submission..."></textarea>
        </div>

        <div class="tu-submit-actions">
          <button class="tu-btn primary" :disabled="attemptsLeft === 0">
            <i class="fas fa-paper-plane mr-2"></i>Submit Attempt
          </button>
          <button class="tu-btn secondary">
            <i class="fas fa-save mr-2"></i>Save Draft
          </button>
        </div>
      </div>
    </div>

    <!-- Task Lifecycle (correct FSM) -->
    <div class="mt-8">
      <h3 class="text-xl font-semibold mb-4 text-[#f2f3f5]">Task Lifecycle</h3>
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
          <strong class="text-[#dbdee1]">Note:</strong> Mods can pull a task back from Active to Draft for editing. Near-perfect attempts trigger a Lock with 48h exclusive revision.
          See <strong>State Machine</strong> page for full interactive FSM.
        </p>
      </div>
    </div>
  </SectionCard>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import SectionCard from '../components/ui/SectionCard.vue';

const taskType = ref<'upload' | 'text' | 'multi'>('upload');
const descLang = ref<'en' | 'cn'>('en');

const task = ref({
  title: 'Voice Recording #42 — English Narration',
  titleCn: '录音 #42 — 英语旁白',
  description: 'Record a 2-minute narration for an educational video about climate change. The tone should be warm, professional, and engaging. Read the provided script exactly as written — no improvisation. Ensure clear pronunciation and consistent pacing throughout.',
  descriptionCn: '为一段关于气候变化的教育视频录制2分钟的旁白。语调应温暖、专业且引人入胜。请严格按照提供的脚本朗读——不得即兴发挥。确保发音清晰、节奏一致。',
  bounty: 25.00,
  bonusBounty: 35.00,
  deadline: '2 days left',
  channel: '#voiceover-basic',
  status: 'open',
  maxAttempts: 3,
  requirements: [
    'Audio format: MP3 or WAV, 44.1kHz, 16-bit minimum',
    'Duration: 1:50 – 2:10 (within 10s of target)',
    'No background noise — use a treated room or closet',
    'Input level peaks below -6dB (no clipping)',
    'Read the script exactly as provided — no ad-libs',
  ],
});

// Other creators' pending attempts (only pending/unreviewed — no rejections shown)
const othersAttempting = ref([
  {
    id: 'o1',
    name: 'Creator_Alex',
    initials: 'CA',
    color: 'rgba(52,152,219,0.2)',
    submittedAt: '3 hours ago',
    fileName: 'narration_alex_v1.wav',
  },
  {
    id: 'o2',
    name: 'Creator_Mei',
    initials: 'CM',
    color: 'rgba(243,156,18,0.2)',
    submittedAt: '1 hour ago',
    fileName: 'recording_mei_take2.mp3',
  },
  {
    id: 'o3',
    name: 'Creator_Sam',
    initials: 'CS',
    color: 'rgba(155,89,182,0.2)',
    submittedAt: '30 minutes ago',
    fileName: 'sam_narration_final.wav',
  },
]);

// Your own attempts (you CAN see your own rejections)
const myAttempts = ref([
  {
    id: 1,
    date: 'Feb 28, 2026 at 3:12 PM',
    fileName: 'narration_take1.wav',
    status: 'rejected',
    rejectionReason: 'Audio clipping detected at 0:42 and 1:15. Peak levels exceeded -1dB in multiple sections.',
    reviewerNote: 'Good pacing and tone overall. Just fix the input levels and re-record — you\'re close!',
  },
  {
    id: 2,
    date: 'Mar 1, 2026 at 10:45 AM',
    fileName: 'narration_take2.wav',
    status: 'rejected',
    rejectionReason: 'Background noise detected (fan hum at ~120Hz throughout). Also, slight mispronunciation of "photosynthesis" at 1:28.',
    reviewerNote: 'Levels are fixed now, great improvement. Record in a quieter environment and watch the pronunciation.',
  },
  {
    id: 3,
    date: 'Mar 2, 2026 at 2:30 PM',
    fileName: 'narration_take3_final.wav',
    status: 'pending',
    rejectionReason: null,
    reviewerNote: null,
  },
]);

const attemptsLeft = computed(() => {
  return task.value.maxAttempts - myAttempts.value.length;
});

const hasPendingAttempt = computed(() => {
  return myAttempts.value.some(a => a.status === 'pending');
});

const gaugePercent = computed(() => {
  return ((task.value.maxAttempts - attemptsLeft.value) / task.value.maxAttempts) * 100;
});

const gaugeClass = computed(() => {
  if (attemptsLeft.value === 0) return 'depleted';
  if (attemptsLeft.value === 1) return 'warning';
  return 'ok';
});

const attemptsLeftClass = computed(() => {
  if (attemptsLeft.value === 0) return 'danger';
  if (attemptsLeft.value === 1) return 'warn';
  return '';
});

const currentChecklist = computed(() => {
  if (taskType.value === 'text') {
    return [
      'Use Simplified Chinese (not Traditional)',
      'Keep a natural, conversational tone',
      'Do not translate brand names or placeholders',
      'Match the original punctuation style',
    ];
  }
  if (taskType.value === 'multi') {
    return [
      'Final video: 25-35 seconds duration',
      'Resolution: 1080p minimum',
      'Aspect ratio: 16:9 or 9:16',
      'Audio synced with video',
      'No watermarks or artifacts',
    ];
  }
  return [
    'Audio format: MP3',
    'Sample rate: 44.1kHz minimum',
    'No background noise',
    'Duration: 25-35 seconds',
    'File size under 50MB',
  ];
});

function statusIcon(status: string) {
  switch (status) {
    case 'rejected': return 'fa-times-circle';
    case 'pending': return 'fa-hourglass-half';
    case 'approved': return 'fa-check-circle';
    default: return 'fa-circle';
  }
}

function statusText(status: string) {
  switch (status) {
    case 'rejected': return 'Rejected';
    case 'pending': return 'Under Review';
    case 'approved': return 'Approved';
    default: return status;
  }
}

const textFields = ref([
  { source: 'Welcome back, {{name}}!', answer: '', placeholder: 'e.g. 欢迎回来，{{name}}！' },
  { source: 'Your submission has been approved.', answer: '', placeholder: 'e.g. 您的提交已获批准。' },
  { source: 'Click here to view your earnings.', answer: '', placeholder: 'e.g. 点击此处查看您的收入。' },
]);

const multiSlots = ref([
  {
    label: 'Final Edited Video',
    icon: 'fas fa-film text-purple-400',
    accepts: 'MP4',
    maxSize: '500MB',
    uploaded: true,
    fileName: 'promo_final_v2.mp4',
    fileSize: '48.2 MB',
    fileIcon: 'fas fa-video',
    checks: [
      { label: 'Format: MP4', passed: true, pending: false },
      { label: 'Duration: 29s (within 25-35s)', passed: true, pending: false },
      { label: 'Resolution: 1920×1080', passed: true, pending: false },
      { label: 'Aspect ratio: 16:9', passed: true, pending: false },
    ],
  },
  {
    label: 'Thumbnail Image',
    icon: 'fas fa-image text-pink-400',
    accepts: 'PNG, JPG',
    maxSize: '10MB',
    uploaded: false,
    fileName: '',
    fileSize: '',
    fileIcon: '',
    checks: [
      { label: 'Resolution ≥ 1280×720', passed: false, pending: true },
      { label: 'Aspect ratio: 16:9', passed: false, pending: true },
      { label: 'File size ≤ 10MB', passed: false, pending: true },
    ],
  },
]);
</script>

<style scoped>
/* ===== Task Header ===== */
.tu-task-header {
  background: #2b2d31;
  border: 1px solid #3f4147;
  border-radius: 8px;
  padding: 16px 20px;
  margin-bottom: 16px;
}
.tu-task-header-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}
.tu-task-tags {
  display: flex;
  gap: 6px;
}
.tu-tag {
  font-size: 10px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 3px;
  text-transform: uppercase;
  letter-spacing: 0.03em;
}
.tu-tag.channel { background: rgba(52,152,219,0.2); color: #3498db; }
.tu-tag.status.open { background: rgba(87,242,135,0.15); color: #57f287; }
.tu-tag.tiered { background: rgba(250,166,26,0.15); color: #faa61a; }
.tu-bounty-group { text-align: right; }
.tu-bounty-pill {
  background: #57f287;
  color: #1e1f22;
  font-weight: 700;
  font-size: 16px;
  padding: 4px 14px;
  border-radius: 6px;
  display: inline-block;
}
.tu-bounty-bonus {
  font-size: 12px;
  color: #faa61a;
  font-weight: 600;
  margin-top: 2px;
}
.tu-lang-toggle {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 10px;
}
.tu-lang-btn {
  padding: 2px 10px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
  border: none;
  cursor: pointer;
  background: transparent;
  color: #72767d;
  transition: all 0.15s;
}
.tu-lang-btn.active {
  background: rgba(56,189,248,0.15);
  color: #7dd3fc;
}
.tu-lang-btn:not(.active):hover {
  color: #949ba4;
}
.tu-task-title {
  color: #f2f3f5;
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 6px;
}
.tu-task-desc {
  color: #b5bac1;
  font-size: 14px;
  line-height: 1.5;
  margin-bottom: 12px;
}
.tu-meta-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}
.tu-meta-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #949ba4;
}
.tu-meta-item i {
  font-size: 12px;
  width: 14px;
  text-align: center;
}
.tu-meta-item.warn { color: #faa61a; }
.tu-meta-item.danger { color: #ed4245; font-weight: 600; }

/* ===== Sections ===== */
.tu-section {
  margin-bottom: 16px;
}
.tu-section:last-child {
  margin-bottom: 0;
}
.tu-section-heading {
  font-size: 15px;
  font-weight: 600;
  color: #f2f3f5;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
}
.tu-count-badge {
  margin-left: 8px;
  background: #3f4147;
  color: #b5bac1;
  font-size: 11px;
  font-weight: 700;
  padding: 1px 7px;
  border-radius: 10px;
}

/* ===== Requirements ===== */
.tu-requirements {
  background: #2b2d31;
  border: 1px solid #3f4147;
  border-radius: 8px;
  padding: 12px 16px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.tu-req-item {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 13px;
  color: #dbdee1;
}
.tu-req-icon {
  color: #57f287;
  font-size: 12px;
  margin-top: 3px;
  flex-shrink: 0;
}

/* ===== Attachments ===== */
.tu-attachments {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.tu-attachment-item {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  background: #2b2d31;
  border: 1px solid #3f4147;
  border-radius: 6px;
  font-size: 12px;
  color: #949ba4;
}

/* ===== Others Attempting ===== */
.tu-others-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.tu-other-attempt {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  background: #2b2d31;
  border: 1px solid #3f4147;
  border-radius: 8px;
}
.tu-other-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
  color: #f2f3f5;
  flex-shrink: 0;
}
.tu-other-info {
  flex: 1;
  min-width: 0;
}
.tu-other-name {
  font-size: 13px;
  font-weight: 600;
  color: #f2f3f5;
}
.tu-other-meta {
  font-size: 11px;
  color: #72767d;
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: wrap;
}
.tu-other-sep { color: #3f4147; }
.tu-other-status {
  font-size: 11px;
  font-weight: 600;
  color: #faa61a;
  background: rgba(250,166,26,0.1);
  padding: 3px 10px;
  border-radius: 4px;
  white-space: nowrap;
  flex-shrink: 0;
}

/* ===== Previous Attempts ===== */
.tu-attempts-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 8px;
}
.tu-attempt {
  background: #2b2d31;
  border: 1px solid #3f4147;
  border-radius: 8px;
  padding: 12px 16px;
  border-left: 4px solid #3f4147;
}
.tu-attempt.rejected { border-left-color: #ed4245; }
.tu-attempt.pending { border-left-color: #faa61a; }
.tu-attempt.approved { border-left-color: #57f287; }

.tu-attempt-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 6px;
}
.tu-attempt-left {
  display: flex;
  align-items: center;
  gap: 8px;
}
.tu-attempt-label {
  font-size: 13px;
  font-weight: 700;
  color: #f2f3f5;
}
.tu-attempt-date {
  font-size: 11px;
  color: #72767d;
}
.tu-attempt-status {
  font-size: 11px;
  font-weight: 600;
  padding: 2px 10px;
  border-radius: 4px;
  display: flex;
  align-items: center;
  gap: 4px;
}
.tu-attempt-status.rejected { background: rgba(237,66,69,0.15); color: #ed4245; }
.tu-attempt-status.pending { background: rgba(250,166,26,0.15); color: #faa61a; }
.tu-attempt-status.approved { background: rgba(87,242,135,0.15); color: #57f287; }

.tu-attempt-file {
  font-size: 12px;
  color: #949ba4;
  margin-bottom: 6px;
}

.tu-rejection {
  background: rgba(237,66,69,0.06);
  border: 1px solid rgba(237,66,69,0.15);
  border-radius: 6px;
  padding: 10px 12px;
  margin-top: 4px;
}
.tu-rejection-header {
  font-size: 11px;
  font-weight: 700;
  color: #ed4245;
  margin-bottom: 4px;
  text-transform: uppercase;
  letter-spacing: 0.03em;
}
.tu-rejection-reason {
  font-size: 13px;
  color: #dbdee1;
  line-height: 1.5;
  margin-bottom: 6px;
}
.tu-reviewer-note {
  font-size: 12px;
  color: #b5bac1;
  padding-top: 6px;
  border-top: 1px solid rgba(237,66,69,0.12);
}

.tu-pending-notice {
  font-size: 12px;
  color: #faa61a;
  background: rgba(250,166,26,0.06);
  border: 1px solid rgba(250,166,26,0.15);
  border-radius: 6px;
  padding: 8px 12px;
  margin-top: 4px;
}

.tu-privacy-note {
  font-size: 11px;
  color: #72767d;
  padding: 6px 10px;
  background: rgba(114,118,125,0.08);
  border-radius: 4px;
  display: flex;
  align-items: center;
  gap: 4px;
}

.tu-empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 24px;
  color: #72767d;
  font-size: 13px;
  background: #2b2d31;
  border: 1px solid #3f4147;
  border-radius: 8px;
  gap: 6px;
  margin-bottom: 8px;
}
.tu-empty-state i {
  font-size: 20px;
}

/* ===== Submit Section ===== */
.tu-warning {
  background: rgba(250,166,26,0.08);
  border: 1px solid rgba(250,166,26,0.2);
  border-radius: 6px;
  padding: 10px 14px;
  font-size: 13px;
  color: #faa61a;
  margin-bottom: 12px;
}
.tu-error-box {
  background: rgba(237,66,69,0.08);
  border: 1px solid rgba(237,66,69,0.2);
  border-radius: 6px;
  padding: 10px 14px;
  font-size: 13px;
  color: #ed4245;
  margin-bottom: 12px;
}
.tu-info-box {
  background: rgba(88,101,242,0.08);
  border: 1px solid rgba(88,101,242,0.2);
  border-radius: 6px;
  padding: 10px 14px;
  font-size: 13px;
  color: #5865f2;
  margin-bottom: 12px;
}

.tu-disabled {
  opacity: 0.4;
  pointer-events: none;
}

/* Gauge */
.tu-gauge {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
}
.tu-gauge-label {
  font-size: 12px;
  color: #949ba4;
  white-space: nowrap;
}
.tu-gauge-bar {
  flex: 1;
  height: 8px;
  background: #1e1f22;
  border-radius: 4px;
  overflow: hidden;
}
.tu-gauge-fill {
  height: 100%;
  border-radius: 4px;
  transition: width 0.3s;
}
.tu-gauge-fill.ok { background: #57f287; }
.tu-gauge-fill.warning { background: #faa61a; }
.tu-gauge-fill.depleted { background: #ed4245; }
.tu-gauge-text {
  font-size: 12px;
  font-weight: 600;
  color: #b5bac1;
  white-space: nowrap;
}

/* Type toggle */
.tu-type-toggle {
  display: flex;
  gap: 6px;
  padding: 4px;
  background: #1e1f22;
  border: 1px solid #3f4147;
  border-radius: 8px;
  margin-bottom: 14px;
  width: fit-content;
}
.tu-type-btn {
  padding: 6px 14px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 600;
  border: none;
  cursor: pointer;
  background: transparent;
  color: #949ba4;
  transition: all 0.15s;
}
.tu-type-btn.active {
  background: #5865f2;
  color: white;
}
.tu-type-btn:not(.active):hover {
  color: #dbdee1;
  background: #35373c;
}

/* Checklist */
.tu-checklist {
  background: #2b2d31;
  border: 1px solid #3f4147;
  border-radius: 8px;
  padding: 12px 16px;
  margin-bottom: 14px;
}
.tu-checklist-title {
  font-size: 13px;
  font-weight: 600;
  color: #dbdee1;
}
.tu-checklist-hint {
  font-size: 11px;
  color: #72767d;
  margin: 2px 0 6px;
}
.tu-checklist-items {
  list-style: none;
  padding: 0;
  margin: 0;
}
.tu-checklist-items li {
  font-size: 13px;
  color: #949ba4;
  padding: 2px 0;
}

/* Submission card */
.tu-submission-card {
  background: #2b2d31;
  border: 1px solid #3f4147;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 14px;
}
.tu-slot-title {
  font-size: 14px;
  font-weight: 600;
  color: #f2f3f5;
  margin-bottom: 12px;
}

/* Upload zone */
.tu-upload-zone {
  border: 2px dashed #3f4147;
  border-radius: 8px;
  padding: 32px;
  text-align: center;
  cursor: pointer;
  transition: border-color 0.15s;
  margin-bottom: 12px;
}
.tu-upload-zone:hover {
  border-color: #5865f2;
}
.tu-upload-zone.small {
  padding: 20px;
  margin-bottom: 8px;
}

/* File preview */
.tu-file-preview {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 14px;
  background: rgba(87,242,135,0.08);
  border: 1px solid rgba(87,242,135,0.2);
  border-radius: 8px;
  margin-bottom: 12px;
}

/* Automated checks */
.tu-auto-checks {
  padding: 10px 14px;
  background: #1e1f22;
  border: 1px solid #3f4147;
  border-radius: 8px;
}
.tu-auto-checks-title {
  font-size: 10px;
  font-weight: 700;
  color: #72767d;
  margin-bottom: 6px;
  text-transform: uppercase;
  letter-spacing: 0.03em;
}

/* Text fields */
.tu-text-field {
  padding: 12px;
  background: #1e1f22;
  border-radius: 8px;
  margin-bottom: 8px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.tu-text-input {
  width: 100%;
  padding: 8px 10px;
  border: 1px solid #3f4147;
  background: #313338;
  color: #f2f3f5;
  border-radius: 6px;
  font-size: 13px;
  outline: none;
}
.tu-text-input:focus {
  border-color: #5865f2;
}

/* Multi-slot */
.tu-multi-slot {
  padding: 14px;
  background: #1e1f22;
  border: 1px solid #3f4147;
  border-radius: 8px;
  margin-bottom: 8px;
}
.tu-multi-slot-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}

/* Notes */
.tu-notes {
  margin-bottom: 14px;
}
.tu-notes-label {
  display: block;
  font-size: 13px;
  font-weight: 500;
  color: #dbdee1;
  margin-bottom: 6px;
}
.tu-notes-input {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #3f4147;
  background: #1e1f22;
  color: #f2f3f5;
  border-radius: 6px;
  font-size: 13px;
  outline: none;
  resize: vertical;
}
.tu-notes-input:focus {
  border-color: #5865f2;
}
.tu-notes-input::placeholder {
  color: #72767d;
}

/* Buttons */
.tu-submit-actions {
  display: flex;
  gap: 8px;
}
.tu-btn {
  padding: 10px 24px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.15s;
}
.tu-btn.primary {
  background: #5865f2;
  color: white;
  flex: 1;
}
.tu-btn.primary:hover:not(:disabled) {
  background: #4752c4;
}
.tu-btn.primary:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.tu-btn.secondary {
  background: #35373c;
  color: #b5bac1;
}
.tu-btn.secondary:hover {
  background: #3f4147;
  color: #f2f3f5;
}
</style>
