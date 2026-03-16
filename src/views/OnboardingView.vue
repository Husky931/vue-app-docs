<template>
  <SectionCard>
    <template #title>Onboarding Flow</template>
    <template #subtitle>First-time setup after sign-up. The user selects their preferred payout currency (irreversible) and completes initial profile setup.</template>

    <!-- Step Indicator -->
    <div class="ob-steps">
      <div v-for="(step, i) in steps" :key="i" class="ob-step" :class="{ active: currentStep === i, done: currentStep > i }">
        <div class="ob-step-num">
          <i v-if="currentStep > i" class="fas fa-check"></i>
          <span v-else>{{ i + 1 }}</span>
        </div>
        <span class="ob-step-label">{{ step }}</span>
      </div>
    </div>

    <div class="ob-content">
      <!-- Step 1: Welcome -->
      <div v-if="currentStep === 0" class="ob-card">
        <div class="ob-welcome-icon">
          <i class="fas fa-hand-sparkles text-4xl text-[#5865f2]"></i>
        </div>
        <h3 class="ob-card-title">Welcome to Creator Hub!</h3>
        <p class="ob-card-desc">
          You've been invited to join the platform. Before you start browsing tasks and earning, we need to set up a few things.
        </p>
        <div class="ob-info-box">
          <i class="fas fa-info-circle mr-2 text-[#5dade2]"></i>
          <span>This setup takes about 1 minute. You'll choose your payout currency and set up your profile.</span>
        </div>
        <button class="ob-btn primary" @click="currentStep = 1">
          Get Started <i class="fas fa-arrow-right ml-2"></i>
        </button>
      </div>

      <!-- Step 2: Currency Selection (IRREVERSIBLE) -->
      <div v-if="currentStep === 1" class="ob-card">
        <h3 class="ob-card-title">
          <i class="fas fa-coins mr-2 text-amber-400"></i>Select Your Payout Currency
        </h3>
        <div class="ob-warning-box">
          <i class="fas fa-exclamation-triangle mr-2"></i>
          <div>
            <strong>This choice is permanent and cannot be changed later.</strong>
            <p class="text-xs mt-1 opacity-80">All task bounties will be displayed and paid in your selected currency. Choose carefully.</p>
          </div>
        </div>

        <div class="ob-currency-options">
          <div
            class="ob-currency-card"
            :class="{ selected: selectedCurrency === 'USD' }"
            @click="selectedCurrency = 'USD'"
          >
            <div class="ob-currency-symbol">$</div>
            <div class="ob-currency-info">
              <div class="ob-currency-name">US Dollar (USD)</div>
              <div class="ob-currency-desc">International payout via bank transfer or PayPal</div>
            </div>
            <i v-if="selectedCurrency === 'USD'" class="fas fa-check-circle ob-currency-check"></i>
          </div>

          <div
            class="ob-currency-card"
            :class="{ selected: selectedCurrency === 'RMB' }"
            @click="selectedCurrency = 'RMB'"
          >
            <div class="ob-currency-symbol">¥</div>
            <div class="ob-currency-info">
              <div class="ob-currency-name">Chinese Yuan (RMB)</div>
              <div class="ob-currency-desc">Domestic payout via Alipay or WeChat Pay</div>
            </div>
            <i v-if="selectedCurrency === 'RMB'" class="fas fa-check-circle ob-currency-check"></i>
          </div>
        </div>

        <!-- Confirmation dialog -->
        <div v-if="selectedCurrency && !currencyConfirmed" class="ob-confirm-box">
          <p class="text-sm text-[#dbdee1]">
            You selected <strong class="text-amber-300">{{ selectedCurrency === 'USD' ? 'US Dollar (USD)' : 'Chinese Yuan (RMB)' }}</strong>.
          </p>
          <label class="ob-confirm-check">
            <input type="checkbox" v-model="currencyConfirmed" />
            <span>I understand this choice is <strong>permanent</strong> and cannot be changed.</span>
          </label>
        </div>

        <div class="ob-btn-row">
          <button class="ob-btn secondary" @click="currentStep = 0">
            <i class="fas fa-arrow-left mr-2"></i>Back
          </button>
          <button
            class="ob-btn primary"
            :disabled="!selectedCurrency || !currencyConfirmed"
            @click="currentStep = 2"
          >
            Confirm & Continue <i class="fas fa-arrow-right ml-2"></i>
          </button>
        </div>
      </div>

      <!-- Step 3: Profile Basics -->
      <div v-if="currentStep === 2" class="ob-card">
        <h3 class="ob-card-title">
          <i class="fas fa-user-circle mr-2 text-[#5865f2]"></i>Set Up Your Profile
        </h3>
        <p class="ob-card-desc">
          Choose a display name and upload an avatar. You can change these later from your profile settings.
        </p>

        <div class="ob-form-group">
          <label class="ob-label">Display Name</label>
          <input type="text" class="ob-input" placeholder="e.g. John_Doe" value="John_Doe" />
          <span class="ob-hint">This is how other users and mods will see you.</span>
        </div>

        <div class="ob-form-group">
          <label class="ob-label">Avatar</label>
          <div class="ob-avatar-upload">
            <div class="ob-avatar-preview">JD</div>
            <div>
              <button class="ob-btn small secondary">
                <i class="fas fa-upload mr-1"></i>Upload Image
              </button>
              <span class="ob-hint">PNG/JPG, max 2MB. Auto-checked by LLM for policy compliance.</span>
            </div>
          </div>
        </div>

        <div class="ob-form-group">
          <label class="ob-label">Short Bio (optional)</label>
          <textarea class="ob-input" rows="2" placeholder="Tell us a bit about yourself..."></textarea>
          <span class="ob-hint">Auto-moderated: no ads, adult content, or promotion links. Social media links are OK.</span>
        </div>

        <div class="ob-btn-row">
          <button class="ob-btn secondary" @click="currentStep = 1">
            <i class="fas fa-arrow-left mr-2"></i>Back
          </button>
          <button class="ob-btn primary" @click="currentStep = 3">
            Finish Setup <i class="fas fa-check ml-2"></i>
          </button>
        </div>
      </div>

      <!-- Step 4: Done -->
      <div v-if="currentStep === 3" class="ob-card ob-done">
        <div class="ob-done-icon">
          <i class="fas fa-check-circle text-5xl text-green-400"></i>
        </div>
        <h3 class="ob-card-title">You're All Set!</h3>
        <p class="ob-card-desc">
          Your account is ready. You can now browse channels, take training, and start working on tasks.
        </p>
        <div class="ob-summary">
          <div class="ob-summary-row">
            <span class="ob-summary-label">Payout Currency</span>
            <span class="ob-summary-value">{{ selectedCurrency === 'USD' ? '$ USD' : '¥ RMB' }}</span>
            <span class="ob-summary-lock"><i class="fas fa-lock text-[10px]"></i> Locked</span>
          </div>
          <div class="ob-summary-row">
            <span class="ob-summary-label">Display Name</span>
            <span class="ob-summary-value">John_Doe</span>
          </div>
        </div>
        <button class="ob-btn primary" @click="currentStep = 0">
          <i class="fas fa-redo mr-2"></i>Restart Demo
        </button>
      </div>
    </div>
  </SectionCard>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import SectionCard from '../components/ui/SectionCard.vue';

