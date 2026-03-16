<template>
  <SectionCard>
    <template #title>State Machines</template>
    <template #subtitle>Task and Attempt lifecycles are tightly coupled. Click states to explore transitions, or switch to the XState tab for developer reference.</template>

    <!-- View Toggle -->
    <div class="flex space-x-3 mb-6">
      <button
        @click="viewMode = 'interactive'"
        class="px-5 py-2 rounded-lg font-medium transition text-sm"
        :class="viewMode === 'interactive' ? 'bg-[#5865f2] text-white' : 'bg-[#35373c] text-[#949ba4] hover:bg-[#3f4147]'"
      >
        <i class="fas fa-hand-pointer mr-2"></i>Interactive View
      </button>
      <button
        @click="viewMode = 'xstate'"
        class="px-5 py-2 rounded-lg font-medium transition text-sm"
        :class="viewMode === 'xstate' ? 'bg-[#5865f2] text-white' : 'bg-[#35373c] text-[#949ba4] hover:bg-[#3f4147]'"
      >
        <i class="fas fa-code mr-2"></i>XState Code
      </button>
      <button
        v-if="viewMode === 'interactive'"
        @click="resetAll"
        class="px-4 py-2 bg-[#35373c] text-[#949ba4] rounded-lg hover:bg-[#3f4147] transition text-sm ml-auto"
      >
        <i class="fas fa-undo mr-1"></i>Reset
      </button>
    </div>

    <!-- ==================== INTERACTIVE VIEW ==================== -->
    <div v-if="viewMode === 'interactive'">

      <!-- Coupling Rules Banner -->
      <div class="mb-6 p-4 bg-amber-500/10 border border-amber-500/20 rounded-lg">
        <h4 class="font-semibold text-amber-400 text-sm mb-2"><i class="fas fa-link mr-1"></i>How Task &amp; Attempt FSMs Are Coupled</h4>
        <ul class="text-xs text-amber-300 space-y-1">
          <li><strong>Attempts only exist when Task is ACTIVE or LOCKED</strong> — creators can only submit work while the task is live or locked (locked creator only).</li>
          <li><strong>Task ACTIVE → LOCKED</strong> — when a mod sees a near-perfect attempt, the task itself moves to LOCKED. The creator gets 48h exclusive access; no other creators can submit. Revision attempts are free (not deducted).</li>
          <li><strong>Task LOCKED → ACTIVE (timer expired / mod unlock)</strong> — if the 48h window passes or a mod manually unlocks, the task reopens for everyone.</li>
          <li><strong>Attempt APPROVED → Task APPROVED</strong> — when one attempt wins (from ACTIVE or LOCKED), the task moves to APPROVED and all other attempts are auto-rejected.</li>
          <li><strong>Attempt APPROVED → REJECTED (senior audit)</strong> — if the audit reverses the approval, the task may revert to ACTIVE, reopening it for new attempts.</li>
          <li><strong>Task PAID ↔ Attempt PAID</strong> — payment is processed at both levels simultaneously.</li>
        </ul>
      </div>

      <!-- TASK FSM -->
      <div class="mb-8">
        <h3 class="text-lg font-semibold mb-4 text-blue-400">
          <i class="fas fa-project-diagram mr-2"></i>Task Lifecycle
          <span class="text-sm font-normal text-[#72767d] ml-2">— the contest: from draft to payout</span>
        </h3>
        <div class="bg-[#1e1f22] rounded-lg p-6">
          <!-- Lock Timer Banner -->
          <div v-if="isLocked" class="mb-6 p-4 bg-orange-500/15 border border-orange-500/30 rounded-lg flex items-center justify-between">
            <div class="flex items-center">
              <i class="fas fa-lock text-orange-400 text-lg mr-3"></i>
              <div>
                <div class="font-semibold text-orange-300 text-sm">Task LOCKED — exclusive revision window for {{ lockHolder }}</div>
                <div class="text-xs text-orange-200/70">No other submissions accepted. Revision attempts not deducted from creator's count.</div>
              </div>
            </div>
            <div class="text-right">
              <div class="font-mono text-orange-300 text-lg font-bold">{{ formattedLockTimer }}</div>
              <div class="text-xs text-orange-200/50">remaining</div>
            </div>
          </div>

          <!-- State Nodes -->
          <div class="grid grid-cols-6 gap-3 mb-6">
            <div
              v-for="state in taskStateNodes"
              :key="state.value"
              @click="selectTaskState(state.value as TaskState)"
              class="p-4 rounded-lg text-center cursor-pointer border-2 transition-all"
              :class="[
                selectedTaskState === state.value
                  ? 'border-blue-500 ring-2 ring-blue-300 ' + state.activeColor
                  : 'border-transparent ' + state.color
              ]"
            >
              <i :class="['fas', state.icon, 'text-2xl mb-2']"></i>
              <div class="font-semibold text-sm">{{ state.label }}</div>
              <div class="text-xs text-[#72767d] mt-1">{{ state.description }}</div>
            </div>
          </div>

          <!-- Transition Details -->
          <div class="bg-[#313338] rounded-lg p-4 border border-[#3f4147]">
            <h4 class="font-semibold text-sm mb-3">
              <span v-if="!selectedTaskState" class="text-[#72767d]">Click a task state above to see its transitions</span>
              <span v-else>Transitions from <span class="text-blue-600">{{ selectedTaskState.toUpperCase() }}</span></span>
            </h4>
            <div v-if="taskTransitionsForState.length === 0 && selectedTaskState" class="text-sm text-[#72767d] italic">
              Terminal state — no outgoing transitions.
            </div>
            <div v-else class="space-y-3">
              <div
                v-for="t in taskTransitionsForState"
                :key="t.target"
                class="p-3 border border-[#3f4147] rounded-lg hover:bg-blue-500/10 cursor-pointer transition-colors"
                @click="transitionTask(t.target as any)"
              >
                <div class="flex items-center justify-between mb-1">
                  <div class="flex items-center">
                    <i class="fas fa-arrow-right text-blue-500 mr-2"></i>
                    <span class="font-semibold text-sm">{{ t.label }}</span>
                    <span class="text-xs text-[#72767d] ml-2">→ {{ t.target.toUpperCase() }}</span>
                  </div>
                </div>
                <p class="text-xs text-[#949ba4] ml-6">{{ t.description }}</p>
                <p v-if="t.couplingNote" class="text-xs text-amber-400 ml-6 mt-1">
                  <i class="fas fa-link mr-1"></i>{{ t.couplingNote }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- ATTEMPT FSM -->
      <div class="mb-8 relative">
        <h3 class="text-lg font-semibold mb-4" :class="attemptEnabled ? 'text-purple-400' : 'text-[#72767d]'">
          <i class="fas fa-user-edit mr-2"></i>Attempt Lifecycle
          <span class="text-sm font-normal ml-2" :class="attemptEnabled ? 'text-[#72767d]' : 'text-[#72767d]'">— the entry: a creator's submission for one task</span>
          <span v-if="!attemptEnabled" class="ml-3 text-xs font-normal bg-[#35373c] text-[#72767d] px-2 py-1 rounded">
            <i class="fas fa-lock mr-1"></i>Task must be ACTIVE or LOCKED to interact
          </span>
          <span v-if="attemptEnabled && selectedTaskState" class="ml-3 text-xs font-normal bg-green-500/15 text-green-300 px-2 py-1 rounded">
            <i class="fas fa-unlock mr-1"></i>Linked to task: {{ selectedTaskState.toUpperCase() }}
          </span>
        </h3>

        <div class="rounded-lg p-6 transition-all" :class="attemptEnabled ? 'bg-[#1e1f22]' : 'bg-[#1e1f22] opacity-60'">
          <!-- Disabled overlay message -->
          <div v-if="!attemptEnabled" class="mb-4 p-3 bg-[#313338] border border-[#3f4147] rounded-lg text-center">
            <i class="fas fa-info-circle text-[#72767d] mr-2"></i>
            <span class="text-sm text-[#949ba4]">Select <strong>ACTIVE</strong> or <strong>LOCKED</strong> in the Task Lifecycle above to enable the Attempt FSM.</span>
          </div>

          <!-- State Nodes -->
          <div class="grid grid-cols-5 gap-4 mb-6">
            <div
              v-for="state in attemptStateNodes"
              :key="state.value"
              @click="attemptEnabled && selectAttemptState(state.value as AttemptState)"
              class="p-4 rounded-lg text-center border-2 transition-all"
              :class="[
                !attemptEnabled
                  ? 'border-transparent bg-[#35373c] cursor-not-allowed'
                  : selectedAttemptState === state.value
                    ? 'border-purple-500 ring-2 ring-purple-300 cursor-pointer ' + state.activeColor
                    : 'border-transparent cursor-pointer ' + state.color
              ]"
            >
              <i :class="['fas', state.icon, 'text-2xl mb-2']" :style="!attemptEnabled ? 'opacity: 0.4' : ''"></i>
              <div class="font-semibold text-sm">{{ state.label }}</div>
              <div class="text-xs mt-1" :class="attemptEnabled ? 'text-[#72767d]' : 'text-[#72767d]'">{{ state.description }}</div>
            </div>
          </div>

          <!-- Transition Details -->
          <div class="bg-[#313338] rounded-lg p-4 border border-[#3f4147]">
            <h4 class="font-semibold text-sm mb-3">
              <span v-if="!attemptEnabled" class="text-[#72767d]">Attempt FSM is inactive — task is not in ACTIVE or LOCKED state</span>
              <span v-else-if="!selectedAttemptState" class="text-[#72767d]">Click an attempt state above to see its transitions</span>
              <span v-else>Transitions from <span class="text-purple-600">{{ selectedAttemptState.toUpperCase() }}</span></span>
            </h4>
            <div v-if="attemptEnabled && attemptTransitionsForState.length === 0 && selectedAttemptState" class="text-sm text-[#72767d] italic">
              Terminal state — no outgoing transitions.
            </div>
            <div v-if="attemptEnabled" class="space-y-3">
              <div
                v-for="t in attemptTransitionsForState"
                :key="t.target"
                class="p-3 border border-[#3f4147] rounded-lg hover:bg-purple-500/10 cursor-pointer transition-colors"
                @click="transitionAttempt(t.target as any)"
              >
                <div class="flex items-center justify-between mb-1">
                  <div class="flex items-center">
                    <i class="fas fa-arrow-right text-purple-500 mr-2"></i>
                    <span class="font-semibold text-sm">{{ t.label }}</span>
                    <span class="text-xs text-[#72767d] ml-2">→ {{ t.target.toUpperCase() }}</span>
                  </div>
                </div>
                <p class="text-xs text-[#949ba4] ml-6">{{ t.description }}</p>
                <p v-if="t.couplingNote" class="text-xs text-amber-400 ml-6 mt-1">
                  <i class="fas fa-link mr-1"></i>{{ t.couplingNote }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Key Rules -->
      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div class="p-4 bg-blue-500/10 rounded-lg">
          <h4 class="font-semibold text-blue-400 mb-2 text-sm"><i class="fas fa-flag-checkered mr-2"></i>The Race</h4>
          <p class="text-xs text-blue-300">Multiple creators can work on the same task simultaneously. First approved submission wins; all others are auto-rejected.</p>
        </div>
        <div class="p-4 bg-orange-500/10 rounded-lg">
          <h4 class="font-semibold text-orange-400 mb-2 text-sm"><i class="fas fa-lock mr-2"></i>Lock (Near-Perfect)</h4>
          <p class="text-xs text-orange-300">When an attempt is almost perfect, a mod can lock it — giving the creator exclusive 48h to revise. No other submissions accepted; revision attempts are free (not deducted). If the timer expires without a pass, it releases back to the open pool.</p>
        </div>
        <div class="p-4 bg-purple-500/10 rounded-lg">
          <h4 class="font-semibold text-purple-400 mb-2 text-sm"><i class="fas fa-shield-alt mr-2"></i>Senior Audit</h4>
          <p class="text-xs text-purple-300">After mod approval, a supermod can still reject the work (approved → rejected). This prevents bad work from being paid and can reopen the task.</p>
        </div>
        <div class="p-4 bg-red-500/10 rounded-lg">
          <h4 class="font-semibold text-red-400 mb-2 text-sm"><i class="fas fa-ban mr-2"></i>Spam Protection</h4>
          <p class="text-xs text-red-300">Creators get blocked from a task after too many rejected resubmissions, preventing random guessing or low-effort spam.</p>
        </div>
      </div>
    </div>

    <!-- ==================== XSTATE CODE VIEW ==================== -->
    <div v-if="viewMode === 'xstate'">
      <p class="text-sm text-[#949ba4] mb-4">
        Reference XState v5 machine definitions for developers. These define the exact states, transitions, and coupling guards.
      </p>

      <!-- Task Machine -->
      <div class="mb-8">
        <h3 class="text-lg font-semibold mb-3 text-blue-400"><i class="fas fa-project-diagram mr-2"></i>Task Machine</h3>
        <pre class="bg-gray-900 text-green-400 rounded-lg p-6 text-sm overflow-x-auto leading-relaxed"><code>import { createMachine } from 'xstate';

const taskMachine = createMachine({
  id: 'task',
  initial: 'draft',
  states: {
    draft: {
      on: {
        PUBLISH:  'active',   // Mod publishes to channel
        CANCEL:   'archived'  // Discard before publishing
      }
    },
    active: {
      on: {
        PULL_BACK:      'draft',     // Mod pulls back for editing
        LOCK:           'locked',    // Mod locks a near-perfect attempt
        ATTEMPT_WON:    'approved',  // An attempt was approved
        CANCEL:         'archived'   // Cancel live task
      }
    },
    locked: {
      // 48h exclusive revision window for one creator
      // No new submissions from others; revision attempts not deducted
      on: {
        QA_PASS:        'approved',  // Revised attempt passes QA
        TIMER_EXPIRED:  'active',    // 48h elapsed → reopens for all
        MOD_UNLOCK:     'active',    // Mod manually releases lock
        CANCEL:         'archived'   // Cancel while locked
      }
    },
    approved: {
      on: {
        PROCESS_PAYMENT: 'paid',     // Bounty payout processed
        AUDIT_REVERSED:  'active'    // Senior audit reversal reopens task
      }
    },
    paid: {
      on: {
        ARCHIVE: 'archived'          // Terminal housekeeping
      }
    },
    archived: {
      type: 'final'
    }
  }
});</code></pre>
      </div>

      <!-- Attempt Machine -->
      <div class="mb-8">
        <h3 class="text-lg font-semibold mb-3 text-purple-400"><i class="fas fa-user-edit mr-2"></i>Attempt Machine</h3>
        <pre class="bg-gray-900 text-green-400 rounded-lg p-6 text-sm overflow-x-auto leading-relaxed"><code>import { createMachine } from 'xstate';

const attemptMachine = createMachine({
  id: 'attempt',
  initial: 'submitted',
  states: {
    submitted: {
      on: {
        QA_PASS: 'approved',   // Mod approves deliverable
        QA_FAIL: 'rejected'    // Mod rejects deliverable
      }
    },
    approved: {
      on: {
        SENIOR_AUDIT_REJECT: 'rejected',  // Supermod reverses approval
        PAYMENT_SENT:        'paid'       // Bounty payout processed
      }
    },
    rejected: {
      on: {
        RESUBMIT: 'submitted',  // Creator uploads new deliverable
        BLOCK:    'blocked'     // Too many failures → blocked
      }
    },
    blocked: {
      type: 'final'
    },
    paid: {
      type: 'final'
    }
  }
});</code></pre>
      </div>

      <!-- Coupling Logic -->
      <div>
        <h3 class="text-lg font-semibold mb-3 text-amber-400"><i class="fas fa-link mr-2"></i>Coupling Logic (Pseudo-code)</h3>
        <pre class="bg-gray-900 text-amber-300 rounded-lg p-6 text-sm overflow-x-auto leading-relaxed"><code>// When a mod locks a near-perfect attempt (TASK-level state):
function onTaskLocked(taskId: string, attemptId: string, creatorId: string) {
  // 1. Move the TASK to LOCKED
  taskMachine.send({ type: 'LOCK' });

  // 2. Start 48h countdown timer on the task
  task.lockedBy = creatorId;
  task.lockedAttemptId = attemptId;
  task.lockExpiresAt = now() + 48h;

  // 3. Snapshot creator's attempt count (revisions are free)
  task.attemptCountSnapshot = creator.attemptCount;
}

// When the 48h lock timer expires:
function onLockTimerExpired(taskId: string) {
  // 1. Move task back to ACTIVE
  taskMachine.send({ type: 'TIMER_EXPIRED' });  // LOCKED → ACTIVE

  // 2. Restore creator's attempt count
  creator.attemptCount = task.attemptCountSnapshot;

  // 3. Clear lock metadata — task reopens for all
  task.lockedBy = null;
  task.lockExpiresAt = null;
}

// When an attempt is approved (from ACTIVE or LOCKED):
function onAttemptApproved(taskId: string, winningAttemptId: string) {
  // 1. If task was locked, clear the lock
  if (task.state === 'locked') {
    clearLockTimer(taskId);
  }

  // 2. Move the task to APPROVED
  taskMachine.send({ type: 'ATTEMPT_WON' });  // or QA_PASS from locked

  // 3. Auto-reject all other attempts for this task
  const otherAttempts = getAttempts(taskId).filter(a =&gt; a.id !== winningAttemptId);
  for (const attempt of otherAttempts) {
    attempt.send({ type: 'QA_FAIL' });
  }
}

// Guard: can this creator submit?
function canSubmitAttempt(task: Task, creatorId: string): boolean {
  if (task.state === 'active') return true;
  if (task.state === 'locked' &amp;&amp; task.lockedBy === creatorId) return true;
  return false;
}

// When a senior audit reverses an approved attempt:
function onSeniorAuditReject(taskId: string) {
  attemptMachine.send({ type: 'SENIOR_AUDIT_REJECT' });
  if (!hasApprovedAttempt(taskId)) {
    taskMachine.send({ type: 'AUDIT_REVERSED' });  // APPROVED → ACTIVE
  }
}

// When payment is processed:
function onPaymentProcessed(taskId: string, attemptId: string) {
  taskMachine.send({ type: 'PROCESS_PAYMENT' });    // task → PAID
  attemptMachine.send({ type: 'PAYMENT_SENT' });    // attempt → PAID
}</code></pre>
      </div>
    </div>
  </SectionCard>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useStateMachine } from '../composables/useStateMachine';
