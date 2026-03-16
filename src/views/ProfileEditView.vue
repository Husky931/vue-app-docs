<template>
  <SectionCard>
    <template #title>Profile</template>
    <template #subtitle>Edit your public profile. Bio and avatar are auto-approved by LLM moderation — no ads, adult content, or promotion links allowed. Social media links are OK.</template>

    <div class="pe-layout">
      <!-- Preview Card -->
      <div class="pe-preview">
        <div class="pe-preview-header">
          <i class="fas fa-eye mr-2"></i>Profile Preview
        </div>
        <div class="pe-preview-card">
          <div class="pe-preview-banner"></div>
          <div class="pe-preview-body">
            <div class="pe-preview-avatar">
              <span>JD</span>
            </div>
            <div class="pe-preview-name">John_Doe</div>
            <div class="pe-preview-role">Creator</div>
            <div class="pe-preview-bio">
              Voice actor and translator. 3 years experience in educational content. 🎙️
            </div>
            <div class="pe-preview-tags">
              <span class="pe-tag"><i class="fas fa-check-circle mr-1"></i>voiceover-basic</span>
              <span class="pe-tag"><i class="fas fa-check-circle mr-1"></i>translation-en-cn</span>
            </div>
            <div class="pe-preview-stats">
              <div class="pe-stat">
                <span class="pe-stat-num">23</span>
                <span class="pe-stat-label">Tasks Done</span>
              </div>
              <div class="pe-stat">
                <span class="pe-stat-num">4.8</span>
                <span class="pe-stat-label">Avg Rating</span>
              </div>
              <div class="pe-stat">
                <span class="pe-stat-num">92%</span>
                <span class="pe-stat-label">Approval</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Edit Form -->
      <div class="pe-form">
        <!-- Avatar Section -->
        <div class="pe-section">
          <h3 class="pe-section-title">
            <i class="fas fa-camera mr-2 text-[#5865f2]"></i>Avatar
          </h3>
          <div class="pe-avatar-editor">
            <div class="pe-avatar-current">JD</div>
            <div class="pe-avatar-actions">
              <button class="pe-btn small primary">
                <i class="fas fa-upload mr-1"></i>Upload New
              </button>
              <button class="pe-btn small secondary">
                <i class="fas fa-trash mr-1"></i>Remove
              </button>
            </div>
          </div>
          <div class="pe-moderation-note">
            <i class="fas fa-robot mr-2 text-[#5865f2]"></i>
            <div>
              <strong>LLM Auto-Moderation</strong>
              <p>Avatars are automatically checked for policy compliance. Rejected if they contain: nudity, violence, advertisements, or copyrighted logos. Processing takes ~2 seconds.</p>
            </div>
          </div>
          <div class="pe-upload-specs">
            <span>PNG or JPG</span>
            <span>Max 2 MB</span>
            <span>Min 128×128 px</span>
          </div>
        </div>

        <!-- Display Name -->
        <div class="pe-section">
          <h3 class="pe-section-title">
            <i class="fas fa-user mr-2 text-green-400"></i>Display Name
          </h3>
          <input type="text" class="pe-input" value="John_Doe" />
          <span class="pe-hint">Alphanumeric and underscores only. 3-20 characters.</span>
        </div>

        <!-- Bio -->
        <div class="pe-section">
          <h3 class="pe-section-title">
            <i class="fas fa-align-left mr-2 text-amber-400"></i>Bio
          </h3>
          <textarea class="pe-input pe-textarea" rows="4">Voice actor and translator. 3 years experience in educational content. 🎙️</textarea>
          <div class="pe-char-count">
            <span>71 / 300</span>
          </div>
          <div class="pe-moderation-note">
            <i class="fas fa-robot mr-2 text-[#5865f2]"></i>
            <div>
              <strong>LLM Auto-Moderation</strong>
              <p>Bio text is checked automatically. The following will be rejected:</p>
              <ul class="pe-reject-list">
                <li><i class="fas fa-times mr-1 text-red-400"></i>Advertisements or product promotions</li>
                <li><i class="fas fa-times mr-1 text-red-400"></i>Adult / NSFW content</li>
                <li><i class="fas fa-times mr-1 text-red-400"></i>Spam or promotional links (e.g. affiliate links, referral codes)</li>
                <li><i class="fas fa-times mr-1 text-red-400"></i>Hate speech or harassment</li>
              </ul>
              <p class="pe-allowed">
                <i class="fas fa-check mr-1 text-green-400"></i>Social media links are allowed (Twitter, Instagram, YouTube, etc.)
              </p>
            </div>
          </div>
        </div>

        <!-- Save -->
        <div class="pe-save-row">
          <button class="pe-btn primary">
            <i class="fas fa-save mr-2"></i>Save Profile
          </button>
          <span class="pe-save-note">Changes are auto-moderated and applied instantly if approved.</span>
        </div>

        <!-- Moderation History -->
        <div class="pe-section pe-history">
          <h3 class="pe-section-title">
            <i class="fas fa-history mr-2 text-[#72767d]"></i>Recent Moderation Log
          </h3>
          <div class="pe-log-list">
            <div class="pe-log-item approved">
              <i class="fas fa-check-circle"></i>
              <div>
                <span class="pe-log-action">Bio updated</span>
                <span class="pe-log-time">2 days ago</span>
              </div>
              <span class="pe-log-status approved">Auto-approved</span>
            </div>
            <div class="pe-log-item approved">
              <i class="fas fa-check-circle"></i>
              <div>
                <span class="pe-log-action">Avatar changed</span>
                <span class="pe-log-time">1 week ago</span>
              </div>
              <span class="pe-log-status approved">Auto-approved</span>
            </div>
            <div class="pe-log-item rejected">
              <i class="fas fa-times-circle"></i>
              <div>
                <span class="pe-log-action">Bio update rejected</span>
                <span class="pe-log-time">2 weeks ago</span>
                <span class="pe-log-reason">Contained promotional link (affiliate URL detected)</span>
              </div>
              <span class="pe-log-status rejected">Rejected</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </SectionCard>
