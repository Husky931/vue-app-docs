<template>
  <SectionCard>
    <template #title>Account Settings</template>
    <template #subtitle>Manage your account credentials: password, email, and phone number.</template>

    <div class="as-grid">
      <!-- Change Password -->
      <div class="as-section">
        <div class="as-section-header">
          <i class="fas fa-key mr-2 text-amber-400"></i>
          <h3 class="as-section-title">Change Password</h3>
        </div>
        <div class="as-card">
          <div class="as-form-group">
            <label class="as-label">Current Password</label>
            <div class="as-password-field">
              <input :type="showCurrentPw ? 'text' : 'password'" class="as-input" placeholder="Enter current password" />
              <button class="as-pw-toggle" @click="showCurrentPw = !showCurrentPw">
                <i :class="showCurrentPw ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
              </button>
            </div>
          </div>
          <div class="as-form-group">
            <label class="as-label">New Password</label>
            <div class="as-password-field">
              <input :type="showNewPw ? 'text' : 'password'" class="as-input" placeholder="Enter new password" />
              <button class="as-pw-toggle" @click="showNewPw = !showNewPw">
                <i :class="showNewPw ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
              </button>
            </div>
            <div class="as-pw-requirements">
              <span class="as-pw-req"><i class="fas fa-check-circle mr-1"></i>8+ characters</span>
              <span class="as-pw-req"><i class="fas fa-check-circle mr-1"></i>Uppercase letter</span>
              <span class="as-pw-req"><i class="fas fa-check-circle mr-1"></i>Number or symbol</span>
            </div>
          </div>
          <div class="as-form-group">
            <label class="as-label">Confirm New Password</label>
            <input type="password" class="as-input" placeholder="Confirm new password" />
          </div>
          <button class="as-btn primary">
            <i class="fas fa-save mr-2"></i>Update Password
          </button>
        </div>
      </div>

      <!-- Change Email -->
      <div class="as-section">
        <div class="as-section-header">
          <i class="fas fa-envelope mr-2 text-[#5865f2]"></i>
          <h3 class="as-section-title">Email Address</h3>
        </div>
        <div class="as-card">
          <div class="as-current-value">
            <span class="as-current-label">Current Email</span>
            <span class="as-current-text">j***e@example.com</span>
            <span class="as-verified-badge"><i class="fas fa-check-circle mr-1"></i>Verified</span>
          </div>
          <div class="as-form-group">
            <label class="as-label">New Email Address</label>
            <input type="email" class="as-input" placeholder="Enter new email" />
          </div>
          <div class="as-form-group">
            <label class="as-label">Password (to confirm change)</label>
            <input type="password" class="as-input" placeholder="Enter your password" />
          </div>
          <div class="as-info-note">
            <i class="fas fa-info-circle mr-2"></i>
            A verification email will be sent to your new address. Your email won't change until you verify it.
          </div>
          <button class="as-btn primary">
            <i class="fas fa-paper-plane mr-2"></i>Send Verification
          </button>
        </div>
      </div>

      <!-- Phone Number -->
      <div class="as-section">
        <div class="as-section-header">
          <i class="fas fa-phone mr-2 text-green-400"></i>
          <h3 class="as-section-title">Phone Number</h3>
        </div>
        <div class="as-card">
          <div class="as-current-value">
            <span class="as-current-label">Current Phone</span>
            <span class="as-current-text">+1 •••• ••• 4567</span>
            <span class="as-verified-badge"><i class="fas fa-check-circle mr-1"></i>Verified</span>
          </div>
          <div class="as-form-group">
            <label class="as-label">New Phone Number</label>
            <div class="as-phone-field">
              <select class="as-country-code">
                <option>+1</option>
                <option>+86</option>
                <option>+44</option>
                <option>+81</option>
              </select>
              <input type="tel" class="as-input" placeholder="Phone number" />
            </div>
          </div>
          <div class="as-form-group">
            <label class="as-label">Verification Code</label>
            <div class="as-code-field">
              <input type="text" class="as-input as-code-input" placeholder="6-digit code" maxlength="6" />
              <button class="as-btn small secondary">Send Code</button>
            </div>
          </div>
          <button class="as-btn primary">
            <i class="fas fa-check mr-2"></i>Verify & Update
          </button>
        </div>
      </div>

      <!-- Danger Zone -->
      <div class="as-section">
        <div class="as-section-header">
          <i class="fas fa-exclamation-triangle mr-2 text-red-400"></i>
          <h3 class="as-section-title" style="color: #ed4245;">Danger Zone</h3>
        </div>
        <div class="as-card as-danger-card">
          <p class="as-danger-desc">Permanently delete your account. This action cannot be undone. All earnings, task history, and profile data will be removed.</p>
          <button class="as-btn danger">
            <i class="fas fa-trash mr-2"></i>Delete Account
          </button>
        </div>
      </div>
    </div>
  </SectionCard>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import SectionCard from '../components/ui/SectionCard.vue';

