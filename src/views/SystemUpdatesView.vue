<template>
  <SectionCard>
    <template #title>System Updates</template>

    <p class="text-sm text-[#949ba4] mb-6">
      Upgrade backlog written as an engineering spec. Sorted by priority. P0 blocks the system. P1 makes it usable. P2 is
      standard. P3 is extra.
    </p>

    <div class="grid md:grid-cols-2 gap-8 mb-8">
      <div class="bg-[#1e1f22] rounded-lg p-6">
        <h3 class="text-xl font-semibold mb-2 text-blue-400">Priority definitions</h3>
        <div class="space-y-3 text-sm text-[#949ba4]">
          <div class="bg-[#313338] rounded-lg p-4 border border-[#3f4147]">
            <div class="font-semibold text-[#f2f3f5] mb-1">P0</div>
            <div>If missing, core flows fail. You cannot operate the system.</div>
          </div>
          <div class="bg-[#313338] rounded-lg p-4 border border-[#3f4147]">
            <div class="font-semibold text-[#f2f3f5] mb-1">P1</div>
            <div>System runs, but critical workflows are incomplete or unsafe.</div>
          </div>
          <div class="bg-[#313338] rounded-lg p-4 border border-[#3f4147]">
            <div class="font-semibold text-[#f2f3f5] mb-1">P2</div>
            <div>Standard platform features expected in production.</div>
          </div>
          <div class="bg-[#313338] rounded-lg p-4 border border-[#3f4147]">
            <div class="font-semibold text-[#f2f3f5] mb-1">P3</div>
            <div>Non-essential product enhancements.</div>
          </div>
        </div>
      </div>

      <div class="bg-[#1e1f22] rounded-lg p-6">
        <h3 class="text-xl font-semibold mb-2 text-blue-400">Spec format</h3>
        <div class="space-y-3 text-sm text-[#949ba4]">
          <div class="bg-[#313338] rounded-lg p-4 border border-[#3f4147]">
            <div class="font-semibold text-[#f2f3f5] mb-1">Rule statements</div>
            <div>Each item describes required behaviour, constraints, and system-enforced rules.</div>
          </div>
          <div class="bg-[#313338] rounded-lg p-4 border border-[#3f4147]">
            <div class="font-semibold text-[#f2f3f5] mb-1">Backend-first enforcement</div>
            <div>Auth, approvals, payouts, and state transitions must be validated on the server.</div>
          </div>
          <div class="bg-[#313338] rounded-lg p-4 border border-[#3f4147]">
            <div class="font-semibold text-[#f2f3f5] mb-1">TDD coverage</div>
            <div>State machines and money flows require automated test coverage to prevent regressions.</div>
          </div>
        </div>
      </div>
    </div>

    <div class="space-y-6">
      <div
        v-for="group in groups"
        :key="group.key"
        class="bg-[#1e1f22] rounded-lg p-6 border border-[#3f4147]"
      >
        <div class="flex items-start justify-between gap-4 mb-4">
          <div>
            <div class="flex items-center gap-3">
              <span
                class="px-2 py-1 rounded text-xs font-semibold border"
                :class="group.badgeClass"
              >
                {{ group.key }}
              </span>
              <h3 class="text-xl font-semibold text-[#f2f3f5]">{{ group.title }}</h3>
            </div>
            <p class="text-sm text-[#949ba4] mt-2">{{ group.description }}</p>
          </div>
        </div>

        <div class="grid md:grid-cols-2 gap-4">
          <div
            v-for="item in group.items"
            :key="item.id"
            class="bg-[#313338] rounded-lg p-4 border border-[#3f4147]"
          >
            <div class="flex items-center justify-between gap-3 mb-2">
              <div class="font-semibold text-[#f2f3f5]">
                {{ item.title }}
              </div>
              <span class="text-xs text-[#949ba4]">ID: {{ item.id }}</span>
            </div>

            <p v-if="item.intent" class="text-sm text-[#949ba4] mb-3">
              <span class="text-[#f2f3f5] font-semibold">Intent:</span>
              {{ item.intent }}
            </p>

            <div v-if="item.requirements?.length" class="mb-3">
              <div class="text-xs uppercase tracking-wide text-[#949ba4] mb-2">Requirements</div>
              <ul class="list-disc pl-5 text-sm text-[#949ba4] space-y-1">
                <li v-for="(r, idx) in item.requirements" :key="idx">{{ r }}</li>
              </ul>
            </div>

            <div v-if="item.rules?.length" class="mb-3">
              <div class="text-xs uppercase tracking-wide text-[#949ba4] mb-2">Rules</div>
              <ul class="list-disc pl-5 text-sm text-[#949ba4] space-y-1">
                <li v-for="(r, idx) in item.rules" :key="idx">{{ r }}</li>
              </ul>
            </div>

            <div v-if="item.notes?.length">
              <div class="text-xs uppercase tracking-wide text-[#949ba4] mb-2">Notes</div>
              <ul class="list-disc pl-5 text-sm text-[#949ba4] space-y-1">
                <li v-for="(n, idx) in item.notes" :key="idx">{{ n }}</li>
              </ul>
            </div>

            <div v-if="item.snippets?.length" class="mt-3 space-y-3">
              <div v-for="(snip, idx) in item.snippets" :key="idx" class="bg-[#1e1f22] rounded-lg p-3 border border-[#3f4147]">
                <div class="text-xs uppercase tracking-wide text-[#949ba4] mb-2">{{ snip.label }}</div>
                <pre class="text-xs text-[#f2f3f5] overflow-auto"><code>{{ snip.code }}</code></pre>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="bg-[#1e1f22] rounded-lg p-6 border border-[#3f4147]">
        <h3 class="text-xl font-semibold mb-2 text-blue-400">Testing expectations</h3>
        <p class="text-sm text-[#949ba4] mb-3">
          These areas must ship with automated coverage because they drive money, permissions, and irreversible state.
        </p>
        <div class="grid md:grid-cols-2 gap-4">
          <div class="bg-[#313338] rounded-lg p-4 border border-[#3f4147]">
            <div class="font-semibold text-[#f2f3f5] mb-2">Must-have suites</div>
            <ul class="list-disc pl-5 text-sm text-[#949ba4] space-y-1">
              <li>Attempt FSM transitions and forbidden transitions</li>
              <li>Approval conflict rules and permission checks</li>
              <li>Payout calculation, monthly batching, and currency handling</li>
              <li>Schema validation failures and error codes</li>
            </ul>
          </div>
          <div class="bg-[#313338] rounded-lg p-4 border border-[#3f4147]">
            <div class="font-semibold text-[#f2f3f5] mb-2">Nice-to-have suites</div>
            <ul class="list-disc pl-5 text-sm text-[#949ba4] space-y-1">
              <li>Tag management filtering and indexing behaviour</li>
              <li>Admin management menu routing and guards</li>
              <li>Export consistency for CSV / XLSX datasets</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </SectionCard>
