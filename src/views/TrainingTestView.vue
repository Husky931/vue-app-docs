<template>
  <SectionCard>
    <template #title>Training & Test System</template>

    <div class="grid md:grid-cols-2 gap-8">
      <div>
        <h3 class="text-xl font-semibold mb-4 text-blue-400">Train + Test (Combined Module)</h3>
        <div class="bg-[#1e1f22] rounded-lg p-6">
          <div class="mb-4 grid grid-cols-2 gap-3">
            <div class="p-3 bg-[#313338] rounded-lg border border-[#3f4147]">
              <div class="text-xs font-semibold text-[#72767d] mb-1">MODULE RESULT</div>
              <div class="text-sm text-[#dbdee1]">Active</div>
              <div class="text-xs text-[#949ba4] mt-1">Some modules can become <strong>Failed</strong> and cannot be retried.</div>
            </div>
            <div class="p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
              <div class="text-xs font-semibold text-[#72767d] mb-1">TEST ATTEMPTS</div>
              <div class="text-sm text-yellow-300">Attempts remaining: <strong>2</strong></div>
              <div class="text-xs text-[#949ba4] mt-1">Tests are not timed.</div>
            </div>
          </div>

          <div class="mb-4">
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm font-semibold text-[#f2f3f5]">Progress</span>
              <span class="text-sm text-[#949ba4]">{{ currentStepIndex + 1 }} of {{ steps.length }}</span>
            </div>
            <div class="w-full bg-[#35373c] rounded-full h-2">
              <div class="bg-[#5865f2] h-2 rounded-full" :style="{ width: `${progressPct}%` }"></div>
            </div>
          </div>

          <div class="mb-4 p-3 bg-[#313338] rounded-lg border border-[#3f4147]">
            <div class="flex items-center justify-between mb-2">
              <div class="font-semibold text-sm text-[#f2f3f5]">{{ currentStep.title }}</div>
              <span class="px-2 py-0.5 rounded text-xs" :class="currentStep.phaseClass">{{ currentStep.phase }}</span>
            </div>
            <div class="text-xs text-[#949ba4] mb-3">Template: <span class="text-[#dbdee1] font-medium">{{ currentStep.template }}</span></div>

            <div v-if="currentStep.template === 'Video'" class="bg-[#1e1f22] rounded-lg p-3">
              <div class="text-xs text-[#72767d] mb-2">TRAINING VIDEO</div>
              <video controls class="w-full rounded">
                <source src="#" type="video/mp4">
                Your browser does not support the video tag.
              </video>
            </div>

            <div v-else-if="currentStep.template === 'Markdown'" class="bg-[#1e1f22] rounded-lg p-3 text-sm text-[#dbdee1]">
              <div class="text-xs text-[#72767d] mb-2">GUIDE (Markdown)</div>
              <div class="text-[#949ba4]"><b>Read the guide</b> and follow the examples before continuing. This markdown also supports pictures, audios, etc.</div>
            </div>

            <div v-else-if="currentStep.template === 'Multiple Choice (Text)'" class="bg-[#1e1f22] rounded-lg p-3">
              <div class="text-xs text-[#72767d] mb-2">QUIZ</div>
              <div class="text-sm text-[#dbdee1] mb-2">Which submission meets the requirement? There can be audios and pictures in here too.</div>
              <div class="space-y-2">
                <label class="flex items-center gap-2 text-sm text-[#dbdee1]"><input type="radio" name="mc_text" />Option A</label>
                <label class="flex items-center gap-2 text-sm text-[#dbdee1]"><input type="radio" name="mc_text" />Option B</label>
                <label class="flex items-center gap-2 text-sm text-[#dbdee1]"><input type="radio" name="mc_text" />Option C</label>
              </div>
            </div>

            <div v-else-if="currentStep.template === 'Multiple Choice (Pictures)'" class="bg-[#1e1f22] rounded-lg p-3">
              <div class="text-xs text-[#72767d] mb-2">PICTURE CHOICE</div>
              <div class="grid grid-cols-3 gap-2">
                <div class="h-16 rounded bg-[#35373c] border border-[#3f4147]"></div>
                <div class="h-16 rounded bg-[#35373c] border border-[#3f4147]"></div>
                <div class="h-16 rounded bg-[#35373c] border border-[#3f4147]"></div>
              </div>
            </div>

            <div v-else-if="currentStep.template === 'Rating'" class="bg-[#1e1f22] rounded-lg p-3">
              <div class="text-xs text-[#72767d] mb-2">RATING</div>
              <div class="text-sm text-[#dbdee1] mb-3">Is this submission OK?</div>
              <div class="flex flex-wrap gap-2 mb-3">
                <button
                  v-for="r in trainingRatingOptions" :key="r.value"
                  class="px-3 py-1 rounded text-sm font-medium transition"
                  :class="trainingRating === r.value ? r.activeClass : r.defaultClass"
                  @click="trainingRating = r.value"
                >{{ r.label }}</button>
              </div>
              <div v-if="trainingRating === 'not_ok'" class="mt-3">
                <div class="text-xs font-semibold text-[#72767d] mb-2">SELECT A REASON (multiple choice — no AI verification)</div>
                <div class="space-y-2">
                  <label v-for="reason in trainingRejectReasons" :key="reason.value" class="flex items-center gap-2 text-sm text-[#dbdee1] cursor-pointer">
                    <input type="checkbox" :value="reason.value" v-model="selectedTrainingReasons" class="rounded" />
                    {{ reason.label }}
                  </label>
                </div>
              </div>
            </div>

            <div v-else class="bg-[#1e1f22] rounded-lg p-3">
              <div class="text-xs text-[#72767d] mb-2">UPLOAD</div>
              <UploadZone
                :accept="currentStep.accept"
                :file-types="currentStep.fileTypes"
                :max-size="currentStep.maxSize"
                @files-selected="handleFilesUpload"
              />
              <div class="mt-3">
                <label class="block text-sm font-medium mb-2 text-[#dbdee1]">Notes (Optional)</label>
                <textarea class="w-full p-3 border border-[#3f4147] bg-[#1e1f22] text-[#f2f3f5] rounded-lg" rows="2" placeholder="Any additional context..."></textarea>
              </div>
            </div>
          </div>

          <div class="mb-4 p-3 bg-[#1e1f22] rounded-lg border border-[#3f4147]">
            <div class="text-xs font-semibold text-[#72767d] mb-1">TEST STATUS</div>
            <div class="text-sm text-[#dbdee1]">Waiting for approval</div>
            <div class="text-xs text-[#949ba4] mt-1">Approval/review belongs to the test lifecycle.</div>
          </div>

          <div class="flex gap-3">
            <button class="flex-1 py-3 bg-[#35373c] text-[#949ba4] rounded-lg hover:bg-[#3f4147] transition" :disabled="currentStepIndex === 0" @click="prevStep">
              Previous
            </button>
            <button class="flex-1 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition" :disabled="currentStepIndex >= steps.length - 1" @click="nextStep">
              Next
            </button>
          </div>
        </div>
      </div>

      <div>
        <h3 class="text-xl font-semibold mb-4 text-purple-400">Templates Used in Train/Test</h3>
        <div class="bg-[#1e1f22] rounded-lg p-6">
          <div class="grid grid-cols-1 gap-3">
            <div v-for="t in templateCatalog" :key="t.name" class="bg-[#313338] rounded-lg p-4 border border-[#3f4147]">
              <div class="flex items-center justify-between">
                <div class="text-sm font-semibold text-[#f2f3f5]">{{ t.name }}</div>
                <span class="text-xs px-2 py-0.5 rounded" :class="t.badgeClass">{{ t.kind }}</span>
              </div>
              <div class="text-xs text-[#949ba4] mt-2">{{ t.description }}</div>
            </div>
          </div>

          <div class="mt-4 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
            <p class="text-sm text-yellow-300"><i class="fas fa-info-circle mr-2"></i>Tests can have limited attempts, while training usually allows unlimited retries.</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Content Types Support -->
    <div class="mt-8">
      <h3 class="text-xl font-semibold mb-4 text-[#f2f3f5]">Supported Upload Types</h3>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div class="p-4 bg-blue-500/10 rounded-lg text-center">
          <i class="fas fa-video text-2xl text-blue-400 mb-2"></i>
          <div class="font-medium text-[#f2f3f5]">Videos</div>
          <div class="text-xs text-[#949ba4]">MP4</div>
        </div>
        <div class="p-4 bg-green-500/10 rounded-lg text-center">
          <i class="fas fa-image text-2xl text-green-400 mb-2"></i>
          <div class="font-medium text-[#f2f3f5]">Images</div>
          <div class="text-xs text-[#949ba4]">PNG</div>
        </div>
        <div class="p-4 bg-purple-500/10 rounded-lg text-center">
          <i class="fas fa-microphone text-2xl text-purple-400 mb-2"></i>
          <div class="font-medium text-[#f2f3f5]">Audio</div>
          <div class="text-xs text-[#949ba4]">MP3</div>
        </div>
        <div class="p-4 bg-orange-500/10 rounded-lg text-center">
          <i class="fas fa-file-alt text-2xl text-orange-400 mb-2"></i>
          <div class="font-medium text-[#f2f3f5]">Documents</div>
          <div class="text-xs text-[#949ba4]">MD, SRT, TSV, Excel</div>
        </div>
      </div>
    </div>
  </SectionCard>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import SectionCard from '../components/ui/SectionCard.vue';
import UploadZone from '../components/ui/UploadZone.vue';

type StepPhase = 'TRAINING' | 'TEST';
type TemplateName = 'Video' | 'Markdown' | 'Multiple Choice (Text)' | 'Multiple Choice (Pictures)' | 'Rating' | 'Upload';

interface TrainTestStep {
  title: string;
  phase: StepPhase;
  phaseClass: string;
  template: TemplateName;
  accept?: string;
  fileTypes?: string;
  maxSize?: string;
}

const trainingRating = ref<string | null>(null);
const selectedTrainingReasons = ref<string[]>([]);

const trainingRatingOptions = [
  { value: 'ok', label: 'OK', activeClass: 'bg-green-500 text-white', defaultClass: 'bg-green-500/20 text-green-300 hover:bg-green-500/30' },
  { value: 'really_good', label: 'Really Good', activeClass: 'bg-blue-500 text-white', defaultClass: 'bg-yellow-500/20 text-yellow-300 hover:bg-yellow-500/30' },
  { value: 'not_ok', label: 'Not OK', activeClass: 'bg-red-500 text-white', defaultClass: 'bg-red-500/20 text-red-300 hover:bg-red-500/30' },
];

const trainingRejectReasons = [
  { value: 'wrong_format', label: 'Wrong format or structure' },
  { value: 'low_quality', label: 'Low quality / does not meet standard' },
  { value: 'off_topic', label: 'Off-topic or irrelevant content' },
  { value: 'incomplete', label: 'Incomplete submission' },
  { value: 'guidelines_violated', label: 'Guidelines violated' },
  { value: 'duplicate', label: 'Duplicate or plagiarized' },
];

const steps = ref<TrainTestStep[]>([
  { title: 'Watch requirements overview', phase: 'TRAINING', phaseClass: 'bg-green-500/20 text-green-300', template: 'Video' },
  { title: 'Read the format guidelines', phase: 'TRAINING', phaseClass: 'bg-green-500/20 text-green-300', template: 'Markdown' },
  { title: 'Quick knowledge check', phase: 'TRAINING', phaseClass: 'bg-green-500/20 text-green-300', template: 'Multiple Choice (Text)' },
  { title: 'Choose the correct example', phase: 'TRAINING', phaseClass: 'bg-green-500/20 text-green-300', template: 'Multiple Choice (Pictures)' },
  { title: 'Rate sample submissions', phase: 'TRAINING', phaseClass: 'bg-green-500/20 text-green-300', template: 'Rating' },
  { title: 'Submit the final deliverable', phase: 'TEST', phaseClass: 'bg-purple-500/20 text-purple-300', template: 'Upload', accept: 'video/mp4,image/png,audio/mp3,text/markdown,text/plain', fileTypes: 'MP4, PNG, MP3, MD', maxSize: '200MB' }
]);

const currentStepIndex = ref(0);
const currentStep = computed<TrainTestStep>(() => {
  const list = steps.value;
  const fallback: TrainTestStep = {
    title: 'No steps configured',
    phase: 'TRAINING',
    phaseClass: 'bg-[#35373c] text-[#949ba4]',
    template: 'Markdown'
  };

  const first = list[0];
  if (!first) return fallback;

  return list[currentStepIndex.value] ?? first;
});
const progressPct = computed(() => {
  if (steps.value.length <= 1) return 0;
  return Math.round((currentStepIndex.value / (steps.value.length - 1)) * 100);
});

const templateCatalog = ref([
  { name: 'Video', kind: 'Media', badgeClass: 'bg-blue-500/20 text-blue-300', description: 'Used for onboarding and showing correct/incorrect examples.' },
  { name: 'Markdown', kind: 'Doc', badgeClass: 'bg-green-500/20 text-green-300', description: 'Long-form instructions and rubrics (can link to attachments).' },
  { name: 'Multiple Choice (Text)', kind: 'Quiz', badgeClass: 'bg-purple-500/20 text-purple-300', description: 'Checks understanding of rules and edge cases quickly.' },
  { name: 'Multiple Choice (Pictures)', kind: 'Quiz', badgeClass: 'bg-purple-500/20 text-purple-300', description: 'Used when visual judgment is required (e.g., “which image meets requirements?”).' },
  { name: 'Rating', kind: 'Review', badgeClass: 'bg-pink-500/20 text-pink-300', description: 'Rating-style questions (OK / Really Good / Not OK). In training, reasons are multiple-choice (no AI verification).' },
  { name: 'Upload', kind: 'Submission', badgeClass: 'bg-orange-500/20 text-orange-300', description: 'Collects real deliverables; can be multi-slot and per-slot validated.' }
]);

function nextStep() {
  if (currentStepIndex.value >= steps.value.length - 1) return;
  currentStepIndex.value += 1;
}

function prevStep() {
  if (currentStepIndex.value <= 0) return;
  currentStepIndex.value -= 1;
}

function handleFilesUpload(files: File[]) {
  console.log('Files uploaded:', files);
}
</script>