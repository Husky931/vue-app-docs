import { ref, computed, onUnmounted } from 'vue';

export type TaskState = 'draft' | 'active' | 'locked' | 'approved' | 'paid' | 'archived';
export type AttemptState = 'submitted' | 'approved' | 'rejected' | 'blocked' | 'paid';

export interface Transition {
  target: string;
  label: string;
  description: string;
  couplingNote?: string;
}

const taskTransitions: Record<TaskState, Transition[]> = {
  draft: [
    { target: 'active', label: 'Publish', description: 'Mod publishes the task to its channel, making it visible for creators to submit attempts.' },
    { target: 'archived', label: 'Cancel', description: 'Mod discards the draft before it was ever published.' }
  ],
  active: [
    { target: 'draft', label: 'Pull Back', description: 'Mod pulls the task back to draft for editing. Existing in-progress attempts are NOT cancelled — they remain but no new attempts are accepted.' },
    { target: 'locked', label: 'Lock (Near-Perfect)', description: 'A mod determines one attempt is very close to approval and locks the task. The creator gets exclusive 48-hour access to revise and resubmit.', couplingNote: 'While locked: no other creators can submit new attempts. The locked creator\'s revision attempts are NOT deducted from their attempt count.' },
    { target: 'approved', label: 'Winner Chosen', description: 'Triggered automatically when one attempt is approved by a mod/supermod.', couplingNote: 'When an attempt is approved, the task moves to APPROVED and all other attempts are automatically rejected.' },
    { target: 'archived', label: 'Cancel', description: 'Mod cancels the task while it is live. All pending attempts become invalid.' }
  ],
  locked: [
    { target: 'approved', label: 'QA Pass (Revised)', description: 'The locked creator submitted a revised deliverable within 48h and it passes QA.', couplingNote: 'The winning attempt moves to APPROVED. All other attempts are auto-rejected. Lock timer is cleared.' },
    { target: 'active', label: 'Timer Expired', description: 'The 48-hour lock window elapsed without a passing revision. Task reopens for all creators.', couplingNote: 'The creator\'s attempt count is restored to what it was before the lock. All creators can submit again.' },
    { target: 'active', label: 'Mod Unlock', description: 'A mod manually releases the lock before the timer expires, reopening the task for everyone.' },
    { target: 'archived', label: 'Cancel', description: 'Mod cancels the locked task. Lock is cleared and all pending attempts become invalid.' }
  ],
  approved: [
    { target: 'paid', label: 'Process Payment', description: 'Admin/system processes the bounty payout for the winning attempt.', couplingNote: 'The winning attempt also transitions to PAID.' }
  ],
  paid: [
    { target: 'archived', label: 'Archive', description: 'Terminal housekeeping — task is moved to archive after payment is complete.' }
  ],
  archived: []
};

const attemptTransitions: Record<AttemptState, Transition[]> = {
  submitted: [
    { target: 'approved', label: 'QA Pass', description: 'Mod reviews the deliverable and approves it. Bounty is credited to the creator\'s ledger.', couplingNote: 'Task moves to APPROVED. All other attempts for this task are auto-rejected.' },
    { target: 'rejected', label: 'QA Fail', description: 'Mod reviews the deliverable and rejects it, providing a reason.' }
  ],
  approved: [
    { target: 'rejected', label: 'Senior Audit Reject', description: 'A supermod/admin audits the previously approved work and reverses the approval. Bounty is clawed back from the creator\'s ledger.', couplingNote: 'Task may revert to ACTIVE if no other attempt is approved, allowing new attempts.' },
    { target: 'paid', label: 'Payment Sent', description: 'Bounty payout is processed. Terminal state for the attempt.', couplingNote: 'Task also transitions to PAID.' }
  ],
  rejected: [
    { target: 'submitted', label: 'Resubmit', description: 'Creator uploads a new deliverable and resubmits for review (if retries are allowed for this task).' },
    { target: 'blocked', label: 'Block', description: 'Creator has too many failed attempts. System blocks them from this task to prevent spam/random guessing.' }
  ],
  blocked: [],
  paid: []
};

