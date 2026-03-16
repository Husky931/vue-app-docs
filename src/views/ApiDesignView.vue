<template>
  <SectionCard>
    <template #title>API Design</template>

    <div class="space-y-8">
      <!-- Task APIs -->
      <div>
        <h3 class="text-xl font-semibold mb-4 text-blue-400">Task Management APIs （Ignore Work-in-progress)</h3>
        <div class="space-y-4">
          <div class="bg-[#1e1f22] rounded-lg p-4">
            <h4 class="font-semibold mb-2 text-[#f2f3f5]">POST /api/tasks</h4>
            <p class="text-sm text-[#949ba4] mb-2">Create a new task</p>
            <pre class="text-sm bg-gray-900 text-gray-100 p-3 rounded overflow-x-auto"><code>{
  "title": "Voice Recording Task",
  "description": "Record a 30-second voice sample...",
  "type": "upload_task",
  "requirements": {...},
  "bounty": 25.00
}</code></pre>
          </div>

          <div class="bg-[#1e1f22] rounded-lg p-4">
            <h4 class="font-semibold mb-2 text-[#f2f3f5]">POST /api/tasks/{id}/submit</h4>
            <p class="text-sm text-[#949ba4] mb-2">Submit work for a task</p>
            <pre class="text-sm bg-gray-900 text-gray-100 p-3 rounded overflow-x-auto"><code>{
  "files": [
    {
      "type": "audio",
      "url": "https://cdn.example.com/audio.mp3",
      "metadata": {...}
    }
  ],
  "notes": "Here is my submission..."
}</code></pre>
          </div>

          <div class="bg-[#1e1f22] rounded-lg p-4">
            <h4 class="font-semibold mb-2 text-[#f2f3f5]">POST /api/tasks/{id}/approve</h4>
            <p class="text-sm text-[#949ba4] mb-2">Approve a submission (Mods+)</p>
            <pre class="text-sm bg-gray-900 text-gray-100 p-3 rounded overflow-x-auto"><code>{
  "attempt_id": "attempt_uuid",
  "action": "approve",
  "notes": "Great work!",
  "bonus": 5.00
}</code></pre>
          </div>
        </div>
      </div>

      <!-- User APIs -->
      <div>
        <h3 class="text-xl font-semibold mb-4 text-purple-400">User Management APIs</h3>
        <div class="space-y-4">
          <div class="bg-[#1e1f22] rounded-lg p-4">
            <h4 class="font-semibold mb-2 text-[#f2f3f5]">GET /api/users/me</h4>
            <p class="text-sm text-[#949ba4]">Get current user profile</p>
          </div>

          <div class="bg-[#1e1f22] rounded-lg p-4">
            <h4 class="font-semibold mb-2 text-[#f2f3f5]">POST /api/users/tags</h4>
            <p class="text-sm text-[#949ba4]">Award proficiency tags (Mods+)</p>
            <pre class="text-sm bg-gray-900 text-gray-100 p-3 rounded overflow-x-auto"><code>{
  "user_id": "user_uuid",
  "tags": ["native_en", "voiceover_advanced"]
}</code></pre>
          </div>
        </div>
      </div>

      <!-- Automation APIs -->
      <div>
        <h3 class="text-xl font-semibold mb-4 text-green-400">Automation & Webhooks</h3>
        <div class="space-y-4">
          <div class="bg-[#1e1f22] rounded-lg p-4">
            <h4 class="font-semibold mb-2 text-[#f2f3f5]">POST /api/automod/review</h4>
            <p class="text-sm text-[#949ba4]">Automated moderation check</p>
            <pre class="text-sm bg-gray-900 text-gray-100 p-3 rounded overflow-x-auto"><code>// Response
{
  "status": "rejected",
  "reason": "Audio quality below threshold",
  "confidence": 0.92
}</code></pre>
          </div>

          <div class="bg-[#1e1f22] rounded-lg p-4">
            <h4 class="font-semibold mb-2 text-[#f2f3f5]">Webhook: task.completed</h4>
            <p class="text-sm text-[#949ba4]">Notify external systems</p>
            <pre class="text-sm bg-gray-900 text-gray-100 p-3 rounded overflow-x-auto"><code>{
  "event": "task.completed",
  "task_id": "task_uuid",
  "user_id": "user_uuid",
  "bounty": 25.00,
  "timestamp": "2024-01-15T10:30:00Z"
}</code></pre>
          </div>
        </div>
      </div>
    </div>
  </SectionCard>
</template>

<script setup lang="ts">
import SectionCard from '../components/ui/SectionCard.vue';
</script>