const showCurrentPw = ref(false);
const showNewPw = ref(false);
</script>

<style scoped>
.as-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}
@media (max-width: 768px) {
  .as-grid { grid-template-columns: 1fr; }
}

.as-section-header {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
}
.as-section-title {
  font-size: 15px;
  font-weight: 700;
  color: #f2f3f5;
}

.as-card {
  background: #1e1f22;
  border: 1px solid #3f4147;
  border-radius: 10px;
  padding: 20px;
}
.as-danger-card {
  border-color: rgba(237, 66, 69, 0.3);
  background: rgba(237, 66, 69, 0.04);
}

.as-form-group {
  margin-bottom: 14px;
}
.as-label {
  display: block;
  font-size: 12px;
  font-weight: 600;
  color: #b5bac1;
  margin-bottom: 5px;
}
.as-input {
  width: 100%;
  padding: 9px 12px;
  background: #313338;
  border: 1px solid #3f4147;
  border-radius: 6px;
  color: #f2f3f5;
  font-size: 13px;
}
.as-input:focus {
  outline: none;
  border-color: #5865f2;
}

.as-password-field {
  position: relative;
}
.as-password-field .as-input {
  padding-right: 36px;
}
.as-pw-toggle {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: #72767d;
  cursor: pointer;
  font-size: 13px;
}
.as-pw-toggle:hover { color: #b5bac1; }

.as-pw-requirements {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 6px;
}
.as-pw-req {
  font-size: 11px;
  color: #72767d;
}

.as-current-value {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 14px;
  padding: 10px 12px;
  background: #313338;
  border-radius: 6px;
}
.as-current-label {
  font-size: 11px;
  color: #72767d;
  min-width: 80px;
}
.as-current-text {
  font-size: 13px;
  color: #f2f3f5;
  font-weight: 600;
  flex: 1;
}
.as-verified-badge {
  font-size: 10px;
  font-weight: 600;
  color: #57f287;
  background: rgba(87, 242, 135, 0.12);
  padding: 2px 8px;
  border-radius: 4px;
}

.as-phone-field {
  display: flex;
  gap: 8px;
}
.as-country-code {
  width: 80px;
  padding: 9px 8px;
  background: #313338;
  border: 1px solid #3f4147;
  border-radius: 6px;
  color: #f2f3f5;
  font-size: 13px;
}
.as-code-field {
  display: flex;
  gap: 8px;
}
.as-code-input {
  letter-spacing: 4px;
  text-align: center;
  font-weight: 700;
}

.as-info-note {
  display: flex;
  align-items: flex-start;
  font-size: 12px;
  color: #72767d;
  margin-bottom: 14px;
  padding: 8px 10px;
  background: rgba(88, 101, 242, 0.06);
  border-radius: 6px;
}
.as-info-note i { margin-top: 1px; flex-shrink: 0; color: #5865f2; }

.as-danger-desc {
  font-size: 13px;
  color: #b5bac1;
  line-height: 1.5;
  margin-bottom: 14px;
}

.as-btn {
  padding: 9px 18px;
  border: none;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  transition: all 0.15s;
}
.as-btn.primary {
  background: #5865f2;
  color: white;
}
.as-btn.primary:hover { background: #4752c4; }
.as-btn.secondary {
  background: #35373c;
  color: #b5bac1;
}
.as-btn.secondary:hover { background: #3f4147; }
.as-btn.danger {
  background: #ed4245;
  color: white;
}
.as-btn.danger:hover { background: #d63638; }
.as-btn.small {
  padding: 9px 14px;
  font-size: 12px;
  white-space: nowrap;
}
</style>