</template>

<script setup lang="ts">
type Snippet = { label: string; code: string };

type BacklogItem = {
  id: string;
  title: string;
  intent?: string;
  requirements?: string[];
  rules?: string[];
  notes?: string[];
  snippets?: Snippet[];
};

type BacklogGroup = {
  key: "P0" | "P1" | "P2" | "P3";
  title: string;
  description: string;
  badgeClass: string;
  items: BacklogItem[];
};

const groups: BacklogGroup[] = [
  {
    key: "P0",
    title: "Core system integrity",
    description: "If these are missing or wrong, core flows fail and the platform cannot be trusted.",
    badgeClass: "border-red-500/40 text-red-300 bg-red-500/10",
    items: [
      {
        id: "P0-01",
        title: "Strict task JSON schema",
        intent: "Guarantee predictable parsing, validation, and processing for tasks and deliverables.",
        requirements: [
          "Backend must validate tasks on create, update, and import.",
          "Reject tasks that do not conform to schema (fail fast with clear error payload).",
          "Disallow unknown fields unless explicitly allowed (no implicit additionalProperties).",
          "Templates are optional defaults. A task never depends on a template to be valid."
        ],
        rules: [
          "Schema version must be stored per task for forward compatibility.",
          "Deliverables must be strongly typed and validated (type, constraints, counts).",
          "All numeric values must define bounds (min/max), and all strings must define length constraints."
        ],
        snippets: [
          {
            label: "Deliverable types (canonical)",
            code: `deliverable.type ∈ { "structured_text", "image", "video" }`
          },
          {
            label: "Validation rule (conceptual)",
            code: `if (!validate(task, JSON_SCHEMA)) { return 400 { code: "TASK_SCHEMA_INVALID", details } }`
          }
        ]
      },
      {
        id: "P0-02",
        title: "Registration requires backend email confirmation",
        intent: "Prevent fake accounts and ensure identity binding at account creation time.",
        requirements: [
          "Registration creates user in PENDING_VERIFICATION state.",
          "Backend issues a single-use verification token with TTL.",
          "Backend sends verification email automatically."
        ],
        rules: [
          "Token must be signed, time-bounded, single-use.",
          "Login must be blocked until user is VERIFIED.",
          "Rate limit verification email resend."
        ]
      },
      {
        id: "P0-03",
        title: "Approval conflict rule and channel participation constraints",
        intent: "Prevent self-approval abuse and enforce role-based task participation.",
        requirements: [
          "Non-admin users cannot approve their own submitted attempts.",
          "Users can complete tasks only within channels they are a member of.",
          "Moderators may join channels they do not moderate (membership and moderation are separate)."
        ],
        rules: [
          "Server must enforce approval constraints, not the UI.",
          "Approval endpoint must fail with a specific error code when reviewer == submitter.",
          "Channel access must be evaluated at request-time (no client trust)."
        ],
        snippets: [
          {
            label: "Conflict check",
            code: `if (reviewerId === attempt.submitterId && !isAdmin(reviewerId)) reject("SELF_APPROVAL_FORBIDDEN")`
          }
        ]
      },
      {
        id: "P0-04",
        title: "Attempt FSM correctness (retry, appeal, paid invariants)",
        intent: "Make attempt lifecycle deterministic and auditable across review, appeal, and payment.",
        requirements: [
          "Attempt state transitions must be enforced by backend FSM rules.",
          "When disapproved, UI must provide Try Again and Appeal actions (if allowed).",
          "Task-level attempt limit must be configurable. Default = 5."
        ],
        rules: [
          "If a rejected attempt is appealed and there is no other approved attempt, it may become the approved attempt.",
          "attempt.PAID implies task.PAID (attempt paid equals task paid).",
          "Tasks do not need to be locked before approval (locking is optional moderation control)."
        ],
        snippets: [
          {
            label: "States (example)",
            code: `DRAFT → IN_PROGRESS → SUBMITTED → APPROVED|REJECTED → (APPEALED?) → PAID`
          }
        ]
      }
    ]
  },
  {
    key: "P1",
    title: "Operational completeness",
    description: "System runs, but key workflows are incomplete or unsafe without these.",
    badgeClass: "border-yellow-500/40 text-yellow-200 bg-yellow-500/10",
    items: [
      {
        id: "P1-01",
        title: "Supermod audit before payout + monthly payouts",
        intent: "Catch bad approvals before money moves; ensure payout cadence is controlled.",
        requirements: [
          "Supermod can audit approved work prior to payout execution.",
          "Payouts execute on a monthly batch cycle.",
          "Audit outcome can block or reverse an approval prior to payout."
        ],
        rules: [
          "Audit must be immutable/logged (who, when, decision, reason).",
          "Payout batch must be reproducible from ledger records."
        ]
      },
      {
        id: "P1-02",
        title: "Finance page for admin (multi-currency, payouts button)",
        intent: "Provide operational tools for admin to compute and mark payouts.",
        requirements: [
          "Admin-only finance interface must exist.",
          "Must calculate money owed, show balances, and execute payouts via a button.",
          "Must support two currencies, ideally split into two views or tabs."
        ],
        rules: [
          "No external payout confirmation API required for the button (internal state update).",
          "All payout operations must be recorded as ledger events (append-only)."
        ]
      },
      {
        id: "P1-03",
        title: "Review tasks: connect to another channel (future-ready)",
        intent: "Review tasks depend on richer routing so review can happen in dedicated channels.",
        requirements: [
          "Review task can reference a separate channel for execution.",
          "Task UI must show linked review channel context."
        ],
        notes: [
          "Marked as future in notes, but call out as P1 if reviews are core to operation."
        ]
      },
      {
        id: "P1-04",
        title: "Review tasks: multi-currency and tiered selections",
        intent: "Review system must support tiering and multiple currency outputs.",
        requirements: [
          "Review attempt can encode tier outcome (tierId / rating).",
          "Review attempt can encode payout in two currencies.",
          "Tier selection must drive payout calculation deterministically."
        ],
        rules: [
          "Tier definition must be part of task schema (not hardcoded in UI).",
          "Changing tiers after submissions must be versioned."
        ]
      }
    ]
  },
  {
    key: "P2",
    title: "Standard production features",
    description: "Expected functionality for a complete platform experience.",
    badgeClass: "border-blue-500/40 text-blue-200 bg-blue-500/10",
    items: [
      {
        id: "P2-01",
        title: "Task management pricing: two currencies + optional tiered pricing",
        intent: "Let creators/admin define payout structure cleanly within tasks.",
        requirements: [
          "Task must store base price in two currencies.",
          "Task may store tiered prices (optional), also in two currencies.",
          "Attempt must record tier selection when applicable."
        ]
      },
      {
        id: "P2-02",
        title: "Deliverable slots restricted to text, images, pictures, videos",
        intent: "Keep deliverables strongly typed and easy to validate.",
        requirements: [
          "Deliverables must only be one of: structured text, image/picture, video.",
          "Task model must explicitly include pictures as a supported format."
        ],
        rules: [
          "Each deliverable must define constraints (count, file formats, max size)."
        ]
      },
      {
        id: "P2-03",
        title: "Unread messages, reply, banning people (baseline moderation)",
        intent: "Complete the minimum viable messaging/moderation layer.",
        requirements: [
          "Unread count and read markers per channel.",
          "Message reply threading or quote-reply.",
          "User moderation actions: ban, mute, timeout with audit log."
        ]
      },
      {
        id: "P2-04",
        title: "Tag management",
        intent: "Enable discoverability, routing, and permissions via tags.",
        requirements: [
          "Create/edit/delete tags.",
          "Assign tags to channels and tasks.",
          "Use tags for access gating and filtering."
        ]
      }
    ]
  },
  {
    key: "P3",
    title: "Enhancements",
    description: "Nice-to-have features that improve experience but do not block operation.",
    badgeClass: "border-zinc-400/40 text-zinc-200 bg-zinc-500/10",
    items: [
      {
        id: "P3-01",
        title: "Automation for Excel export (later)",
        intent: "Export datasets for ops reporting and audits.",
        requirements: [
          "Export tasks/attempts/ledger to CSV/XLSX.",
          "Admin-only access."
        ]
      },
      {
        id: "P3-02",
        title: "Create training/test UI",
        intent: "Provide training tasks to onboard and evaluate contributors without payouts.",
        requirements: [
          "Training task type with no payout.",
          "Feedback loop for submissions."
        ]
      },
      {
        id: "P3-03",
        title: "Management dropdown grouping",
        intent: "Reduce sidebar clutter by grouping admin modules.",
        requirements: [
          "Group: tag management, channel management, task template management under a single dropdown."
        ]
      },
      {
        id: "P3-04",
        title: "Whistles and bells",
        intent: "Engagement and collaboration extras.",
        requirements: [
          "Emoji reactions.",
          "Discussion channel / threads."
        ]
      },
      {
        id: "P3-05",
        title: "Admin system settings page",
        intent: "Operational control panel for runtime configuration.",
        requirements: [
          "LLM keys and model selection.",
          "Custom server config.",
          "LLM usage visibility.",
          "Reboot system and maintenance mode toggle.",
          "CPU / memory / disk settings visibility (or controls if supported)."
        ]
      }
    ]
  }
];
</script>