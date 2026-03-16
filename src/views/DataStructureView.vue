<template>
  <SectionCard>
    <template #title>Data Structure</template>

    <div class="grid md:grid-cols-2 gap-8">
      <!-- Task Model -->
      <div>
        <h3 class="text-xl font-semibold mb-4 text-blue-400">Task Model</h3>
        <div class="bg-[#1e1f22] rounded-lg p-6 text-[#dbdee1]">
          <div class="text-sm space-y-4">
            <div>
              <div class="font-semibold text-[#f2f3f5]">Task = Product Doc (Markdown-first)</div>
              <div class="text-[#949ba4]">
                The task "page" should be a human-readable doc: a title + Markdown description + attachments.
                The Markdown can link to attachments.
              </div>
            </div>

            <div>
              <div class="font-semibold text-[#f2f3f5]">Core fields</div>
              <ul class="mt-2 space-y-1 text-[#949ba4]">
                <li><strong>Title</strong>: short human name</li>
                <li><strong>Description</strong>: Markdown (supports links to attachments)</li>
                <li><strong>Attachments</strong>: a list of referenced resources (files, examples, source assets)</li>
                <li><strong>Template</strong>: optional (defines what the creator must submit)</li>
              </ul>
            </div>

            <div>
              <div class="font-semibold text-[#f2f3f5]">Template-driven deliverables (flexible)</div>
              <ul class="mt-2 space-y-1 text-[#949ba4]">
                <li><strong>Upload tasks</strong>: multiple slots, each slot may accept a specific file type or a text input</li>
                <li><strong>Examples</strong>:</li>
                <li class="ml-4">- 2 words total, 1 picture per word (2 image slots)</li>
                <li class="ml-4">- video edit: multiple input videos + music resources, output is 1 final MP4</li>
                <li><strong>Review tasks</strong>: rating outcomes (ok / not ok), optional reason, optional "better alternative"</li>
                <li><strong>Bonus rating</strong>: some tasks support "really good" which gives a bonus tier</li>
              </ul>
            </div>

            <div>
              <div class="font-semibold text-[#f2f3f5]">Self-checklist (non-interactive)</div>
              <div class="text-[#949ba4]">
                Each task can include a creator-facing checklist that explains what to verify before submitting.
                It is guidance only — creators don’t need to click it.
              </div>
            </div>

            <div>
              <div class="font-semibold text-[#f2f3f5]">Money & tiers</div>
              <ul class="mt-2 space-y-1 text-[#949ba4]">
                <li><strong>Bounty</strong>: tasks have money</li>
                <li><strong>Tiered payout</strong>: e.g. "okay" vs "really good"</li>
              </ul>
            </div>

            <div>
              <div class="font-semibold text-[#f2f3f5]">Localization</div>
              <ul class="mt-2 space-y-1 text-[#949ba4]">
                <li><strong>Two currencies</strong>: USD + RMB exist; only the creator-facing currency is shown to creators</li>
                <li><strong>Two description languages</strong>: task description has two language versions</li>
              </ul>
            </div>

            <div>
              <div class="font-semibold text-[#f2f3f5]">Automated checks (non-AI)</div>
              <ul class="mt-2 space-y-1 text-[#949ba4]">
                <li><strong>Template-defined</strong>: checks are defined by the task/template and can differ per slot</li>
                <li><strong>Images</strong>: resolution, multiple allowed aspect ratios, file size, format</li>
                <li><strong>Audio</strong>: duration, sample rate, channels, loudness range (if needed)</li>
                <li><strong>Video</strong>: duration, resolution, multiple allowed aspect ratios, codec/container constraints</li>
                <li><strong>Text</strong>: regex, encoding, structured column checks (e.g. TSV)</li>
                <li><strong>General</strong>: file size, extension, basic metadata checks</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- User Model -->
      <div>
        <h3 class="text-xl font-semibold mb-4 text-purple-400">User Model</h3>
        <div class="bg-[#1e1f22] rounded-lg p-6 text-[#dbdee1]">
          <div class="text-sm space-y-4">
            <div>
              <div class="font-semibold text-[#f2f3f5]">Identity & access</div>
              <ul class="mt-2 space-y-1 text-[#949ba4]">
                <li><strong>Role</strong>: creator / mod / supermod / admin</li>
                <li><strong>Tags</strong>: proficiency tags</li>
                <li><strong>Unlocked channels</strong>: derived from tags (plus admin overrides)</li>
              </ul>
            </div>

            <div>
              <div class="font-semibold text-[#f2f3f5]">Login methods</div>
              <ul class="mt-2 space-y-1 text-[#949ba4]">
                <li><strong>Email</strong></li>
                <li><strong>Phone</strong> (OTP allowed for China)</li>
              </ul>
            </div>

            <div>
              <div class="font-semibold text-[#f2f3f5]">Settings</div>
              <ul class="mt-2 space-y-1 text-[#949ba4]">
                <li><strong>Currency</strong>: USD or RMB (picked once; admin can change)</li>
                <li><strong>Default server</strong>: Mainland / Overseas</li>
                <li><strong>Main interface language</strong></li>
              </ul>
            </div>

            <div>
              <div class="font-semibold text-[#f2f3f5]">Wallet & tasks</div>
              <ul class="mt-2 space-y-1 text-[#949ba4]">
                <li><strong>Wallet</strong>: balances, payouts, bonuses</li>
                <li><strong>Tasks</strong>: active, submitted, under review, approved, paid</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Content Types -->
    <div class="mt-8">
      <h3 class="text-xl font-semibold mb-4 text-[#f2f3f5]">Content Type Specifications</h3>
      <div class="grid md:grid-cols-3 gap-6">
        <div class="bg-blue-500/10 rounded-lg p-4">
          <h4 class="font-semibold text-blue-400 mb-2">Audio Files</h4>
          <ul class="text-sm text-blue-300 space-y-1">
            <li>• Formats: MP3</li>
            <li>• Sample Rate: 44.1kHz minimum</li>
            <li>• Bit Depth: 16-bit minimum</li>
            <li>• Max Size: 50MB</li>
          </ul>
        </div>
        <div class="bg-purple-500/10 rounded-lg p-4">
          <h4 class="font-semibold text-purple-400 mb-2">Video Files</h4>
          <ul class="text-sm text-purple-300 space-y-1">
            <li>• Formats: MP4</li>
            <li>• Resolution: 1080p minimum</li>
            <li>• Aspect Ratio: 16:9 standard</li>
            <li>• Max Size: 500MB</li>
          </ul>
        </div>
        <div class="bg-green-500/10 rounded-lg p-4">
          <h4 class="font-semibold text-green-400 mb-2">Text Files</h4>
          <ul class="text-sm text-green-300 space-y-1">
            <li>• Formats: TSV, SRT, MD</li>
            <li>• Encoding: UTF-8 required</li>
            <li>• Max Length: 10,000 chars</li>
            <li>• Structured data: TSV, Excel</li>
          </ul>
        </div>
      </div>
    </div>
  </SectionCard>
</template>

<script setup lang="ts">
import SectionCard from '../components/ui/SectionCard.vue';
</script>