</template>

<script setup lang="ts">
import SectionCard from '../components/ui/SectionCard.vue';
</script>

<style scoped>
.pe-layout {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 24px;
}
@media (max-width: 768px) {
  .pe-layout { grid-template-columns: 1fr; }
}

/* Preview */
.pe-preview-header {
  font-size: 12px;
  font-weight: 600;
  color: #72767d;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  margin-bottom: 8px;
}
.pe-preview-card {
  background: #1e1f22;
  border: 1px solid #3f4147;
  border-radius: 10px;
  overflow: hidden;
}
.pe-preview-banner {
  height: 60px;
  background: linear-gradient(135deg, #5865f2, #7c3aed);
}
.pe-preview-body {
  padding: 0 16px 16px;
  text-align: center;
}
.pe-preview-avatar {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: #5865f2;
  border: 4px solid #1e1f22;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 20px;
  font-weight: 700;
  margin: -32px auto 8px;
}
.pe-preview-name {
  font-size: 16px;
  font-weight: 700;
  color: #f2f3f5;
}
.pe-preview-role {
  font-size: 11px;
  color: #5865f2;
  font-weight: 600;
  margin-bottom: 8px;
}
.pe-preview-bio {
  font-size: 12px;
  color: #b5bac1;
  line-height: 1.5;
  margin-bottom: 10px;
}
.pe-preview-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  justify-content: center;
  margin-bottom: 12px;
}
.pe-tag {
  font-size: 10px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 4px;
  background: rgba(87, 242, 135, 0.1);
  color: #57f287;
}
.pe-preview-stats {
  display: flex;
  justify-content: center;
  gap: 20px;
  padding-top: 10px;
  border-top: 1px solid #3f4147;
}
.pe-stat {
  text-align: center;
}
.pe-stat-num {
  display: block;
  font-size: 16px;
  font-weight: 700;
  color: #f2f3f5;
}
.pe-stat-label {
  font-size: 10px;
  color: #72767d;
}