import type { TaskState, AttemptState } from '../composables/useStateMachine';
import SectionCard from '../components/ui/SectionCard.vue';

const viewMode = ref<'interactive' | 'xstate'>('interactive');

const {
  selectedTaskState,
  selectedAttemptState,
  attemptEnabled,
  taskTransitionsForState,
  attemptTransitionsForState,
  isLocked,
  lockTimerRemaining,
  lockHolder,
  selectTaskState,
  selectAttemptState,
  transitionTask,
  transitionAttempt,
  resetAll
} = useStateMachine();

const formattedLockTimer = computed(() => {
  const total = lockTimerRemaining.value;
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return `${h}h ${m.toString().padStart(2, '0')}m ${s.toString().padStart(2, '0')}s`;
});

interface StateNode {
  value: string;
  label: string;
  description: string;
  icon: string;
  color: string;
  activeColor: string;
}

const taskStateNodes: StateNode[] = [
  { value: 'draft', label: 'DRAFT', description: 'Being written by mod', icon: 'fa-edit', color: 'bg-[#35373c] hover:bg-[#3f4147]', activeColor: 'bg-blue-500/20' },
  { value: 'active', label: 'ACTIVE', description: 'Open for attempts', icon: 'fa-play-circle', color: 'bg-green-500/15 hover:bg-green-500/25', activeColor: 'bg-green-500/25' },
  { value: 'locked', label: 'LOCKED', description: 'Near-perfect, 48h exclusive', icon: 'fa-lock', color: 'bg-orange-500/15 hover:bg-orange-500/25', activeColor: 'bg-orange-500/25' },
  { value: 'approved', label: 'APPROVED', description: 'Winner chosen', icon: 'fa-check-circle', color: 'bg-blue-500/15 hover:bg-blue-500/25', activeColor: 'bg-blue-500/25' },
  { value: 'paid', label: 'PAID', description: 'Bounty processed', icon: 'fa-dollar-sign', color: 'bg-yellow-500/15 hover:bg-yellow-500/25', activeColor: 'bg-yellow-500/25' },
  { value: 'archived', label: 'ARCHIVED', description: 'Terminal / cancelled', icon: 'fa-archive', color: 'bg-[#35373c] hover:bg-[#3f4147]', activeColor: 'bg-[#3f4147]' }
];

const attemptStateNodes: StateNode[] = [
  { value: 'submitted', label: 'SUBMITTED', description: 'Under mod review', icon: 'fa-paper-plane', color: 'bg-purple-500/15 hover:bg-purple-500/25', activeColor: 'bg-purple-500/25' },
  { value: 'approved', label: 'APPROVED', description: 'QA passed', icon: 'fa-trophy', color: 'bg-green-500/15 hover:bg-green-500/25', activeColor: 'bg-green-500/25' },
  { value: 'rejected', label: 'REJECTED', description: 'QA failed', icon: 'fa-times-circle', color: 'bg-red-500/15 hover:bg-red-500/25', activeColor: 'bg-red-500/25' },
  { value: 'blocked', label: 'BLOCKED', description: 'Too many fails', icon: 'fa-ban', color: 'bg-[#35373c] hover:bg-[#3f4147]', activeColor: 'bg-[#3f4147]' },
  { value: 'paid', label: 'PAID', description: 'Money sent', icon: 'fa-coins', color: 'bg-yellow-500/15 hover:bg-yellow-500/25', activeColor: 'bg-yellow-500/25' }
];
</script>