<template>
  <SectionCard>
    <template #title>{{ t('channel.management') }}</template>

    <div class="grid md:grid-cols-3 gap-6 mb-8">
      <!-- Special Channels -->
      <div class="p-4 bg-blue-500/10 rounded-lg">
        <h4 class="font-semibold text-blue-400 mb-3"><i class="fas fa-star mr-2"></i>{{ t('channel.special') }}</h4>
        <div class="space-y-2">
          <div class="bg-[#313338] rounded-lg p-3 border border-[#3f4147]">
            <div class="flex items-center justify-between">
              <div class="flex items-center space-x-2">
                <span class="font-medium text-sm text-[#f2f3f5]">#{{ getChannelName('announcements', 'announcements') }}</span>
                <span class="text-xs px-2 py-0.5 bg-gray-500/20 text-gray-300 rounded">{{ t('common.fixed') }}</span>
              </div>
              <div class="flex items-center space-x-2">
                <span class="text-xs text-[#72767d]">{{ t('common.mods') }}: Mod_Alice, Mod_Bob</span>
                <button class="text-gray-500 cursor-not-allowed" title="Cannot delete special channels" disabled>
                  <i class="fas fa-trash"></i>
                </button>
              </div>
            </div>
            <p class="text-xs text-[#72767d] mt-1">{{ getChannelDescription('announcements', 'System-wide updates, read-only for creators') }}</p>
          </div>
          <div class="bg-[#313338] rounded-lg p-3 border border-[#3f4147]">
            <div class="flex items-center justify-between">
              <div class="flex items-center space-x-2">
                <span class="font-medium text-sm text-[#f2f3f5]">#{{ getChannelName('beginner-training', 'beginner-training') }}</span>
                <span class="text-xs px-2 py-0.5 bg-gray-500/20 text-gray-300 rounded">{{ t('common.fixed') }}</span>
              </div>
              <div class="flex items-center space-x-2">
                <span class="text-xs text-[#72767d]">{{ t('common.mods') }}: Mod_Alice</span>
                <button class="text-gray-500 cursor-not-allowed" title="Cannot delete special channels" disabled>
                  <i class="fas fa-trash"></i>
                </button>
              </div>
            </div>
            <p class="text-xs text-[#72767d] mt-1">{{ getChannelDescription('beginner-training', 'New user training and orientation') }}</p>
          </div>
          <div class="bg-[#313338] rounded-lg p-3 border border-[#3f4147]">
            <div class="flex items-center justify-between">
              <div class="flex items-center space-x-2">
                <span class="font-medium text-sm text-[#f2f3f5]">#{{ getChannelName('appeals', 'appeals') }}</span>
                <span class="text-xs px-2 py-0.5 bg-gray-500/20 text-gray-300 rounded">{{ t('common.fixed') }}</span>
              </div>
              <div class="flex items-center space-x-2">
                <span class="text-xs text-[#72767d]">{{ t('common.mods') }}: Mod_Bob, Mod_Charlie</span>
                <button class="text-gray-500 cursor-not-allowed" title="Cannot delete special channels" disabled>
                  <i class="fas fa-trash"></i>
                </button>
              </div>
            </div>
            <p class="text-xs text-[#72767d] mt-1">{{ getChannelDescription('appeals', 'Dispute resolution for rejected tasks') }}</p>
          </div>
          <div class="bg-[#313338] rounded-lg p-3 border border-[#3f4147]">
            <div class="flex items-center justify-between">
              <div class="flex items-center space-x-2">
                <span class="font-medium text-sm text-[#f2f3f5]">#{{ getChannelName('payment-issues', 'payment-issues') }}</span>
                <span class="text-xs px-2 py-0.5 bg-gray-500/20 text-gray-300 rounded">{{ t('common.fixed') }}</span>
              </div>
              <div class="flex items-center space-x-2">
                <span class="text-xs text-[#72767d]">{{ t('common.mods') }}: Supermods, Admins</span>
                <button class="text-gray-500 cursor-not-allowed" title="Cannot delete special channels" disabled>
                  <i class="fas fa-trash"></i>
                </button>
              </div>
            </div>
            <p class="text-xs text-[#72767d] mt-1">{{ getChannelDescription('payment-issues', 'Private payment discussions - only visible to supermods and admins') }}</p>
          </div>
        </div>
      </div>

      <!-- Task Channels -->
      <div class="p-4 bg-purple-500/10 rounded-lg">
        <h4 class="font-semibold text-purple-400 mb-3"><i class="fas fa-tasks mr-2"></i>{{ t('channel.task') }}</h4>
        <div class="space-y-2">
          <div class="bg-[#313338] rounded-lg p-3 border border-[#3f4147]">
            <div class="flex items-center justify-between">
              <span class="font-medium text-sm text-[#f2f3f5]">#{{ getChannelName('voiceover-basic', 'voiceover-basic') }}</span>
              <div class="flex items-center space-x-2">
                <span class="text-xs text-[#72767d]">{{ t('common.tag') }}: Voiceover</span>
                <span class="text-xs text-[#72767d]">{{ t('common.mods') }}: Mod_Alice</span>
                <button class="text-red-400 hover:text-red-300 text-sm" title="Delete channel">
                  <i class="fas fa-trash"></i>
                </button>
              </div>
            </div>
            <p class="text-xs text-[#72767d] mt-1">{{ getChannelDescription('voiceover-basic', 'Entry-level voiceover tasks') }}</p>
          </div>
          <div class="bg-[#313338] rounded-lg p-3 border border-[#3f4147]">
            <div class="flex items-center justify-between">
              <span class="font-medium text-sm text-[#f2f3f5]">#{{ getChannelName('voiceover-pro', 'voiceover-pro') }}</span>
              <div class="flex items-center space-x-2">
                <span class="text-xs text-[#72767d]">{{ t('common.tag') }}: Pro VO</span>
                <span class="text-xs text-[#72767d]">{{ t('common.mods') }}: Mod_Alice, Mod_Bob</span>
                <button class="text-red-400 hover:text-red-300 text-sm" title="Delete channel">
                  <i class="fas fa-trash"></i>
                </button>
              </div>
            </div>
            <p class="text-xs text-[#72767d] mt-1">{{ getChannelDescription('voiceover-pro', 'Advanced voiceover tasks') }}</p>
          </div>
          <div class="bg-[#313338] rounded-lg p-3 border border-[#3f4147]">
            <div class="flex items-center justify-between">
              <span class="font-medium text-sm text-[#f2f3f5]">#{{ getChannelName('video-acting', 'video-acting') }}</span>
              <div class="flex items-center space-x-2">
                <span class="text-xs text-[#72767d]">{{ t('common.tag') }}: Video</span>
                <span class="text-xs text-[#72767d]">{{ t('common.mods') }}: Mod_Bob</span>
                <button class="text-red-400 hover:text-red-300 text-sm" title="Delete channel">
                  <i class="fas fa-trash"></i>
                </button>
              </div>
            </div>
            <p class="text-xs text-[#72767d] mt-1">{{ getChannelDescription('video-acting', 'Video performance tasks') }}</p>
          </div>
          <div class="bg-[#313338] rounded-lg p-3 border border-[#3f4147]">
            <div class="flex items-center justify-between">
              <span class="font-medium text-sm text-[#f2f3f5]">#{{ getChannelName('translation', 'translation') }}</span>
              <div class="flex items-center space-x-2">
                <span class="text-xs text-[#72767d]">{{ t('common.tag') }}: Translation</span>
                <span class="text-xs text-[#72767d]">{{ t('common.mods') }}: Mod_Charlie</span>
                <button class="text-red-400 hover:text-red-300 text-sm" title="Delete channel">
                  <i class="fas fa-trash"></i>
                </button>
              </div>
            </div>
            <p class="text-xs text-[#72767d] mt-1">{{ getChannelDescription('translation', 'Text translation tasks') }}</p>
          </div>
        </div>
      </div>

      <!-- Discussion Channels -->
      <div class="p-4 bg-green-500/10 rounded-lg">
        <h4 class="font-semibold text-green-400 mb-3"><i class="fas fa-comments mr-2"></i>{{ t('channel.discussion') }}</h4>
        <div class="space-y-2">
          <div class="bg-[#313338] rounded-lg p-3 border border-[#3f4147]">
            <div class="flex items-center justify-between">
              <span class="font-medium text-sm text-[#f2f3f5]">#{{ getChannelName('general', 'general') }}</span>
              <div class="flex items-center space-x-2">
                <span class="text-xs text-[#72767d]">{{ t('common.public') }}</span>
                <span class="text-xs text-[#72767d]">{{ t('common.mods') }}: Mod_Alice, Mod_Bob</span>
                <button class="text-red-400 hover:text-red-300 text-sm" title="Delete channel">
                  <i class="fas fa-trash"></i>
                </button>
              </div>
            </div>
            <p class="text-xs text-[#72767d] mt-1">{{ getChannelDescription('general', 'Open discussion for all users') }}</p>
          </div>
          <div class="bg-[#313338] rounded-lg p-3 border border-[#3f4147]">
            <div class="flex items-center justify-between">
              <span class="font-medium text-sm text-[#f2f3f5]">#{{ getChannelName('feedback', 'feedback') }}</span>
              <div class="flex items-center space-x-2">
                <span class="text-xs text-[#72767d]">{{ t('common.public') }}</span>
                <span class="text-xs text-[#72767d]">{{ t('common.mods') }}: Mod_Bob</span>
                <button class="text-red-400 hover:text-red-300 text-sm" title="Delete channel">
                  <i class="fas fa-trash"></i>
                </button>
              </div>
            </div>
            <p class="text-xs text-[#72767d] mt-1">{{ getChannelDescription('feedback', 'Product feedback and suggestions') }}</p>
          </div>
          <div class="bg-[#313338] rounded-lg p-3 border border-[#3f4147]">
            <div class="flex items-center justify-between">
              <span class="font-medium text-sm text-[#f2f3f5]">#{{ getChannelName('tips', 'tips') }}</span>
              <div class="flex items-center space-x-2">
                <span class="text-xs text-[#72767d]">{{ t('common.public') }}</span>
                <span class="text-xs text-[#72767d]">{{ t('common.mods') }}: Mod_Charlie</span>
                <button class="text-red-400 hover:text-red-300 text-sm" title="Delete channel">
                  <i class="fas fa-trash"></i>
                </button>
              </div>
            </div>
            <p class="text-xs text-[#72767d] mt-1">{{ getChannelDescription('tips', 'Best practices and creator tips') }}</p>
          </div>
          <div class="bg-[#313338] rounded-lg p-3 border border-[#3f4147]">
            <div class="flex items-center justify-between">
              <span class="font-medium text-sm text-[#f2f3f5]">#{{ getChannelName('off-topic', 'off-topic') }}</span>
              <div class="flex items-center space-x-2">
                <span class="text-xs text-[#72767d]">{{ t('common.public') }}</span>
                <span class="text-xs text-[#72767d]">{{ t('common.mods') }}: Mod_Alice, Mod_Charlie</span>
                <button class="text-red-400 hover:text-red-300 text-sm" title="Delete channel">
                  <i class="fas fa-trash"></i>
                </button>
              </div>
            </div>
            <p class="text-xs text-[#72767d] mt-1">{{ getChannelDescription('off-topic', 'Casual chat') }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Channel Configuration -->
    <div>
      <h3 class="text-xl font-semibold mb-4 text-orange-400">{{ t('channel.configuration') }}</h3>
      <div class="bg-[#1e1f22] rounded-lg p-6">
        <div class="bg-[#313338] rounded-lg shadow-md p-4 border border-[#3f4147]">
          <h4 class="font-semibold mb-3 text-[#f2f3f5]">{{ t('channel.create_new') }}</h4>
          <div class="mb-3 p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg">
            <p class="text-sm text-blue-300">
              <i class="fas fa-info-circle mr-2"></i>
              <strong>Note:</strong> {{ t('channel.special_note') }}
            </p>
          </div>
          <div class="grid md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium mb-1 text-[#dbdee1]">{{ t('channel.name') }}</label>
              <input type="text" class="w-full p-2 border border-[#3f4147] bg-[#1e1f22] text-[#f2f3f5] rounded-lg text-sm" placeholder="#channel-name" />
            </div>
            <div>
              <label class="block text-sm font-medium mb-1 text-[#dbdee1]">{{ t('channel.type') }}</label>
              <select class="w-full p-2 border border-[#3f4147] bg-[#1e1f22] text-[#f2f3f5] rounded-lg text-sm">
                <option value="task">Task</option>
                <option value="discussion">Discussion</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium mb-1 text-[#dbdee1]">Required Tag (for task channels)</label>
              <select class="w-full p-2 border border-[#3f4147] bg-[#1e1f22] text-[#f2f3f5] rounded-lg text-sm">
                <option>None</option>
                <option>Voiceover</option>
                <option>Video Acting</option>
                <option>Translation</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium mb-1 text-[#dbdee1]">{{ t('channel.assigned_mods') }}</label>
              <div class="space-y-2">
                <div class="flex items-center space-x-2">
                  <select class="flex-1 p-2 border border-[#3f4147] bg-[#1e1f22] text-[#f2f3f5] rounded-lg text-sm">
                    <option>{{ t('channel.select_mod') }}</option>
                    <option>Mod_Alice</option>
                    <option>Mod_Bob</option>
                    <option>Mod_Charlie</option>
                  </select>
                  <button class="px-3 py-2 bg-green-600 text-white rounded-lg text-sm hover:bg-green-700">
                    <i class="fas fa-plus"></i>
                  </button>
                </div>
                <div class="space-y-1">
                  <div class="flex items-center justify-between bg-[#2b2d31] p-2 rounded">
                    <span class="text-sm text-[#f2f3f5]">Mod_Alice</span>
                    <button class="text-red-400 hover:text-red-300 text-sm">
                      <i class="fas fa-times"></i>
                    </button>
                  </div>
                  <div class="flex items-center justify-between bg-[#2b2d31] p-2 rounded">
                    <span class="text-sm text-[#f2f3f5]">Mod_Bob</span>
                    <button class="text-red-400 hover:text-red-300 text-sm">
                      <i class="fas fa-times"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="mt-4">
              <label class="block text-sm font-medium mb-1 text-[#dbdee1]">{{ t('channel.description') }}</label>
            <textarea class="w-full p-2 border border-[#3f4147] bg-[#1e1f22] text-[#f2f3f5] rounded-lg text-sm" rows="2" placeholder="Channel description..."></textarea>
          </div>
          <div class="mt-4 flex space-x-2">
            <button class="px-6 py-2 bg-orange-600 text-white rounded-lg text-sm hover:bg-orange-700">
              {{ t('channel.save') }}
            </button>
            <button class="px-6 py-2 bg-[#35373c] text-[#949ba4] rounded-lg text-sm hover:bg-[#3f4147]">
              {{ t('channel.cancel') }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </SectionCard>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import SectionCard from '../components/ui/SectionCard.vue'
import { useLocalization } from '../composables/useLocalization'

const { t, getChannelName, getChannelDescription, initLanguage } = useLocalization()

// Initialize language on component mount
onMounted(() => {
  initLanguage()
})
</script>
