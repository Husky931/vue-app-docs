<template>
  <SectionCard>
    <template #title>Creator Roles & Progression</template>

    <div class="grid md:grid-cols-2 gap-8">
      <!-- Creator Role -->
      <div>
        <h3 class="text-xl font-semibold mb-4 text-green-400">Creator (Basic)</h3>
        <div class="space-y-3">
          <div class="p-4 bg-green-500/10 rounded-lg">
            <h4 class="font-semibold text-green-400 mb-2">Core Capabilities</h4>
            <ul class="text-sm text-green-300 space-y-1">
              <li>• Access unlocked channels</li>
              <li>• Submit attempts for open tasks</li>
              <li>• File appeals for rejections</li>
              <li>• View personal earnings ledger</li>
            </ul>
          </div>

          <div class="p-4 bg-blue-500/10 rounded-lg">
            <h4 class="font-semibold text-blue-400 mb-2">Progression Path</h4>
            <div class="space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-sm text-[#dbdee1]">Complete Training</span>
                <i class="fas fa-arrow-right text-[#72767d]"></i>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-sm text-[#dbdee1]">Earn Proficiency Tags</span>
                <i class="fas fa-arrow-right text-[#72767d]"></i>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-sm text-[#dbdee1]">Unlock Advanced Channels</span>
                <i class="fas fa-arrow-right text-[#72767d]"></i>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-sm font-semibold text-[#f2f3f5]">Become Super Creator</span>
                <i class="fas fa-check text-green-400"></i>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Super Creator Role -->
      <div>
        <h3 class="text-xl font-semibold mb-4 text-blue-400">Super Creator (Advanced)</h3>
        <div class="space-y-3">
          <div class="p-4 bg-blue-500/10 rounded-lg">
            <h4 class="font-semibold text-blue-400 mb-2">Enhanced Capabilities</h4>
            <ul class="text-sm text-blue-300 space-y-1">
              <li>• All Creator privileges</li>
              <li>• Peer review tasks (not own)</li>
              <li>• Access to premium channels</li>
              <li>• Higher task limits</li>
            </ul>
          </div>

          <div class="p-4 bg-purple-500/10 rounded-lg">
            <h4 class="font-semibold text-purple-400 mb-2">Requirements</h4>
            <ul class="text-sm text-purple-300 space-y-1">
              <li>• 50+ completed tasks</li>
              <li>• 95%+ approval rate</li>
              <li>• 3+ proficiency tags</li>
              <li>• Clean appeal record</li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <!-- Creator Dashboard -->
    <div class="mt-8">
      <h3 class="text-xl font-semibold mb-4 text-[#f2f3f5]">Creator Dashboard Interface</h3>
      <div class="bg-[#1e1f22] rounded-lg p-6">
        <div class="grid md:grid-cols-4 gap-4 mb-6">
          <div class="bg-[#313338] p-4 rounded-lg text-center border border-[#3f4147]">
            <div class="text-2xl font-bold text-green-400">$125.75</div>
            <div class="text-sm text-[#949ba4]">Current Balance</div>
          </div>
          <div class="bg-[#313338] p-4 rounded-lg text-center border border-[#3f4147]">
            <div class="text-2xl font-bold text-blue-400">23</div>
            <div class="text-sm text-[#949ba4]">Tasks Completed</div>
          </div>
          <div class="bg-[#313338] p-4 rounded-lg text-center border border-[#3f4147]">
            <div class="text-2xl font-bold text-purple-400">96%</div>
            <div class="text-sm text-[#949ba4]">Approval Rate</div>
          </div>
          <div class="bg-[#313338] p-4 rounded-lg text-center border border-[#3f4147]">
            <div class="text-2xl font-bold text-orange-400">2</div>
            <div class="text-sm text-[#949ba4]">Active Tasks</div>
          </div>
        </div>

        <div class="grid md:grid-cols-2 gap-6">
          <div>
            <h4 class="font-semibold mb-3 text-[#f2f3f5]">Recent Activity</h4>
            <div class="space-y-2">
              <div class="p-3 bg-[#313338] rounded-lg border border-[#3f4147]">
                <div class="flex items-center justify-between">
                  <span class="text-sm font-medium text-[#f2f3f5]">Voice Task Approved</span>
                  <span class="text-green-400 font-semibold">+$25.00</span>
                </div>
                <div class="text-xs text-[#72767d]">2 hours ago</div>
              </div>
              <div class="p-3 bg-[#313338] rounded-lg border border-[#3f4147]">
                <div class="flex items-center justify-between">
                  <span class="text-sm font-medium text-[#f2f3f5]">Video Task Submitted</span>
                  <span class="text-blue-400">Pending</span>
                </div>
                <div class="text-xs text-[#72767d]">5 hours ago</div>
              </div>
            </div>
          </div>

          <div>
            <h4 class="font-semibold mb-3 text-[#f2f3f5]">Available Tasks</h4>
            <div class="space-y-2">
              <div class="p-3 bg-[#313338] rounded-lg border border-[#3f4147]">
                <div class="flex items-center justify-between">
                  <span class="text-sm font-medium text-[#f2f3f5]">English Voiceover</span>
                  <span class="text-green-400 font-semibold">$30.00</span>
                </div>
                <div class="text-xs text-[#72767d]">1 day left</div>
              </div>
              <div class="p-3 bg-[#313338] rounded-lg border border-[#3f4147]">
                <div class="flex items-center justify-between">
                  <span class="text-sm font-medium text-[#f2f3f5]">Commercial Script</span>
                  <span class="text-green-400 font-semibold">$45.00</span>
                </div>
                <div class="text-xs text-[#72767d]">2 days left</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </SectionCard>
</template>

<script setup lang="ts">
import SectionCard from '../components/ui/SectionCard.vue';
</script>