<template>
  <SectionCard>
    <template #title>Task Management</template>

    <div class="grid md:grid-cols-2 gap-8 mb-8">
      <!-- Creating Tasks -->
      <div>
        <h3 class="text-xl font-semibold mb-4 text-blue-400">Creating Tasks</h3>
        <div class="bg-[#1e1f22] rounded-lg p-6">
          <div class="bg-[#313338] rounded-lg shadow-md p-4 border border-[#3f4147]">
            <h4 class="font-semibold mb-3 text-[#f2f3f5]">New Task</h4>
            <div class="space-y-3">
              <div>
                <label class="block text-sm font-medium mb-1 text-[#dbdee1]">Task Title</label>
                <input type="text" class="w-full p-2 border border-[#3f4147] bg-[#1e1f22] text-[#f2f3f5] rounded-lg text-sm" placeholder="e.g. Native English Voice Recording" />
              </div>
              <div>
                <label class="block text-sm font-medium mb-1 text-[#dbdee1]">Channel</label>
                <select class="w-full p-2 border border-[#3f4147] bg-[#1e1f22] text-[#f2f3f5] rounded-lg text-sm">
                  <option>Select channel...</option>
                  <option>#voiceover-basic</option>
                  <option>#video-acting</option>
                  <option>#translation</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium mb-1 text-[#dbdee1]">Template</label>
                <select class="w-full p-2 border border-[#3f4147] bg-[#1e1f22] text-[#f2f3f5] rounded-lg text-sm">
                  <option>Select template...</option>
                  <option>Voice Recording</option>
                  <option>Video Acting</option>
                  <option>Translation</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium mb-1 text-[#dbdee1]">Description (Markdown) — English</label>
                <textarea class="w-full p-2 border border-[#3f4147] bg-[#1e1f22] text-[#f2f3f5] rounded-lg text-sm" rows="3" placeholder="Task instructions in English (Markdown supported)..."></textarea>
              </div>
              <div>
                <label class="block text-sm font-medium mb-1 text-[#dbdee1]">Description (Markdown) — 中文</label>
                <textarea class="w-full p-2 border border-[#3f4147] bg-[#1e1f22] text-[#f2f3f5] rounded-lg text-sm" rows="3" placeholder="中文任务说明 (支持 Markdown)..."></textarea>
              </div>
              <div>
                <label class="block text-sm font-medium mb-1 text-[#dbdee1]">Attachments</label>
                <div class="border-2 border-dashed border-[#3f4147] rounded-lg p-3 text-center text-xs text-[#72767d] hover:border-[#5865f2] transition cursor-pointer">
                  <i class="fas fa-paperclip mr-1"></i>Attach reference files, scripts, examples, source assets
                </div>
              </div>
              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="block text-sm font-medium mb-1 text-[#dbdee1]">Bounty (USD)</label>
                  <input type="number" class="w-full p-2 border border-[#3f4147] bg-[#1e1f22] text-[#f2f3f5] rounded-lg text-sm" placeholder="25.00" />
                </div>
                <div>
                  <label class="block text-sm font-medium mb-1 text-[#dbdee1]">Bounty (RMB)</label>
                  <input type="number" class="w-full p-2 border border-[#3f4147] bg-[#1e1f22] text-[#f2f3f5] rounded-lg text-sm" placeholder="178.00" />
                </div>
              </div>
              <div class="p-3 bg-sky-500/10 rounded-lg border border-sky-500/20 text-xs text-sky-300">
                <i class="fas fa-globe mr-1"></i>Creators see only their configured currency (USD or RMB). Both must be set.
              </div>
              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="block text-sm font-medium mb-1 text-[#dbdee1]">Bonus Tier Bounty (USD)</label>
                  <input type="number" class="w-full p-2 border border-[#3f4147] bg-[#1e1f22] text-[#f2f3f5] rounded-lg text-sm" placeholder="35.00" />
                </div>
                <div>
                  <label class="block text-sm font-medium mb-1 text-[#dbdee1]">Bonus Tier Bounty (RMB)</label>
                  <input type="number" class="w-full p-2 border border-[#3f4147] bg-[#1e1f22] text-[#f2f3f5] rounded-lg text-sm" placeholder="249.00" />
                </div>
              </div>
              <div class="p-3 bg-amber-500/10 rounded-lg border border-amber-500/20 text-xs text-amber-300">
                <i class="fas fa-star mr-1"></i>Tiered payout: "really good" submissions get the bonus tier bounty.
              </div>
              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="block text-sm font-medium mb-1 text-[#dbdee1]">Max Attempts</label>
                  <input type="number" class="w-full p-2 border border-[#3f4147] bg-[#1e1f22] text-[#f2f3f5] rounded-lg text-sm" placeholder="5" />
                </div>
                <div>
                  <label class="block text-sm font-medium mb-1 text-[#dbdee1]">Deadline</label>
                  <input type="date" class="w-full p-2 border border-[#3f4147] bg-[#1e1f22] text-[#f2f3f5] rounded-lg text-sm" />
                </div>
              </div>
              <div class="flex space-x-2">
                <button class="flex-1 py-2 bg-[#35373c] text-[#949ba4] rounded-lg text-sm hover:bg-[#3f4147]">
                  <i class="fas fa-save mr-1"></i>Save as Draft
                </button>
                <button class="flex-1 py-2 bg-[#5865f2] text-white rounded-lg text-sm hover:bg-[#4752c4]">
                  <i class="fas fa-paper-plane mr-1"></i>Publish
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Modifying Tasks -->
      <div>
        <h3 class="text-xl font-semibold mb-4 text-purple-400">Modifying Tasks</h3>
        <div class="bg-[#1e1f22] rounded-lg p-6">
          <div class="bg-[#313338] rounded-lg shadow-md p-4 border border-[#3f4147]">
            <div class="flex items-center justify-between mb-4">
              <h4 class="font-semibold text-[#f2f3f5]">Edit: Voice Recording #42</h4>
              <span class="px-2 py-1 bg-yellow-500/20 text-yellow-300 text-xs font-semibold rounded">DRAFT</span>
            </div>
            <div class="space-y-3">
              <div class="p-3 bg-yellow-500/10 rounded-lg border border-yellow-500/20 text-sm text-yellow-300">
                <i class="fas fa-exclamation-triangle text-yellow-400 mr-1"></i>
                Modifying a live task will notify all assigned creators.
              </div>
              <div>
                <label class="block text-sm font-medium mb-1 text-[#dbdee1]">Pay ($)</label>
                <div class="flex items-center space-x-2">
                  <input type="number" class="w-full p-2 border border-[#3f4147] bg-[#1e1f22] text-[#f2f3f5] rounded-lg text-sm" value="25.00" />
                  <span class="text-xs text-[#72767d]">was $20.00</span>
                </div>
              </div>
              <div>
                <label class="block text-sm font-medium mb-1 text-[#dbdee1]">Deadline Extension</label>
                <input type="date" class="w-full p-2 border border-[#3f4147] bg-[#1e1f22] text-[#f2f3f5] rounded-lg text-sm" />
              </div>
              <div>
                <label class="block text-sm font-medium mb-1 text-[#dbdee1]">Additional Attempts</label>
                <input type="number" class="w-full p-2 border border-[#3f4147] bg-[#1e1f22] text-[#f2f3f5] rounded-lg text-sm" value="3" />
              </div>
              <button class="w-full py-2 bg-purple-600 text-white rounded-lg text-sm hover:bg-purple-700">
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Special Bounties & Reviewing/Approving -->
    <div class="grid md:grid-cols-3 gap-6 mb-8">
      <div class="p-4 bg-orange-500/10 rounded-lg">
        <h4 class="font-semibold text-orange-400 mb-2"><i class="fas fa-gem mr-2"></i>Special Bounties</h4>
        <p class="text-sm text-orange-300 mb-3">For hard or high-priority tasks, supermods can issue special bounties with increased pay.</p>
        <div class="bg-[#313338] rounded-lg p-3 border border-[#3f4147]">
          <div class="flex items-center justify-between mb-2">
            <span class="font-medium text-sm text-[#f2f3f5]">Urgent: Mandarin VO</span>
            <span class="text-green-400 font-bold text-sm">$75.00</span>
          </div>
          <span class="text-xs px-2 py-0.5 bg-red-500/20 text-red-300 rounded">BOUNTY</span>
        </div>
      </div>

      <div class="p-4 bg-green-500/10 rounded-lg">
        <h4 class="font-semibold text-green-400 mb-2"><i class="fas fa-clipboard-check mr-2"></i>Reviewing Tasks</h4>
        <p class="text-sm text-green-300 mb-3">Mods review submissions against task requirements and checklist criteria.</p>
        <ul class="text-sm text-green-300 space-y-1">
          <li>• Check quality against template</li>
          <li>• Verify format and duration</li>
          <li>• Provide feedback to creator</li>
        </ul>
      </div>

      <div class="p-4 bg-blue-500/10 rounded-lg">
        <h4 class="font-semibold text-blue-400 mb-2"><i class="fas fa-check-double mr-2"></i>Approving Tasks</h4>
        <p class="text-sm text-blue-300 mb-3">Supermods approve tasks, triggering payment to the creator's wallet.</p>
        <ul class="text-sm text-blue-300 space-y-1">
          <li>• Final quality check</li>
          <li>• Approve triggers payment</li>
          <li>• Reject with reason</li>
        </ul>
      </div>
    </div>

    <!-- Managed Tasks Table (Mod/SuperMod view) -->
    <div>
      <h3 class="text-xl font-semibold mb-4 text-green-400">Managed Tasks (Mod View)</h3>
      <div class="bg-[#1e1f22] rounded-lg p-6">
        <div class="flex items-center space-x-4 mb-4">
          <button class="px-4 py-2 bg-green-600 text-white rounded-lg text-sm">All Tasks</button>
          <button class="px-4 py-2 bg-[#313338] border border-[#3f4147] rounded-lg text-sm text-[#949ba4] hover:bg-[#35373c]">Draft</button>
          <button class="px-4 py-2 bg-[#313338] border border-[#3f4147] rounded-lg text-sm text-[#949ba4] hover:bg-[#35373c]">Active</button>
          <button class="px-4 py-2 bg-[#313338] border border-[#3f4147] rounded-lg text-sm text-[#949ba4] hover:bg-[#35373c]">Locked</button>
          <button class="px-4 py-2 bg-[#313338] border border-[#3f4147] rounded-lg text-sm text-[#949ba4] hover:bg-[#35373c]">Approved</button>
        </div>
        <table class="w-full text-sm">
          <thead>
            <tr class="bg-[#313338]">
              <th class="p-3 text-left font-semibold text-[#dbdee1]">Task</th>
              <th class="p-3 text-left font-semibold text-[#dbdee1]">Channel</th>
              <th class="p-3 text-center font-semibold text-[#dbdee1]">Status</th>
              <th class="p-3 text-center font-semibold text-[#dbdee1]">Submissions</th>
              <th class="p-3 text-right font-semibold text-[#dbdee1]">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="task in managedTasks" :key="task.id" class="border-t border-[#3f4147]">
              <td class="p-3 font-medium text-[#f2f3f5]">{{ task.name }}</td>
              <td class="p-3 text-[#72767d]">{{ task.channel }}</td>
              <td class="p-3 text-center">
                <span class="px-2 py-0.5 rounded text-xs" :class="task.statusClass">{{ task.status }}</span>
              </td>
              <td class="p-3 text-center">{{ task.submissions }}</td>
              <td class="p-3 text-right">
                <button v-if="task.status === 'Draft'" class="text-blue-400 hover:text-blue-300 text-xs mr-2">Publish</button>
                <button v-if="task.status === 'Active'" class="text-yellow-400 hover:text-yellow-300 text-xs mr-2">Pull Back</button>
                <button class="text-blue-400 hover:text-blue-300 text-xs mr-2">Edit</button>
                <button class="text-[#72767d] hover:text-[#949ba4] text-xs">Archive</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Task FSM Reference -->
    <div class="mt-8">
      <h3 class="text-xl font-semibold mb-4 text-[#f2f3f5]">Task Lifecycle (FSM)</h3>
      <div class="grid grid-cols-3 md:grid-cols-6 gap-3 mb-4">
        <div class="p-3 bg-[#35373c] rounded-lg text-center">
          <i class="fas fa-edit text-xl text-[#949ba4] mb-1"></i>
          <div class="font-semibold text-xs text-[#f2f3f5]">DRAFT</div>
          <p class="text-[10px] text-[#72767d] mt-0.5">Being written by mod</p>
        </div>
        <div class="p-3 bg-green-500/15 rounded-lg text-center">
          <i class="fas fa-play-circle text-xl text-green-400 mb-1"></i>
          <div class="font-semibold text-xs text-[#f2f3f5]">ACTIVE</div>
          <p class="text-[10px] text-[#72767d] mt-0.5">Open for attempts</p>
        </div>
        <div class="p-3 bg-orange-500/15 rounded-lg text-center">
          <i class="fas fa-lock text-xl text-orange-400 mb-1"></i>
          <div class="font-semibold text-xs text-[#f2f3f5]">LOCKED</div>
          <p class="text-[10px] text-[#72767d] mt-0.5">48h exclusive revision</p>
        </div>
        <div class="p-3 bg-blue-500/15 rounded-lg text-center">
          <i class="fas fa-check-circle text-xl text-blue-400 mb-1"></i>
          <div class="font-semibold text-xs text-[#f2f3f5]">APPROVED</div>
          <p class="text-[10px] text-[#72767d] mt-0.5">Winner chosen</p>
        </div>
        <div class="p-3 bg-yellow-500/15 rounded-lg text-center">
          <i class="fas fa-dollar-sign text-xl text-yellow-400 mb-1"></i>
          <div class="font-semibold text-xs text-[#f2f3f5]">PAID</div>
          <p class="text-[10px] text-[#72767d] mt-0.5">Bounty processed</p>
        </div>
        <div class="p-3 bg-[#35373c] rounded-lg text-center">
          <i class="fas fa-archive text-xl text-[#949ba4] mb-1"></i>
          <div class="font-semibold text-xs text-[#f2f3f5]">ARCHIVED</div>
          <p class="text-[10px] text-[#72767d] mt-0.5">Terminal / cancelled</p>
        </div>
      </div>

      <div class="bg-[#1e1f22] rounded-lg p-4 border border-[#3f4147]">
        <h4 class="font-semibold text-sm text-[#f2f3f5] mb-3">Key Transitions</h4>
        <div class="grid md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 bg-[#313338] rounded-lg border border-[#3f4147]">
            <div class="font-semibold text-blue-300 mb-1">DRAFT → ACTIVE (Publish)</div>
            <p class="text-[#949ba4]">Mod publishes the task to its channel, making it visible for creators to submit attempts.</p>
          </div>
          <div class="p-3 bg-[#313338] rounded-lg border border-[#3f4147]">
            <div class="font-semibold text-yellow-300 mb-1">ACTIVE → DRAFT (Pull Back)</div>
            <p class="text-[#949ba4]">Mod pulls the task back to draft for editing. Existing in-progress attempts remain but no new attempts accepted.</p>
          </div>
          <div class="p-3 bg-[#313338] rounded-lg border border-[#3f4147]">
            <div class="font-semibold text-orange-300 mb-1">ACTIVE → LOCKED (Lock Near-Perfect)</div>
            <p class="text-[#949ba4]">A mod sees a near-perfect attempt and locks the task. Creator gets exclusive 48h access; revision attempts are free.</p>
          </div>
          <div class="p-3 bg-[#313338] rounded-lg border border-[#3f4147]">
            <div class="font-semibold text-green-300 mb-1">ACTIVE/LOCKED → APPROVED (Winner Chosen)</div>
            <p class="text-[#949ba4]">An attempt is approved. Task moves to APPROVED; all other attempts are auto-rejected.</p>
          </div>
          <div class="p-3 bg-[#313338] rounded-lg border border-[#3f4147]">
            <div class="font-semibold text-emerald-300 mb-1">APPROVED → PAID (Process Payment)</div>
            <p class="text-[#949ba4]">Admin/system processes the bounty payout for the winning attempt.</p>
          </div>
          <div class="p-3 bg-[#313338] rounded-lg border border-[#3f4147]">
            <div class="font-semibold text-red-300 mb-1">APPROVED → ACTIVE (Senior Audit Reject)</div>
            <p class="text-[#949ba4]">A supermod audits the approved work and reverses the approval. Task reopens for new attempts.</p>
          </div>
        </div>
        <p class="text-xs text-[#72767d] mt-3">
          <strong class="text-[#949ba4]">Note:</strong> See the <strong>State Machine</strong> page for the full interactive FSM with coupling logic between Task and Attempt lifecycles.
        </p>
      </div>
    </div>
  </SectionCard>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import SectionCard from '../components/ui/SectionCard.vue';

const managedTasks = ref([
  { id: 1, name: 'Voice Recording #42', channel: '#voiceover-basic', status: 'Active', submissions: 8, statusClass: 'bg-green-500/20 text-green-300' },
  { id: 2, name: 'Video Acting #15', channel: '#video-acting', status: 'Locked', submissions: 3, statusClass: 'bg-orange-500/20 text-orange-300' },
  { id: 3, name: 'Translation #28', channel: '#translation', status: 'Approved', submissions: 12, statusClass: 'bg-blue-500/20 text-blue-300' },
  { id: 4, name: 'VO Pro #7', channel: '#voiceover-pro', status: 'Draft', submissions: 0, statusClass: 'bg-[#35373c] text-[#949ba4]' },
  { id: 5, name: 'Illustration Batch #8', channel: '#illustration', status: 'Paid', submissions: 5, statusClass: 'bg-yellow-500/20 text-yellow-300' },
]);
</script>