/* Form */
.pe-section {
  margin-bottom: 20px;
}
.pe-section-title {
  font-size: 14px;
  font-weight: 700;
  color: #f2f3f5;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
}

.pe-input {
  width: 100%;
  padding: 10px 12px;
  background: #1e1f22;
  border: 1px solid #3f4147;
  border-radius: 8px;
  color: #f2f3f5;
  font-size: 14px;
}
.pe-input:focus {
  outline: none;
  border-color: #5865f2;
}
.pe-textarea {
  resize: vertical;
  font-family: inherit;
  line-height: 1.5;
}
.pe-hint {
  display: block;
  font-size: 11px;
  color: #72767d;
  margin-top: 4px;
}
.pe-char-count {
  text-align: right;
  font-size: 11px;
  color: #72767d;
  margin-top: 4px;
}

.pe-avatar-editor {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 12px;
}
.pe-avatar-current {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: #5865f2;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 20px;
  font-weight: 700;
  flex-shrink: 0;
}
.pe-avatar-actions {
  display: flex;
  gap: 8px;
}

.pe-upload-specs {
  display: flex;
  gap: 12px;
  font-size: 11px;
  color: #72767d;
  margin-top: 6px;
}

.pe-moderation-note {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  background: rgba(88, 101, 242, 0.06);
  border: 1px solid rgba(88, 101, 242, 0.15);
  border-radius: 8px;
  padding: 12px 14px;
  margin-top: 10px;
  font-size: 12px;
  color: #b5bac1;
  line-height: 1.5;
}
.pe-moderation-note i { margin-top: 2px; flex-shrink: 0; }
.pe-moderation-note strong { color: #dbdee1; display: block; margin-bottom: 4px; }
.pe-moderation-note p { margin: 0; }

.pe-reject-list {
  list-style: none;
  padding: 0;
  margin: 6px 0;
}
.pe-reject-list li {
  font-size: 11px;
  padding: 2px 0;
  color: #b5bac1;
}
.pe-allowed {
  margin-top: 4px;
  font-size: 11px;
  color: #57f287;
}

.pe-save-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
}
.pe-save-note {
  font-size: 11px;
  color: #72767d;
}

/* Buttons */
.pe-btn {
  padding: 9px 16px;
  border: none;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  transition: all 0.15s;
}
.pe-btn.primary { background: #5865f2; color: white; }
.pe-btn.primary:hover { background: #4752c4; }
.pe-btn.secondary { background: #35373c; color: #b5bac1; }
.pe-btn.secondary:hover { background: #3f4147; }
.pe-btn.small { padding: 6px 12px; font-size: 12px; }

/* Moderation Log */
.pe-history {
  border-top: 1px solid #3f4147;
  padding-top: 20px;
}
.pe-log-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.pe-log-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 10px 12px;
  background: #1e1f22;
  border-radius: 6px;
  border: 1px solid #3f4147;
}
.pe-log-item.approved i { color: #57f287; }
.pe-log-item.rejected i { color: #ed4245; }
.pe-log-item i { margin-top: 2px; flex-shrink: 0; }
.pe-log-item div { flex: 1; }
.pe-log-action {
  display: block;
  font-size: 13px;
  font-weight: 600;
  color: #dbdee1;
}
.pe-log-time {
  font-size: 11px;
  color: #72767d;
  margin-left: 8px;
}
.pe-log-reason {
  display: block;
  font-size: 11px;
  color: #ed4245;
  margin-top: 2px;
}
.pe-log-status {
  font-size: 10px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 4px;
  white-space: nowrap;
  flex-shrink: 0;
}
.pe-log-status.approved { background: rgba(87, 242, 135, 0.12); color: #57f287; }
.pe-log-status.rejected { background: rgba(237, 66, 69, 0.12); color: #ed4245; }
</style>