const steps = ['Welcome', 'Currency', 'Profile', 'Done'];
const currentStep = ref(0);
const selectedCurrency = ref<'USD' | 'RMB' | null>(null);
const currencyConfirmed = ref(false);
</script>

<style scoped>
.ob-steps {
  display: flex;
  gap: 8px;
  margin-bottom: 24px;
}
.ob-step {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
  padding: 10px 14px;
  background: #1e1f22;
  border: 1px solid #3f4147;
  border-radius: 8px;
  transition: all 0.2s;
}
.ob-step.active {
  background: rgba(88, 101, 242, 0.1);
  border-color: #5865f2;
}
.ob-step.done {
  background: rgba(87, 242, 135, 0.06);
  border-color: rgba(87, 242, 135, 0.3);
}
.ob-step-num {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #3f4147;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 700;
  color: #949ba4;
  flex-shrink: 0;
}
.ob-step.active .ob-step-num {
  background: #5865f2;
  color: white;
}
.ob-step.done .ob-step-num {
  background: #57f287;
  color: #1e1f22;
}
.ob-step-label {
  font-size: 12px;
  font-weight: 600;
  color: #72767d;
}
.ob-step.active .ob-step-label { color: #f2f3f5; }
.ob-step.done .ob-step-label { color: #57f287; }

.ob-content {
  max-width: 560px;
  margin: 0 auto;
}

.ob-card {
  background: #1e1f22;
  border: 1px solid #3f4147;
  border-radius: 12px;
  padding: 28px;
}
.ob-card-title {
  font-size: 18px;
  font-weight: 700;
  color: #f2f3f5;
  margin-bottom: 8px;
}
.ob-card-desc {
  font-size: 14px;
  color: #949ba4;
  line-height: 1.6;
  margin-bottom: 16px;
}

.ob-welcome-icon {
  text-align: center;
  margin-bottom: 16px;
}

.ob-info-box {
  display: flex;
  align-items: flex-start;
  background: rgba(93, 173, 226, 0.08);
  border: 1px solid rgba(93, 173, 226, 0.2);
  border-radius: 8px;
  padding: 12px 14px;
  font-size: 13px;
  color: #b5bac1;
  margin-bottom: 20px;
}
.ob-info-box i { margin-top: 2px; flex-shrink: 0; }

.ob-warning-box {
  display: flex;
  align-items: flex-start;
  background: rgba(237, 66, 69, 0.08);
  border: 1px solid rgba(237, 66, 69, 0.25);
  border-radius: 8px;
  padding: 12px 14px;
  font-size: 13px;
  color: #ed4245;
  margin-bottom: 20px;
}
.ob-warning-box i { margin-top: 2px; flex-shrink: 0; }

.ob-currency-options {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 16px;
}
.ob-currency-card {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px;
  background: #313338;
  border: 2px solid #3f4147;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.15s;
}
.ob-currency-card:hover {
  border-color: #5865f2;
  background: #35373c;
}
.ob-currency-card.selected {
  border-color: #5865f2;
  background: rgba(88, 101, 242, 0.08);
}
.ob-currency-symbol {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  background: #1e1f22;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  font-weight: 800;
  color: #f59e0b;
  flex-shrink: 0;
}
.ob-currency-info { flex: 1; }
.ob-currency-name {
  font-size: 14px;
  font-weight: 700;
  color: #f2f3f5;
}
.ob-currency-desc {
  font-size: 12px;
  color: #72767d;
  margin-top: 2px;
}
.ob-currency-check {
  color: #5865f2;
  font-size: 20px;
}

.ob-confirm-box {
  background: rgba(250, 166, 26, 0.06);
  border: 1px solid rgba(250, 166, 26, 0.2);
  border-radius: 8px;
  padding: 12px 14px;
  margin-bottom: 16px;
}
.ob-confirm-check {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin-top: 8px;
  font-size: 13px;
  color: #b5bac1;
  cursor: pointer;
}
.ob-confirm-check input { margin-top: 3px; }

.ob-form-group {
  margin-bottom: 16px;
}
.ob-label {
  display: block;
  font-size: 13px;
  font-weight: 600;
  color: #dbdee1;
  margin-bottom: 6px;
}
.ob-input {
  width: 100%;
  padding: 10px 12px;
  background: #313338;
  border: 1px solid #3f4147;
  border-radius: 8px;
  color: #f2f3f5;
  font-size: 14px;
}
.ob-input:focus {
  outline: none;
  border-color: #5865f2;
}
.ob-hint {
  display: block;
  font-size: 11px;
  color: #72767d;
  margin-top: 4px;
}

.ob-avatar-upload {
  display: flex;
  align-items: center;
  gap: 14px;
}
.ob-avatar-preview {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: #5865f2;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 18px;
  font-weight: 700;
  flex-shrink: 0;
}

.ob-btn-row {
  display: flex;
  gap: 10px;
  margin-top: 20px;
}
.ob-btn {
  padding: 10px 20px;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.15s;
}
.ob-btn.primary {
  background: #5865f2;
  color: white;
  flex: 1;
}
.ob-btn.primary:hover { background: #4752c4; }
.ob-btn.primary:disabled {
  background: #3f4147;
  color: #72767d;
  cursor: not-allowed;
}
.ob-btn.secondary {
  background: #35373c;
  color: #b5bac1;
}
.ob-btn.secondary:hover { background: #3f4147; }
.ob-btn.small {
  padding: 6px 14px;
  font-size: 12px;
}

.ob-done {
  text-align: center;
}
.ob-done-icon {
  margin-bottom: 16px;
}
.ob-summary {
  background: #313338;
  border: 1px solid #3f4147;
  border-radius: 8px;
  padding: 14px;
  margin-bottom: 20px;
  text-align: left;
}
.ob-summary-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 0;
}
.ob-summary-row + .ob-summary-row {
  border-top: 1px solid #3f4147;
}
.ob-summary-label {
  font-size: 12px;
  color: #72767d;
  min-width: 120px;
}
.ob-summary-value {
  font-size: 13px;
  font-weight: 600;
  color: #f2f3f5;
  flex: 1;
}
.ob-summary-lock {
  font-size: 10px;
  color: #ed4245;
  background: rgba(237, 66, 69, 0.12);
  padding: 2px 8px;
  border-radius: 4px;
  font-weight: 600;
}
</style>
