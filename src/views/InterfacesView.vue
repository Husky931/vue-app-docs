<template>
  <SectionCard>
    <template #title>Task Upload</template>

    <!-- Task Info Header -->
    <div class="tu-task-header">
      <div class="tu-task-header-top">
        <div class="tu-task-tags">
          <span class="tu-tag channel">VOICEOVER</span>
          <span class="tu-tag status open">OPEN</span>
        </div>
        <div class="tu-bounty-pill">
          <i class="fas fa-coins mr-1"></i>${{ task.bounty.toFixed(2) }}
        </div>
      </div>
      <h2 class="tu-task-title">{{ task.title }}</h2>
      <p class="tu-task-desc">{{ task.description }}</p>

      <!-- Task meta stats -->
      <div class="tu-meta-row">
        <div class="tu-meta-item">
          <i class="fas fa-clock"></i>
          <span>{{ task.deadline }}</span>
        </div>
        <div class="tu-meta-item">
          <i class="fas fa-users"></i>
          <span>{{ task.totalAttemptsByOthers }} attempts by others</span>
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

    <!-- Task Requirements -->
    <div class="tu-section">
      <h3 class="tu-section-heading"><i class="fas fa-clipboard-list mr-2"></i>Requirements</h3>
      <div class="tu-requirements">
        <div v-for="(req, i) in task.requirements" :key="i" class="tu-req-item">
          <i class="fas fa-check-circle tu-req-icon"></i>
          <span>{{ req }}</span>
        </div>
      </div>
    </div>

    <!-- Your Previous Attempts -->
    <div class="tu-section">
      <h3 class="tu-section-heading">
        <i class="fas fa-history mr-2"></i>Your Previous Attempts
        <span class="tu-attempt-count">{{ myAttempts.length }}</span>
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
        <i class="fas fa-eye-slash mr-1"></i>Only you and moderators can see your attempts. Other creators cannot see your submissions.
      </div>
    </div>

    <!-- Submit New Attempt -->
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

        <!-- Upload area -->
        <div class="tu-upload-area">
          <UploadZone
            accept="audio/mp3,audio/wav"
            file-types="MP3, WAV"
            max-size="50MB"
            @files-selected="handleFileUpload"
          />
        </div>

        <!-- Notes -->
        <div class="tu-notes">
          <label class="tu-notes-label">Notes for reviewer (optional)</label>
          <textarea class="tu-notes-input" rows="3" placeholder="Any additional context about your submission..."></textarea>
        </div>

        <!-- Submit buttons -->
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
  </SectionCard>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import SectionCard from '../components/ui/SectionCard.vue';
import UploadZone from '../components/ui/UploadZone.vue';

const task = ref({
  title: 'Voice Recording #42 — English Narration',
  description: 'Record a 2-minute narration for an educational video about climate change. The tone should be warm, professional, and engaging. Read the provided script exactly as written — no improvisation. Ensure clear pronunciation and consistent pacing throughout.',
  bounty: 25.00,
  deadline: '2 days left',
  channel: '#voiceover-basic',
  status: 'open',
  totalAttemptsByOthers: 7,
  maxAttempts: 3,
  requirements: [
    'Audio format: MP3 or WAV, 44.1kHz, 16-bit minimum',
    'Duration: 1:50 – 2:10 (within 10s of target)',
    'No background noise — use a treated room or closet',
    'Input level peaks below -6dB (no clipping)',
    'Read the script exactly as provided — no ad-libs',
  ],
});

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

function handleFileUpload(files: File[]) {
  console.log('Files uploaded:', files);
}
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
.tu-bounty-pill {
  background: #57f287;
  color: #1e1f22;
  font-weight: 700;
  font-size: 16px;
  padding: 4px 14px;
  border-radius: 6px;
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
.tu-attempt-count {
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

/* Rejection reason */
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

/* Pending notice */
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

/* Upload area */
.tu-upload-area {
  margin-bottom: 14px;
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