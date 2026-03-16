<template>
  <SectionCard>
    <template #title>Product Overview</template>
    <template #subtitle>Content Creator Hub — A crowdsourcing platform for content production at scale</template>

    <!-- Section 1: What Is This System? (Our Purpose) -->
    <div class="mb-10">
      <h3 class="text-xl font-semibold mb-4 text-blue-400">
        <i class="fas fa-bullseye mr-2"></i>What Is Content Creator Hub?
      </h3>
      <div class="p-6 bg-blue-500/10 rounded-lg border border-blue-500/20">
        <p class="text-[#dbdee1] mb-4">
          <strong>Content Creator Hub</strong> is a gig-work collaboration platform that lets us
          <strong>crowdsource content production</strong> (voiceovers, video acting, translations, etc.)
          from a managed pool of freelance creators. Instead of hiring full-time staff or coordinating
          through scattered WeChat/Feishu groups, we run everything through one centralized system:
          posting tasks, qualifying creators, reviewing deliverables, and tracking payments.
        </p>
        <div class="grid md:grid-cols-3 gap-4">
          <div class="bg-[#313338] rounded-lg p-4 text-center">
            <i class="fas fa-tasks text-blue-600 text-2xl mb-2"></i>
            <div class="font-semibold text-sm">Task Distribution</div>
            <p class="text-xs text-[#949ba4] mt-1">Post tasks to channels, creators submit attempts with their work</p>
          </div>
          <div class="bg-[#313338] rounded-lg p-4 text-center">
            <i class="fas fa-check-double text-green-600 text-2xl mb-2"></i>
            <div class="font-semibold text-sm">Quality Assurance</div>
            <p class="text-xs text-[#949ba4] mt-1">Multi-layer review: mod QA, senior audit, appeal arbitration</p>
          </div>
          <div class="bg-[#313338] rounded-lg p-4 text-center">
            <i class="fas fa-wallet text-purple-600 text-2xl mb-2"></i>
            <div class="font-semibold text-sm">Earnings Ledger</div>
            <p class="text-xs text-[#949ba4] mt-1">Automated bounty tracking; settled off-platform monthly</p>
          </div>
        </div>
        <p class="text-sm text-[#949ba4] mt-4">
          <strong>Why not just use a task list?</strong> Traditional task boards are static and isolating.
          This platform uses a <em>community-first</em> approach inspired by Discord — live activity feeds,
          public broadcasts ("User_A just finished a task!"), and channel-based discussions create social
          proof, healthy competition, and engagement among creators.
        </p>
      </div>
    </div>

    <!-- Section 2: How a Creator Earns Money -->
    <div class="mb-10">
      <h3 class="text-xl font-semibold mb-4 text-green-400">
        <i class="fas fa-dollar-sign mr-2"></i>How a Content Creator Earns Money
      </h3>
      <div class="p-6 bg-green-500/10 rounded-lg border border-green-500/20">
        <p class="text-[#dbdee1] mb-4">
          Creators earn money by completing tasks — each task card shows a fixed <strong>bounty</strong>
          (e.g. $25 for a voiceover). The lifecycle is simple:
        </p>
        <div class="flex flex-col md:flex-row items-start md:items-center gap-3 mb-4">
          <div class="flex items-center bg-[#313338] rounded-lg px-4 py-3 shadow-sm flex-1">
            <span class="bg-blue-500/20 text-blue-300 rounded-full w-7 h-7 flex items-center justify-center font-bold text-sm mr-3">1</span>
            <div>
              <div class="font-semibold text-sm">Browse & Pick</div>
              <div class="text-xs text-[#72767d]">Find a task in your unlocked channels</div>
            </div>
          </div>
          <i class="fas fa-arrow-right text-gray-300 hidden md:block"></i>
          <div class="flex items-center bg-[#313338] rounded-lg px-4 py-3 shadow-sm flex-1">
            <span class="bg-purple-500/20 text-purple-300 rounded-full w-7 h-7 flex items-center justify-center font-bold text-sm mr-3">2</span>
            <div>
              <div class="font-semibold text-sm">Do the Work</div>
              <div class="text-xs text-[#72767d]">Upload your deliverable (audio, video, text, etc.)</div>
            </div>
          </div>
          <i class="fas fa-arrow-right text-gray-300 hidden md:block"></i>
          <div class="flex items-center bg-[#313338] rounded-lg px-4 py-3 shadow-sm flex-1">
            <span class="bg-orange-500/20 text-orange-300 rounded-full w-7 h-7 flex items-center justify-center font-bold text-sm mr-3">3</span>
            <div>
              <div class="font-semibold text-sm">Review & QA</div>
              <div class="text-xs text-[#72767d]">A moderator reviews; may approve, reject, or request revision</div>
            </div>
          </div>
          <i class="fas fa-arrow-right text-gray-300 hidden md:block"></i>
          <div class="flex items-center bg-[#313338] rounded-lg px-4 py-3 shadow-sm flex-1">
            <span class="bg-green-500/20 text-green-300 rounded-full w-7 h-7 flex items-center justify-center font-bold text-sm mr-3">4</span>
            <div>
              <div class="font-semibold text-sm">Get Paid</div>
              <div class="text-xs text-[#72767d]">Bounty is credited to your in-app earnings ledger</div>
            </div>
          </div>
        </div>
        <div class="grid md:grid-cols-2 gap-4">
          <div class="bg-[#313338] p-4 rounded-lg">
            <h4 class="font-semibold text-sm text-green-400 mb-2">Earnings Ledger</h4>
            <p class="text-xs text-[#949ba4]">
              Approved tasks automatically credit your balance. The ledger is <strong>view-only</strong> —
              there is no in-app withdrawal. Payouts are settled monthly off-platform.
              You can see your balance, task history, approval rate, and bonus adjustments.
            </p>
          </div>
          <div class="bg-[#313338] p-4 rounded-lg">
            <h4 class="font-semibold text-sm text-red-400 mb-2">If Your Work Is Rejected</h4>
            <p class="text-xs text-[#949ba4]">
              You can file an <strong>appeal</strong>. This creates a dedicated thread where you explain
              your case. An admin (not the original reviewer) arbitrates. If granted, your bounty is
              restored. If denied, the rejection stands.
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Section 3: How Creators Get Approved (Training & Tags) -->
    <div class="mb-10">
      <h3 class="text-xl font-semibold mb-4 text-purple-400">
        <i class="fas fa-graduation-cap mr-2"></i>How Creators Get Approved for Tasks
      </h3>
      <div class="p-6 bg-[#1e1f22] rounded-lg border border-[#3f4147]">
        <p class="text-[#dbdee1] mb-4">
          Creators don't get instant access to all tasks. The system uses <strong>proficiency tags</strong>
          to gate access — you must prove you can do the work before you see the work.
        </p>
        <div class="grid md:grid-cols-4 gap-4 mb-4">
          <div class="bg-[#313338] rounded-lg p-4 text-center">
            <div class="bg-purple-500/20 text-purple-300 rounded-full w-10 h-10 flex items-center justify-center font-bold mx-auto mb-2">1</div>
            <div class="font-semibold text-sm">Register</div>
            <p class="text-xs text-[#72767d] mt-1">Sign up with an <strong>invite code</strong> (no public registration)</p>
          </div>
          <div class="bg-[#313338] rounded-lg p-4 text-center">
            <div class="bg-purple-500/20 text-purple-300 rounded-full w-10 h-10 flex items-center justify-center font-bold mx-auto mb-2">2</div>
            <div class="font-semibold text-sm">Training</div>
            <p class="text-xs text-[#72767d] mt-1">Complete training modules in #beginner-training (unlimited retries)</p>
          </div>
          <div class="bg-[#313338] rounded-lg p-4 text-center">
            <div class="bg-purple-500/20 text-purple-300 rounded-full w-10 h-10 flex items-center justify-center font-bold mx-auto mb-2">3</div>
            <div class="font-semibold text-sm">Test</div>
            <p class="text-xs text-[#72767d] mt-1">Pass a skill test (1-3 attempts only; permanent fail on exhaustion)</p>
          </div>
          <div class="bg-[#313338] rounded-lg p-4 text-center">
            <div class="bg-purple-500/20 text-purple-300 rounded-full w-10 h-10 flex items-center justify-center font-bold mx-auto mb-2">4</div>
            <div class="font-semibold text-sm">Tag Earned</div>
            <p class="text-xs text-[#72767d] mt-1">System auto-grants a tag (e.g. "Native_EN") and unlocks matching channels</p>
          </div>
        </div>
        <div class="grid md:grid-cols-2 gap-4">
          <div class="bg-[#313338] p-4 rounded-lg">
            <h4 class="font-semibold text-sm text-purple-400 mb-2"><i class="fas fa-book-open mr-1"></i>Training vs Test</h4>
            <ul class="text-xs text-[#949ba4] space-y-1">
              <li><strong>Training:</strong> Educational — watch videos, read guides, answer multiple-choice. Unlimited retries. Goal: learn the requirements.</li>
              <li><strong>Test:</strong> Evaluative — upload a real deliverable (audio, video, etc.) for mod review. Limited attempts (1-3). Goal: prove you can do it.</li>
            </ul>
          </div>
          <div class="bg-[#313338] p-4 rounded-lg">
            <h4 class="font-semibold text-sm text-purple-400 mb-2"><i class="fas fa-tags mr-1"></i>What Are Tags?</h4>
            <p class="text-xs text-[#949ba4]">
              Tags are proficiency labels (e.g. "Native_EN", "Video_Acting") that the system assigns
              when you pass a test. Each task channel requires specific tags — if you don't have the
              tag, you literally cannot see the channel. Admins can also manually grant or revoke tags.
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Section 4: How Tasks Are Created & Moderated -->
    <div class="mb-10">
      <h3 class="text-xl font-semibold mb-4 text-orange-400">
        <i class="fas fa-clipboard-list mr-2"></i>How Tasks Are Created & Moderated
      </h3>
      <div class="p-6 bg-[#1e1f22] rounded-lg border border-[#3f4147]">
        <p class="text-[#dbdee1] mb-4">
          Tasks are created by <strong>Moderators</strong> (for their own channel) or <strong>Super Moderators</strong>
          (for any channel) using reusable <strong>task templates</strong>. The backend edtech system can also
          push tasks via API.
        </p>
        <div class="grid md:grid-cols-2 gap-6 mb-4">
          <div>
            <h4 class="font-semibold text-sm text-orange-400 mb-3">Task Creation Flow</h4>
            <div class="space-y-2">
              <div class="flex items-start bg-[#313338] rounded-lg p-3">
                <span class="bg-orange-500/20 text-orange-300 rounded-full w-6 h-6 flex items-center justify-center font-bold text-xs mr-3 mt-0.5">1</span>
                <div class="text-xs text-[#dbdee1]"><strong>Pick a template</strong> (Voiceover, Video Acting, Translation, or custom) — templates define required upload types, quality specs, and format guidelines.</div>
              </div>
              <div class="flex items-start bg-[#313338] rounded-lg p-3">
                <span class="bg-orange-500/20 text-orange-300 rounded-full w-6 h-6 flex items-center justify-center font-bold text-xs mr-3 mt-0.5">2</span>
                <div class="text-xs text-[#dbdee1]"><strong>Fill in details</strong> — description (Markdown with rich media), bounty amount, deadline, target channel.</div>
              </div>
              <div class="flex items-start bg-[#313338] rounded-lg p-3">
                <span class="bg-orange-500/20 text-orange-300 rounded-full w-6 h-6 flex items-center justify-center font-bold text-xs mr-3 mt-0.5">3</span>
                <div class="text-xs text-[#dbdee1]"><strong>Publish</strong> — the task card appears in the channel feed. Multiple creators can submit competing attempts. Mod can also directly assign to a specific creator.</div>
              </div>
            </div>
          </div>
          <div>
            <h4 class="font-semibold text-sm text-orange-400 mb-3">Moderation & QA Flow</h4>
            <div class="space-y-2">
              <div class="flex items-start bg-[#313338] rounded-lg p-3">
                <span class="bg-orange-500/20 text-orange-300 rounded-full w-6 h-6 flex items-center justify-center font-bold text-xs mr-3 mt-0.5">1</span>
                <div class="text-xs text-[#dbdee1]"><strong>Submission arrives</strong> — appears in the mod's review queue (in-channel or centralized dashboard).</div>
              </div>
              <div class="flex items-start bg-[#313338] rounded-lg p-3">
                <span class="bg-orange-500/20 text-orange-300 rounded-full w-6 h-6 flex items-center justify-center font-bold text-xs mr-3 mt-0.5">2</span>
                <div class="text-xs text-[#dbdee1]"><strong>Mod reviews</strong> against a checklist — approve (bounty credited), reject (with reason), or request revision.</div>
              </div>
              <div class="flex items-start bg-[#313338] rounded-lg p-3">
                <span class="bg-orange-500/20 text-orange-300 rounded-full w-6 h-6 flex items-center justify-center font-bold text-xs mr-3 mt-0.5">3</span>
                <div class="text-xs text-[#dbdee1]"><strong>Senior audit</strong> (optional) — a supermod can audit approved work before payment to catch bad approvals.</div>
              </div>
              <div class="flex items-start bg-[#313338] rounded-lg p-3">
                <span class="bg-orange-500/20 text-orange-300 rounded-full w-6 h-6 flex items-center justify-center font-bold text-xs mr-3 mt-0.5">4</span>
                <div class="text-xs text-[#dbdee1]"><strong>Appeal</strong> — if rejected, creator can dispute. Admin arbitrates independently.</div>
              </div>
            </div>
          </div>
        </div>
        <div class="bg-[#313338] p-4 rounded-lg">
          <h4 class="font-semibold text-sm text-[#f2f3f5] mb-2">Role Hierarchy for Task Operations</h4>
          <div class="flex flex-wrap gap-3 text-xs">
            <div class="bg-green-500/10 border border-green-500/20 rounded-lg px-3 py-2">
              <strong class="text-green-300">Moderator:</strong>
              <span class="text-gray-600"> Create & review tasks in <em>own</em> channel</span>
            </div>
            <div class="bg-indigo-500/10 border border-indigo-500/20 rounded-lg px-3 py-2">
              <strong class="text-indigo-300">Super Moderator:</strong>
              <span class="text-gray-600"> Create, review & approve tasks in <em>any</em> channel; issue bounties; arbitrate appeals</span>
            </div>
            <div class="bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
              <strong class="text-red-300">Admin:</strong>
              <span class="text-gray-600"> All of the above + manage users/mods, audit finances, process payouts</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Section 5: Key Concepts & Design Decisions -->
    <div class="mb-4">
      <h3 class="text-xl font-semibold mb-4 text-[#f2f3f5]">
        <i class="fas fa-lightbulb mr-2"></i>Key Concepts & Design Decisions
      </h3>
      <div class="grid md:grid-cols-2 gap-6">
        <div class="p-5 bg-[#1e1f22] rounded-lg border border-[#3f4147]">
          <h4 class="font-semibold text-sm text-[#f2f3f5] mb-2"><i class="fab fa-discord mr-1 text-indigo-500"></i>Why a Discord-Like Interface?</h4>
          <p class="text-xs text-[#949ba4]">
            Traditional task boards feel like spreadsheets — creators work in isolation.
            A channel-based chat UI creates a <strong>community feel</strong>: creators see each other's
            progress in real-time (system broadcasts like "User_A just completed a task!"), chat about
            tips, and feel part of a group. This drives engagement, retention, and healthy competition.
            The feed mixes chat messages, system events, mod announcements, and interactive task cards
            in a single live stream.
          </p>
        </div>
        <div class="p-5 bg-[#1e1f22] rounded-lg border border-[#3f4147]">
          <h4 class="font-semibold text-sm text-[#f2f3f5] mb-2"><i class="fas fa-hashtag mr-1 text-blue-500"></i>What Are Channels?</h4>
          <p class="text-xs text-[#949ba4]">
            Channels are the primary organizational unit (like Discord servers). There are three types:
            <strong>Special channels</strong> (#announcements, #beginner-training, #appeals),
            <strong>Task channels</strong> (#voiceover-basic, #video-acting, #translation) where actual
            work happens, and <strong>Discussion channels</strong> (#general, #tips, #off-topic) for socializing.
            Task channels are tag-gated — you only see them if you have the right proficiency tag.
          </p>
        </div>
        <div class="p-5 bg-[#1e1f22] rounded-lg border border-[#3f4147]">
          <h4 class="font-semibold text-sm text-[#f2f3f5] mb-2"><i class="fas fa-tags mr-1 text-purple-500"></i>Tags = Access Control</h4>
          <p class="text-xs text-[#949ba4]">
            Tags serve double duty: they're both a <strong>skill credential</strong> ("this person passed
            the Native English voiceover test") and an <strong>access key</strong> (auto-unlocks #voiceover channels).
            This means the system is self-service — pass a test, get a tag, start earning.
            Admins can also manually grant/revoke tags to handle edge cases.
          </p>
        </div>
        <div class="p-5 bg-[#1e1f22] rounded-lg border border-[#3f4147]">
          <h4 class="font-semibold text-sm text-[#f2f3f5] mb-2"><i class="fas fa-lock mr-1 text-red-500"></i>Privacy & Security by Design</h4>
          <p class="text-xs text-[#949ba4]">
            <strong>Zero PII policy:</strong> No ID cards, no bank info, no direct fiat processing.
            Only email/phone for registration. Deliverables (uploaded files) are strictly visible only
            to the submitter and mods/admins — other creators in the same channel cannot see or download
            each other's work, even if they try URL manipulation. Invite-only registration prevents spam.
          </p>
        </div>
        <div class="p-5 bg-[#1e1f22] rounded-lg border border-[#3f4147]">
          <h4 class="font-semibold text-sm text-[#f2f3f5] mb-2"><i class="fas fa-globe mr-1 text-teal-500"></i>Internationalization & Global Access</h4>
          <p class="text-xs text-[#949ba4]">
            The platform supports English and Simplified Chinese with instant UI language toggling.
            Tasks themselves can be localized too. Geo-routing with intelligent DNS ensures fast access
            from both Mainland China and international locations with real-time WebSocket feeds.
          </p>
        </div>
        <div class="p-5 bg-[#1e1f22] rounded-lg border border-[#3f4147]">
          <h4 class="font-semibold text-sm text-[#f2f3f5] mb-2"><i class="fas fa-cogs mr-1 text-orange-500"></i>Backend Integration</h4>
          <p class="text-xs text-[#949ba4]">
            This platform is the <strong>presentation/interaction layer</strong>. The existing Edtech R&D
            backend handles file storage and automated pre-screening. Tasks can be synced in via API
            (the backend pushes a task, the platform spawns a card in the right channel). Task states
            (pending/approved/appealing) are mastered in this platform because of the human-in-the-loop
            appeal process.
          </p>
        </div>
      </div>
    </div>
  </SectionCard>
</template>

<script setup lang="ts">
import SectionCard from '../components/ui/SectionCard.vue';
</script>