export function useStateMachine() {
  const selectedTaskState = ref<TaskState | null>(null);
  const selectedAttemptState = ref<AttemptState | null>(null);

  // Lock-related state
  const isLocked = ref(false);
  const lockTimerRemaining = ref(0); // seconds remaining
  const lockHolder = ref<string | null>(null); // username of person who locked
  let lockInterval: ReturnType<typeof setInterval> | null = null;

  function startLockTimer() {
    isLocked.value = true;
    lockTimerRemaining.value = 48 * 60 * 60; // 48 hours in seconds
    lockHolder.value = 'Creator_X'; // mock user
    if (lockInterval) clearInterval(lockInterval);
    lockInterval = setInterval(() => {
      lockTimerRemaining.value--;
      if (lockTimerRemaining.value <= 0) {
        expireLock();
      }
    }, 1000);
  }

  function clearLockTimer() {
    isLocked.value = false;
    lockTimerRemaining.value = 0;
    lockHolder.value = null;
    if (lockInterval) {
      clearInterval(lockInterval);
      lockInterval = null;
    }
  }

  function expireLock() {
    // Timer expired → task goes back to active
    if (selectedTaskState.value === 'locked') {
      selectedTaskState.value = 'active';
    }
    clearLockTimer();
  }

  onUnmounted(() => {
    if (lockInterval) clearInterval(lockInterval);
  });

  // Attempt FSM is only interactive when task is in a state where attempts exist
  const attemptEnabled = computed(() => {
    const s = selectedTaskState.value;
    return s === 'active' || s === 'locked' || s === 'approved';
  });

  const taskTransitionsForState = computed(() => {
    if (!selectedTaskState.value) return [];
    return taskTransitions[selectedTaskState.value] || [];
  });

  const attemptTransitionsForState = computed(() => {
    if (!attemptEnabled.value || !selectedAttemptState.value) return [];
    return attemptTransitions[selectedAttemptState.value] || [];
  });

  function selectTaskState(state: TaskState) {
    selectedTaskState.value = state;
    // When task moves to a state where attempts don't exist, clear attempt
    if (state !== 'active' && state !== 'locked' && state !== 'approved') {
      selectedAttemptState.value = null;
    }
  }

  function selectAttemptState(state: AttemptState) {
    if (!attemptEnabled.value) return;
    selectedAttemptState.value = state;
  }

  function transitionTask(target: TaskState) {
    const prevTask = selectedTaskState.value;
    selectedTaskState.value = target;

    // Lock transitions
    if (target === 'locked' && prevTask === 'active') {
      startLockTimer();
      // Attempt stays as-is (submitted) — creator keeps working on it
      return;
    }
    if (prevTask === 'locked' && target === 'active') {
      // Timer expired or mod unlock — task reopens
      clearLockTimer();
      return;
    }
    if (prevTask === 'locked' && target === 'approved') {
      // QA pass while locked
      clearLockTimer();
      selectedAttemptState.value = 'approved';
      return;
    }
    if (prevTask === 'locked' && target === 'archived') {
      clearLockTimer();
      selectedAttemptState.value = null;
      return;
    }

    // Coupling: task state changes affect attempt
    if (target === 'draft' || target === 'archived') {
      // No attempts in draft or archived
      selectedAttemptState.value = null;
    } else if (target === 'paid' && selectedAttemptState.value === 'approved') {
      // Task paid → winning attempt also paid
      selectedAttemptState.value = 'paid';
    }
  }

  function transitionAttempt(target: AttemptState) {
    if (!attemptEnabled.value) return;
    const prevAttempt = selectedAttemptState.value;
    selectedAttemptState.value = target;

    // Coupling: attempt state changes affect task
    if (target === 'approved' && prevAttempt === 'submitted') {
      // Attempt approved by mod → task moves to APPROVED
      if (selectedTaskState.value === 'locked') {
        clearLockTimer();
      }
      selectedTaskState.value = 'approved';
    } else if (target === 'rejected' && prevAttempt === 'approved') {
      // Senior audit reject → task reverts to ACTIVE (reopened)
      selectedTaskState.value = 'active';
    } else if (target === 'paid' && prevAttempt === 'approved') {
      // Attempt payment sent → task also moves to PAID
      selectedTaskState.value = 'paid';
    }
  }

  function resetAll() {
    selectedTaskState.value = null;
    selectedAttemptState.value = null;
    clearLockTimer();
  }

  return {
    selectedTaskState,
    selectedAttemptState,
    attemptEnabled,
    taskTransitionsForState,
    attemptTransitionsForState,
    taskTransitions,
    attemptTransitions,
    isLocked,
    lockTimerRemaining,
    lockHolder,
    selectTaskState,
    selectAttemptState,
    transitionTask,
    transitionAttempt,
    resetAll
  };
}