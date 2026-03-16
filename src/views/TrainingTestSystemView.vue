<template>
  <SectionCard>
    <template #title>Training / Test System</template>

    <div class="grid md:grid-cols-2 gap-8 mb-8">
      <!-- Picking a Train/Test -->
      <div>
        <h3 class="text-xl font-semibold mb-4 text-blue-400">Picking a Train + Test</h3>
        <div class="bg-[#1e1f22] rounded-lg p-6">
          <p class="text-sm text-[#949ba4] mb-4">Creators pick a combined module that includes both training and a test. Passing the test earns proficiency tags that unlock channels.</p>
          <div class="space-y-3">
            <div v-for="item in trainTests" :key="item.id" class="bg-[#313338] rounded-lg p-4 border border-[#3f4147] hover:shadow-md transition">
              <div class="flex items-center justify-between mb-2">
                <span class="font-medium text-sm text-[#f2f3f5]">{{ item.name }}</span>
                <span class="px-2 py-0.5 rounded text-xs" :class="item.badgeClass">{{ item.badge }}</span>
              </div>
              <p class="text-xs text-[#949ba4] mb-2">{{ item.description }}</p>
              <div class="text-xs text-[#72767d] mb-2">Templates: <span class="text-[#dbdee1]">{{ item.templates.join(' · ') }}</span></div>
              <div class="flex items-center justify-between">
                <span class="text-xs text-[#72767d]">{{ item.duration }}</span>
                <button
                  class="px-3 py-1 rounded text-xs"
                  :class="item.badge === 'FAILED' ? 'bg-[#35373c] text-[#72767d] cursor-not-allowed' : 'bg-[#5865f2] text-white hover:bg-[#4752c4]'"
                  :disabled="item.badge === 'FAILED'"
                >
                  {{ item.badge === 'FAILED' ? 'Locked' : 'Start' }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Training Interface -->
      <div>
        <h3 class="text-xl font-semibold mb-4 text-green-400">Training Interface</h3>
        <div class="bg-[#1e1f22] rounded-lg p-6">
          <p class="text-sm text-[#949ba4] mb-4">Training uses the same templates as real tasks. A single Train/Test module can mix multiple template types.</p>
          <div class="bg-[#313338] rounded-lg shadow-md p-4 border border-[#3f4147]">
            <div class="flex items-center justify-between mb-3">
              <h4 class="font-semibold text-sm text-[#f2f3f5]">Sample Train/Test — Training Step</h4>
              <span class="px-2 py-0.5 bg-green-500/20 text-green-300 text-xs rounded">TRAINING</span>
            </div>
            <div class="mb-3 p-3 bg-blue-500/10 rounded-lg text-sm text-blue-300">
              <strong>Instructions:</strong> Complete the step using the selected template. Review the examples first.
            </div>
            <div class="mb-3 p-3 bg-[#1e1f22] rounded-lg">
              <div class="text-xs font-semibold text-[#72767d] mb-1">EXAMPLE SUBMISSION</div>
              <div class="flex items-center space-x-2">
                <i class="fas fa-play-circle text-green-500"></i>
                <span class="text-sm">example_asset (varies by template)</span>
              </div>
            </div>
            <div class="border-2 border-dashed border-[#3f4147] rounded-lg p-6 text-center mb-3">
              <i class="fas fa-cloud-upload-alt text-2xl text-[#72767d] mb-2"></i>
              <p class="text-sm text-[#949ba4]">Upload your practice submission</p>
            </div>
            <button class="w-full py-2 bg-green-600 text-white rounded-lg text-sm hover:bg-green-700">
              Submit Training
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Test Interface -->
    <div class="mb-8">
      <h3 class="text-xl font-semibold mb-4 text-purple-400">Test Interface</h3>
      <div class="bg-[#1e1f22] rounded-lg p-6">
        <div class="bg-[#313338] rounded-lg shadow-md p-4 border border-[#3f4147]">
          <div class="flex items-center justify-between mb-4">
            <div>
              <h4 class="font-semibold text-[#f2f3f5]">Sample Train/Test — Test Step</h4>
              <p class="text-xs text-[#72767d]">Pass to earn a proficiency tag</p>
            </div>
          </div>
          <div class="p-3 bg-orange-500/10 rounded-lg border border-orange-500/20 mb-4 text-sm text-orange-300">
            <i class="fas fa-exclamation-circle text-orange-400 mr-1"></i>
            Tests are not timed. Attempt limits (if any) are defined by the Train/Test module.
          </div>
          <div class="mb-4 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
            <p class="text-sm text-yellow-300"><i class="fas fa-info-circle mr-2"></i>Attempts remaining: <strong>2</strong></p>
          </div>
          <div class="space-y-3 mb-4">
            <div class="flex items-center space-x-3 p-3 bg-green-500/10 rounded-lg">
              <i class="fas fa-check-circle text-green-400"></i>
              <span class="text-sm text-[#dbdee1]">Section 1: Rules knowledge check</span>
              <span class="text-xs text-green-400 ml-auto">Completed</span>
            </div>
            <div class="flex items-center space-x-3 p-3 bg-blue-500/10 rounded-lg border-2 border-blue-500/30">
              <i class="fas fa-arrow-right text-blue-400"></i>
              <span class="text-sm font-semibold text-[#f2f3f5]">Section 2: Upload final deliverable (retry allowed)</span>
              <span class="text-xs text-blue-400 ml-auto">In Progress</span>
            </div>
          </div>
          <div class="mb-4 p-3 bg-[#1e1f22] rounded-lg border border-[#3f4147]">
            <div class="text-xs font-semibold text-[#72767d] mb-1">TEST STATUS</div>
            <div class="text-sm text-[#dbdee1]">
              Waiting for approval
            </div>
            <div class="text-xs text-[#949ba4] mt-1">
              Review is part of the test lifecycle (not a separate section).
            </div>
          </div>
          <button class="w-full py-2 bg-purple-600 text-white rounded-lg text-sm hover:bg-purple-700">
            Submit Test
          </button>
        </div>
      </div>
    </div>

    <div class="mb-8">
      <h3 class="text-xl font-semibold mb-4 text-[#f2f3f5]">Templates (Catalog)</h3>
      <div class="bg-[#1e1f22] rounded-lg p-6">
        <div class="grid md:grid-cols-2 gap-4">
          <div v-for="t in templates" :key="t.name" class="bg-[#313338] rounded-lg p-4 border border-[#3f4147]">
            <div class="flex items-center justify-between">
              <div class="text-sm font-semibold text-[#f2f3f5]">{{ t.name }}</div>
              <span class="text-xs px-2 py-0.5 rounded" :class="t.badgeClass">{{ t.kind }}</span>
            </div>
            <div class="text-xs text-[#949ba4] mt-2">{{ t.description }}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Train/Test Management -->
    <div>
      <h3 class="text-xl font-semibold mb-4 text-red-400">Train / Test Management</h3>
      <div class="grid md:grid-cols-3 gap-6">
        <div class="p-4 bg-blue-500/10 rounded-lg">
          <h4 class="font-semibold text-blue-400 mb-2"><i class="fas fa-plus-circle mr-2"></i>Creating</h4>
          <p class="text-sm text-blue-300 mb-2">Supermods create new training modules and tests with template-based content.</p>
          <ul class="text-sm text-blue-300 space-y-1">
            <li>• Define sections and steps</li>
            <li>• Attach example submissions</li>
            <li>• Set passing criteria</li>
          </ul>
        </div>
        <div class="p-4 bg-purple-500/10 rounded-lg">
          <h4 class="font-semibold text-purple-400 mb-2"><i class="fas fa-edit mr-2"></i>Editing</h4>
          <p class="text-sm text-purple-300 mb-2">Modify existing training content, update examples, and adjust difficulty.</p>
          <ul class="text-sm text-purple-300 space-y-1">
            <li>• Update instructions</li>
            <li>• Replace examples</li>
            <li>• Adjust time limits</li>
          </ul>
        </div>
        <div class="p-4 bg-green-500/10 rounded-lg">
          <h4 class="font-semibold text-green-400 mb-2"><i class="fas fa-check-double mr-2"></i>Approving</h4>
          <p class="text-sm text-green-300 mb-2">Admins review and approve new training/tests before they go live.</p>
          <ul class="text-sm text-green-300 space-y-1">
            <li>• Review content quality</li>
            <li>• Verify passing criteria</li>
            <li>• Publish to creators</li>
          </ul>
        </div>
      </div>
    </div>
  </SectionCard>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import SectionCard from '../components/ui/SectionCard.vue';

const trainTests = ref([
  { id: 1, name: 'Voiceover (Basic)', badge: 'TRAIN+TEST', badgeClass: 'bg-indigo-500/20 text-indigo-300', description: 'Training: rules + examples. Test: submit a real audio deliverable.', duration: '~30 min', templates: ['Video', 'Markdown', 'Multiple Choice (Text)', 'Rating', 'Upload'] },
  { id: 2, name: 'Video Editing (Intro)', badge: 'TRAIN+TEST', badgeClass: 'bg-indigo-500/20 text-indigo-300', description: 'Training: editing rubric. Test: combine inputs into one final MP4.', duration: '~45 min', templates: ['Video', 'Markdown', 'Upload'] },
  { id: 3, name: 'Image Labeling (Quality)', badge: 'FAILED', badgeClass: 'bg-red-500/20 text-red-300', description: 'Failed: the entire module is locked (training + test), no retry allowed.', duration: 'Locked', templates: ['Markdown', 'Multiple Choice (Pictures)', 'Upload'] },
]);

const templates = ref([
  { name: 'Video', kind: 'Media', badgeClass: 'bg-blue-500/20 text-blue-300', description: 'Onboarding and example walkthroughs.' },
  { name: 'Markdown', kind: 'Doc', badgeClass: 'bg-green-500/20 text-green-300', description: 'Guides, rubrics, and instructions (can link attachments).' },
  { name: 'Multiple Choice (Text)', kind: 'Quiz', badgeClass: 'bg-purple-500/20 text-purple-300', description: 'Fast rule checking with text-based questions.' },
  { name: 'Multiple Choice (Pictures)', kind: 'Quiz', badgeClass: 'bg-purple-500/20 text-purple-300', description: 'Visual evaluation (choose correct/incorrect examples).' },
  { name: 'Rating', kind: 'Review', badgeClass: 'bg-pink-500/20 text-pink-300', description: 'Rating-style questions (e.g., ok/not ok, or multi-level ratings).' },
  { name: 'Upload', kind: 'Submission', badgeClass: 'bg-orange-500/20 text-orange-300', description: 'Upload one or more files / fill text fields depending on the template.' },
]);
</script>
