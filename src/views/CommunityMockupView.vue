<template>
  <div class="discord-mockup-wrapper">
    <h2 class="text-2xl font-bold mb-2 text-gray-200">Discord-like Community Interface</h2>
    <p class="text-sm text-gray-500 mb-4">This is a CSS/div mockup showing the dev team what the community UI should look like. The whole system is dark-styled like Discord.</p>

    <!-- Discord Mockup Container -->
    <div class="discord-container">
      <!-- Left Sidebar: Channel Navigation -->
      <div class="discord-sidebar">
        <div class="sidebar-header">
          <span class="server-name">Creator Hub</span>
          <i class="fas fa-chevron-down text-xs ml-1 opacity-60"></i>
        </div>

        <!-- Channel Categories -->
        <div class="channel-category">
          <div class="category-header">
            <i class="fas fa-chevron-down text-[10px] mr-1"></i>
            <span>SPECIAL</span>
          </div>
          <div class="channel-item">
            <i class="fas fa-bullhorn channel-icon"></i>
            <span>#announcements</span>
          </div>
          <div class="channel-item">
            <i class="fas fa-graduation-cap channel-icon"></i>
            <span>#beginner-training</span>
          </div>
          <div class="channel-item">
            <i class="fas fa-gavel channel-icon"></i>
            <span>#appeals</span>
          </div>
        </div>

        <div class="channel-category">
          <div class="category-header">
            <i class="fas fa-chevron-down text-[10px] mr-1"></i>
            <span>TASK CHANNELS</span>
          </div>
          <div class="channel-item active">
            <i class="fas fa-hashtag channel-icon"></i>
            <span>#voiceover-basic</span>
            <span class="task-badge">12</span>
          </div>
          <div class="channel-item">
            <i class="fas fa-hashtag channel-icon"></i>
            <span>#voiceover-pro</span>
            <span class="task-badge">5</span>
          </div>
          <div class="channel-item">
            <i class="fas fa-hashtag channel-icon"></i>
            <span>#video-acting</span>
            <span class="task-badge">8</span>
          </div>
          <div class="channel-item">
            <i class="fas fa-hashtag channel-icon"></i>
            <span>#translation</span>
            <span class="task-badge">3</span>
          </div>
          <div class="channel-item locked">
            <i class="fas fa-lock channel-icon"></i>
            <span class="opacity-50">#pro-translation</span>
          </div>
        </div>

        <div class="channel-category">
          <div class="category-header">
            <i class="fas fa-chevron-down text-[10px] mr-1"></i>
            <span>DISCUSSION</span>
          </div>
          <div class="channel-item">
            <i class="fas fa-hashtag channel-icon"></i>
            <span>#general</span>
          </div>
          <div class="channel-item">
            <i class="fas fa-hashtag channel-icon"></i>
            <span>#tips</span>
          </div>
          <div class="channel-item">
            <i class="fas fa-hashtag channel-icon"></i>
            <span>#off-topic</span>
          </div>
        </div>

        <!-- User Panel at bottom -->
        <div class="user-panel">
          <div class="user-avatar">
            <div class="avatar-circle">JD</div>
          </div>
          <div class="user-info">
            <div class="username">John_Doe</div>
          </div>
          <div class="user-actions">
            <i class="fas fa-cog"></i>
          </div>
        </div>
      </div>

      <!-- Main Content Area -->
      <div class="discord-main">
        <!-- Top Navigation Bar -->
        <div class="top-bar">
          <div class="top-bar-left">
            <i class="fas fa-hashtag text-[#72767d] mr-2"></i>
            <span class="channel-title">voiceover-basic</span>
            <span class="channel-divider"></span>
            <span class="channel-topic">Basic voiceover tasks — browse, record, submit attempts</span>
          </div>
          <div class="top-bar-right">
            <router-link to="/wallet" class="wallet-badge" title="Go to Wallet">
              <i class="fas fa-wallet mr-1"></i>
              <span>$1,250.00</span>
            </router-link>
            <router-link to="/notifications" class="top-icon" title="Notifications">
              <i class="fas fa-bell"></i>
              <span class="notif-dot"></span>
            </router-link>
            <div class="top-icon" title="Pinned Messages">
              <i class="fas fa-thumbtack"></i>
            </div>
            <div class="user-profile-pill" @click="profileDropdownOpen = !profileDropdownOpen">
              <div class="profile-avatar">JD</div>
              <span>John_Doe</span>
              <i class="fas fa-chevron-down text-[10px] ml-1"></i>
              <!-- Profile Dropdown -->
              <div v-if="profileDropdownOpen" class="profile-dropdown" @click.stop>
                <router-link to="/profile-edit" class="dropdown-item" @click="profileDropdownOpen = false">
                  <i class="fas fa-user-edit mr-2"></i>Edit Profile
                </router-link>
                <router-link to="/task-list" class="dropdown-item" @click="profileDropdownOpen = false">
                  <i class="fas fa-tasks mr-2"></i>Current Tasks
                </router-link>
                <router-link to="/wallet" class="dropdown-item" @click="profileDropdownOpen = false">
                  <i class="fas fa-wallet mr-2"></i>Wallet
                </router-link>
                <router-link to="/notifications" class="dropdown-item" @click="profileDropdownOpen = false">
                  <i class="fas fa-bell mr-2"></i>Notifications
                </router-link>
                <div class="dropdown-divider"></div>
                <div class="dropdown-item logout">
                  <i class="fas fa-sign-out-alt mr-2"></i>Logout
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Sticky Task Bar (always on top of chat) -->
        <div class="task-bar" :class="{ expanded: taskBarExpanded }" @click="taskBarExpanded = !taskBarExpanded">
          <div class="task-bar-header">
            <div class="task-bar-left">
              <i class="fas fa-tasks mr-2"></i>
              <span class="task-bar-count">{{ filteredTasks.length }} tasks{{ showOnlyAvailable ? ' available' : '' }}</span>
              <span class="task-bar-hint">— click to {{ taskBarExpanded ? 'collapse' : 'expand' }} task list</span>
            </div>
            <div class="task-bar-right">
              <span class="task-stat locked" v-if="tasks.filter(t => t.status === 'locked').length">{{ tasks.filter(t => t.status === 'locked').length }} locked</span>
              <span class="task-stat in-progress">{{ tasks.filter(t => t.status === 'in_progress').length }} in progress</span>
              <span class="task-stat pending">{{ tasks.filter(t => t.status === 'available').length }} available</span>
              <i class="fas" :class="taskBarExpanded ? 'fa-chevron-up' : 'fa-chevron-down'"></i>
            </div>
          </div>
          <!-- Expanded task list -->
          <div v-if="taskBarExpanded" class="task-list" @click.stop>
            <!-- Toggle: Show All vs Show Available -->
            <div class="task-list-toggle">
              <button :class="{ active: showOnlyAvailable }" @click="showOnlyAvailable = true">Show Available</button>
              <button :class="{ active: !showOnlyAvailable }" @click="showOnlyAvailable = false">Show All</button>
            </div>
            <div v-for="task in filteredTasks" :key="task.id" class="task-item" :class="task.status">
              <div class="task-item-left">
                <i class="fas" :class="task.status === 'available' ? 'fa-circle' : task.status === 'in_progress' ? 'fa-clock' : task.status === 'locked' ? 'fa-lock' : 'fa-check-circle'"></i>
                <div>
                  <div class="task-name">{{ task.name }}</div>
                  <div class="task-meta">{{ task.type }} · {{ task.deadline }}</div>
                </div>
              </div>
              <div class="task-item-right">
                <span class="task-bounty">${{ task.bounty }}</span>
                <button v-if="task.status === 'available'" class="submit-btn">Submit Attempt</button>
                <span v-else-if="task.status === 'locked'" class="status-label locked-label"><i class="fas fa-lock mr-1"></i>Locked · {{ task.lockExpires }}</span>
                <span v-else-if="task.status === 'in_progress'" class="status-label in-progress">In Progress</span>
                <span v-else class="status-label done">Done</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Chat Messages Area -->
        <div class="chat-area">
          <div class="chat-messages">
            <!-- System message: new task posted -->
            <div class="message system-message">
              <div class="msg-system-icon"><i class="fas fa-robot"></i></div>
              <div class="msg-content">
                <div class="msg-system-text">
                  <span class="system-label">SYSTEM</span>
                  A new task <strong>"Voice Recording #42 — English Narration"</strong> has been posted. Bounty: <strong>$25</strong>.
                </div>
                <div class="msg-time">Today at 10:30 AM</div>
              </div>
            </div>

            <!-- Mod approval message (was broadcast) -->
            <div class="message">
              <div class="msg-avatar mod">
                <span>MS</span>
              </div>
              <div class="msg-content">
                <div class="msg-header">
                  <span class="msg-username mod">Mod_Sarah</span>
                  <span class="role-badge mod">MOD</span>
                  <span class="msg-timestamp">Today at 10:15 AM</span>
                </div>
                <div class="msg-text">@Bob, your submission for <strong>"Voice Recording #38"</strong> was approved, great job! 🎉</div>
                <div class="msg-reactions">
                  <span class="reaction">🎉 4</span>
                  <span class="reaction">👏 2</span>
                </div>
              </div>
              <!-- Hover toolbar -->
              <div class="msg-hover-toolbar">
                <button title="Reply"><i class="fas fa-reply"></i></button>
                <button title="React"><i class="fas fa-smile"></i></button>
                <button title="Pin"><i class="fas fa-thumbtack"></i></button>
                <button title="More"><i class="fas fa-ellipsis-h"></i></button>
              </div>
            </div>

            <!-- Mod message (reminder) -->
            <div class="message">
              <div class="msg-avatar mod">
                <span>MS</span>
              </div>
              <div class="msg-content">
                <div class="msg-header">
                  <span class="msg-username mod">Mod_Sarah</span>
                  <span class="role-badge mod">MOD</span>
                  <span class="msg-timestamp">Today at 10:00 AM</span>
                </div>
                <div class="msg-text">Reminder: For voiceover tasks, please ensure your recording environment is quiet. Submissions with background noise will be rejected.</div>
                <div class="msg-reactions">
                  <span class="reaction">👍 5</span>
                  <span class="reaction">✅ 3</span>
                </div>
              </div>
              <!-- Hover toolbar -->
              <div class="msg-hover-toolbar">
                <button title="Reply"><i class="fas fa-reply"></i></button>
                <button title="React"><i class="fas fa-smile"></i></button>
                <button title="Pin"><i class="fas fa-thumbtack"></i></button>
                <button title="More"><i class="fas fa-ellipsis-h"></i></button>
              </div>
            </div>

            <!-- Bob's automated submission message -->
            <div class="message">
              <div class="msg-avatar user1">
                <span>UB</span>
              </div>
              <div class="msg-content">
                <div class="msg-header">
                  <span class="msg-username">User_Bob</span>
                  <span class="role-badge creator">CREATOR</span>
                  <span class="msg-timestamp">Today at 9:46 AM</span>
                  <span class="automated-badge">automated message</span>
                </div>
                <div class="msg-text">I just submitted an attempt for <strong>"Voice Recording #42"</strong>.</div>
                <div class="msg-visibility-note">
                  <i class="fas fa-eye mr-1"></i>
                  Visible to: Bob, Mods
                  <span class="msg-visibility-sep">·</span>
                  <router-link to="/review-tasks" class="review-link">Jump to Review Task <i class="fas fa-external-link-alt text-[10px]"></i></router-link>
                </div>
              </div>
              <!-- Hover toolbar -->
              <div class="msg-hover-toolbar">
                <button title="Reply"><i class="fas fa-reply"></i></button>
                <button title="React"><i class="fas fa-smile"></i></button>
                <button title="More"><i class="fas fa-ellipsis-h"></i></button>
              </div>
            </div>

            <!-- User message (Bob asking for tips) -->
            <div class="message">
              <div class="msg-avatar user1">
                <span>UB</span>
              </div>
              <div class="msg-content">
                <div class="msg-header">
                  <span class="msg-username">User_Bob</span>
                  <span class="role-badge creator">CREATOR</span>
                  <span class="msg-timestamp">Today at 9:45 AM</span>
                </div>
                <div class="msg-text">Just submitted my attempt for Voice Recording #42! Any tips on the narration style they want?</div>
              </div>
              <!-- Hover toolbar -->
              <div class="msg-hover-toolbar">
                <button title="Reply"><i class="fas fa-reply"></i></button>
                <button title="React"><i class="fas fa-smile"></i></button>
                <button title="More"><i class="fas fa-ellipsis-h"></i></button>
              </div>
            </div>

            <!-- Reply from Carol -->
            <div class="message">
              <div class="msg-avatar user2">
                <span>UC</span>
              </div>
              <div class="msg-content">
                <div class="msg-header">
                  <span class="msg-username">User_Carol</span>
                  <span class="role-badge creator">CREATOR</span>
                  <span class="msg-timestamp">Today at 9:50 AM</span>
                </div>
                <div class="msg-reply-ref">
                  <i class="fas fa-reply text-[10px] mr-1"></i>
                  Replying to <strong>User_Bob</strong>
                </div>
                <div class="msg-text">Check the task description — they usually want a natural conversational tone, not overly formal. I did #38 which was similar.</div>
                <div class="msg-reactions">
                  <span class="reaction">❤️ 2</span>
                </div>
              </div>
              <!-- Hover toolbar -->
              <div class="msg-hover-toolbar">
                <button title="Reply"><i class="fas fa-reply"></i></button>
                <button title="React"><i class="fas fa-smile"></i></button>
                <button title="More"><i class="fas fa-ellipsis-h"></i></button>
              </div>
            </div>

            <!-- Private message: Mod to User (DM style) -->
            <div class="message private-message">
              <div class="msg-avatar mod">
                <span>MS</span>
              </div>
              <div class="msg-content">
                <div class="msg-header">
                  <span class="msg-username mod">Mod_Sarah</span>
                  <span class="role-badge mod">MOD</span>
                  <span class="private-badge"><i class="fas fa-lock mr-1"></i>Private Message</span>
                  <span class="msg-timestamp">Today at 9:40 AM</span>
                </div>
                <div class="msg-text">Hi John, I noticed your last submission had some audio clipping. Make sure your input level is below -6dB. Happy to help if you need tips!</div>
              </div>
              <!-- Hover toolbar -->
              <div class="msg-hover-toolbar">
                <button title="Reply"><i class="fas fa-reply"></i></button>
                <button title="React"><i class="fas fa-smile"></i></button>
              </div>
            </div>

            <!-- Private message reply: User to Mod -->
            <div class="message private-message">
              <div class="msg-avatar user-self">
                <span>JD</span>
              </div>
              <div class="msg-content">
                <div class="msg-header">
                  <span class="msg-username self">John_Doe</span>
                  <span class="private-badge"><i class="fas fa-lock mr-1"></i>Private Message</span>
                  <span class="msg-timestamp">Today at 9:42 AM</span>
                </div>
                <div class="msg-reply-ref">
                  <i class="fas fa-reply text-[10px] mr-1"></i>
                  Replying to <strong>Mod_Alice</strong>
                </div>
                <div class="msg-text">Thanks for the heads up! I'll re-record with the levels adjusted. Should I resubmit or wait for the current one to be reviewed?</div>
              </div>
              <!-- Hover toolbar -->
              <div class="msg-hover-toolbar">
                <button title="Reply"><i class="fas fa-reply"></i></button>
                <button title="React"><i class="fas fa-smile"></i></button>
              </div>
            </div>

            <!-- Dave's tip -->
            <div class="message">
              <div class="msg-avatar user3">
                <span>UD</span>
              </div>
              <div class="msg-content">
                <div class="msg-header">
                  <span class="msg-username">User_Dave</span>
                  <span class="role-badge super-creator">S.CREATOR</span>
                  <span class="msg-timestamp">Today at 9:30 AM</span>
                </div>
                <div class="msg-text">Pro tip: Use Audacity's noise reduction before submitting. It catches most background hum that the mods flag. 🎙️</div>
                <div class="msg-reactions">
                  <span class="reaction active">👍 8</span>
                  <span class="reaction">🔥 4</span>
                  <span class="reaction">📌 2</span>
                </div>
              </div>
              <!-- Hover toolbar -->
              <div class="msg-hover-toolbar">
                <button title="Reply"><i class="fas fa-reply"></i></button>
                <button title="React"><i class="fas fa-smile"></i></button>
                <button title="Pin"><i class="fas fa-thumbtack"></i></button>
                <button title="More"><i class="fas fa-ellipsis-h"></i></button>
              </div>
            </div>

            <!-- Locked attempt system message -->
            <div class="message system-message">
              <div class="msg-system-icon" style="background: #f97316;"><i class="fas fa-lock"></i></div>
              <div class="msg-content">
                <div class="msg-system-text">
                  <span class="system-label" style="background: #f97316;">LOCKED</span>
                  <strong>User_Carol</strong>'s attempt for <strong>"Voice Recording #47 — Podcast Intro"</strong> has been locked by <strong>Mod_Sarah</strong>. Carol has <strong>48 hours</strong> to submit a passing revision. No other submissions will be accepted during this window.
                </div>
                <div class="msg-time">Today at 10:45 AM</div>
              </div>
            </div>

            <!-- Task card embedded in chat -->
            <div class="message">
              <div class="msg-system-icon task-icon"><i class="fas fa-clipboard-list"></i></div>
              <div class="msg-content">
                <div class="task-card">
                  <div class="task-card-header">
                    <span class="task-card-type">VOICEOVER TASK</span>
                    <span class="task-card-bounty">$25</span>
                  </div>
                  <div class="task-card-title">Voice Recording #42 — English Narration</div>
                  <div class="task-card-desc">Record a 2-minute narration for an educational video. Natural conversational tone required. See attached script.</div>
                  <div class="task-card-footer">
                    <div class="task-card-meta">
                      <span><i class="fas fa-clock mr-1"></i>Due: Dec 15</span>
                      <span><i class="fas fa-users mr-1"></i>4 attempts submitted</span>
                    </div>
                    <button class="task-card-submit">Submit Attempt</button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Locked task card embedded in chat -->
            <div class="message">
              <div class="msg-system-icon" style="background: #f97316; color: white;"><i class="fas fa-lock"></i></div>
              <div class="msg-content">
                <div class="task-card" style="border-left-color: #f97316;">
                  <div class="task-card-header">
                    <span class="task-card-type" style="color: #f97316;">VOICEOVER TASK · LOCKED</span>
                    <span class="task-card-bounty" style="background: #f97316;">$30</span>
                  </div>
                  <div class="task-card-title">Voice Recording #47 — Podcast Intro</div>
                  <div class="task-card-desc">Record a 30-second podcast intro with upbeat energy. Carol's attempt is being revised — submissions paused for other creators.</div>
                  <div class="locked-card-banner">
                    <i class="fas fa-lock mr-2"></i>
                    <span>Locked by <strong>User_Carol</strong> · 47h 12m remaining · Attempts not deducted</span>
                  </div>
                  <div class="task-card-footer">
                    <div class="task-card-meta">
                      <span><i class="fas fa-clock mr-1"></i>Due: Dec 16</span>
                      <span><i class="fas fa-users mr-1"></i>3 attempts submitted</span>
                    </div>
                    <button class="task-card-submit" style="background: #6b7280; cursor: not-allowed;" disabled>Locked</button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Message Input -->
          <div class="chat-input">
            <div class="input-wrapper">
              <button class="input-btn"><i class="fas fa-plus-circle"></i></button>
              <input type="text" placeholder="Message #voiceover-basic" disabled />
              <div class="input-actions">
                <button class="input-btn"><i class="fas fa-image"></i></button>
                <button class="input-btn"><i class="fas fa-smile"></i></button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Legend -->
    <div class="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
      <h4 class="font-semibold text-gray-800 mb-2 text-sm">Mockup Legend</h4>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs text-gray-600">
        <div><strong class="text-[#5865f2]">Left Sidebar:</strong> Channel navigation with categories (Special, Task, Discussion)</div>
        <div><strong class="text-[#faa61a]">Top Bar:</strong> Wallet balance + user profile + notifications</div>
        <div><strong class="text-[#57f287]">Sticky Task Bar:</strong> Shows task count, toggle available/all, click to expand</div>
        <div><strong class="text-[#ed4245]">Chat Area:</strong> System events, mod messages, automated messages, private messages, user chat, embedded task cards, locked attempt notifications</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

const taskBarExpanded = ref(false);
const profileDropdownOpen = ref(false);
const showOnlyAvailable = ref(true);

const tasks = ref([
  { id: 1, name: 'Voice Recording #42 — English Narration', type: 'Voiceover', deadline: 'Due Dec 15', bounty: 25, status: 'available' },
  { id: 2, name: 'Voice Recording #43 — Product Demo', type: 'Voiceover', deadline: 'Due Dec 16', bounty: 30, status: 'available' },
  { id: 3, name: 'Voice Recording #40 — Tutorial Narration', type: 'Voiceover', deadline: 'Due Dec 14', bounty: 20, status: 'in_progress' },
  { id: 9, name: 'Voice Recording #47 — Podcast Intro', type: 'Voiceover', deadline: 'Due Dec 16', bounty: 30, status: 'locked', lockedBy: 'User_Carol', lockExpires: '47h 12m' },
  { id: 4, name: 'Voice Recording #39 — App Walkthrough', type: 'Voiceover', deadline: 'Due Dec 13', bounty: 35, status: 'in_progress' },
  { id: 5, name: 'Voice Recording #44 — Story Reading', type: 'Voiceover', deadline: 'Due Dec 17', bounty: 15, status: 'available' },
  { id: 6, name: 'Voice Recording #45 — Ad Voiceover', type: 'Voiceover', deadline: 'Due Dec 18', bounty: 40, status: 'available' },
  { id: 7, name: 'Voice Recording #41 — Intro Script', type: 'Voiceover', deadline: 'Due Dec 14', bounty: 22, status: 'in_progress' },
  { id: 8, name: 'Voice Recording #46 — Course Module 1', type: 'Voiceover', deadline: 'Due Dec 20', bounty: 28, status: 'available' },
]);

const filteredTasks = computed(() => {
  if (showOnlyAvailable.value) {
    return tasks.value.filter(t => t.status === 'available');
  }
  return tasks.value;
});
</script>

<style scoped>
.discord-mockup-wrapper {
  padding: 0;
}

.discord-container {
  display: flex;
  height: 680px;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 8px 32px rgba(0,0,0,0.3);
  font-family: 'gg sans', 'Noto Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif;
}

/* ===== Left Sidebar ===== */
.discord-sidebar {
  width: 240px;
  min-width: 240px;
  background: #2b2d31;
  display: flex;
  flex-direction: column;
  color: #949ba4;
  font-size: 14px;
}

.sidebar-header {
  padding: 12px 16px;
  background: #2b2d31;
  border-bottom: 1px solid #1e1f22;
  color: #f2f3f5;
  font-weight: 600;
  font-size: 15px;
  display: flex;
  align-items: center;
  cursor: pointer;
}
.sidebar-header:hover {
  background: #35373c;
}

.channel-category {
  padding: 16px 8px 4px;
}

.category-header {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.02em;
  color: #949ba4;
  padding: 0 8px 4px;
  display: flex;
  align-items: center;
  cursor: pointer;
}
.category-header:hover {
  color: #dbdee1;
}

.channel-item {
  display: flex;
  align-items: center;
  padding: 6px 12px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  color: #949ba4;
  margin: 1px 0;
}
.channel-item:hover {
  background: #35373c;
  color: #dbdee1;
}
.channel-item.active {
  background: #404249;
  color: #f2f3f5;
}
.channel-item.locked {
  cursor: not-allowed;
}

.channel-icon {
  font-size: 14px;
  margin-right: 8px;
  width: 16px;
  text-align: center;
  opacity: 0.7;
}

.task-badge {
  margin-left: auto;
  background: #ed4245;
  color: white;
  font-size: 10px;
  font-weight: 700;
  padding: 1px 6px;
  border-radius: 8px;
  min-width: 16px;
  text-align: center;
}

/* User panel at bottom */
.user-panel {
  margin-top: auto;
  display: flex;
  align-items: center;
  padding: 8px 12px;
  background: #232428;
  border-top: 1px solid #1e1f22;
}

.user-avatar {
  position: relative;
  margin-right: 8px;
}

.avatar-circle {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #5865f2;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 12px;
  font-weight: 700;
}

.user-info {
  flex: 1;
  min-width: 0;
}
.username {
  color: #f2f3f5;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.2;
}

.user-actions {
  display: flex;
  gap: 8px;
  color: #b5bac1;
  font-size: 14px;
}
.user-actions i {
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
}
.user-actions i:hover {
  color: #f2f3f5;
  background: #35373c;
}

/* ===== Main Content ===== */
.discord-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  background: #313338;
  min-width: 0;
}

/* Top Bar */
.top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  height: 48px;
  min-height: 48px;
  border-bottom: 1px solid #1e1f22;
  background: #313338;
}

.top-bar-left {
  display: flex;
  align-items: center;
  min-width: 0;
}

.channel-title {
  color: #f2f3f5;
  font-weight: 600;
  font-size: 15px;
  white-space: nowrap;
}

.channel-divider {
  width: 1px;
  height: 24px;
  background: #3f4147;
  margin: 0 12px;
}

.channel-topic {
  color: #949ba4;
  font-size: 12px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.top-bar-right {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

.wallet-badge {
  background: #2d7d46;
  color: #e3f8e8;
  padding: 4px 12px;
  border-radius: 4px;
  font-size: 13px;
  font-weight: 600;
  display: flex;
  align-items: center;
}

.top-icon {
  color: #b5bac1;
  font-size: 18px;
  cursor: pointer;
  padding: 4px;
  position: relative;
}
.top-icon:hover {
  color: #f2f3f5;
}

.notif-dot {
  position: absolute;
  top: 2px;
  right: 0;
  width: 8px;
  height: 8px;
  background: #ed4245;
  border-radius: 50%;
  border: 2px solid #313338;
}

.user-profile-pill {
  display: flex;
  align-items: center;
  gap: 6px;
  background: #2b2d31;
  padding: 4px 10px 4px 4px;
  border-radius: 16px;
  cursor: pointer;
  color: #f2f3f5;
  font-size: 13px;
  font-weight: 500;
}
.user-profile-pill:hover {
  background: #35373c;
}

.profile-avatar {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #5865f2;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 10px;
  font-weight: 700;
}

/* ===== Task Bar (Sticky) ===== */
.task-bar {
  background: #2b2d31;
  border-bottom: 1px solid #1e1f22;
  cursor: pointer;
  flex-shrink: 0;
}
.task-bar:hover .task-bar-header {
  background: #35373c;
}

.task-bar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 16px;
  transition: background 0.15s;
}

.task-bar-left {
  display: flex;
  align-items: center;
  color: #57f287;
  font-size: 13px;
  font-weight: 600;
}

.task-bar-count {
  color: #57f287;
}

.task-bar-hint {
  color: #949ba4;
  font-size: 11px;
  font-weight: 400;
  margin-left: 8px;
}

.task-bar-right {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 12px;
  color: #949ba4;
}

.task-stat {
  padding: 2px 8px;
  border-radius: 4px;
  font-weight: 500;
}
.task-stat.locked {
  background: rgba(249, 115, 22, 0.15);
  color: #f97316;
}
.task-stat.in-progress {
  background: rgba(250, 166, 26, 0.15);
  color: #faa61a;
}
.task-stat.pending {
  background: rgba(87, 242, 135, 0.15);
  color: #57f287;
}

/* Task List (Expanded) */
.task-list {
  max-height: 240px;
  overflow-y: auto;
  padding: 4px 12px 12px;
  cursor: default;
}

.task-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  border-radius: 6px;
  margin-bottom: 2px;
  background: #313338;
}
.task-item:hover {
  background: #383a40;
}

.task-item-left {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.task-item-left i {
  font-size: 14px;
  flex-shrink: 0;
}
.task-item.available .task-item-left i { color: #57f287; }
.task-item.in_progress .task-item-left i { color: #faa61a; }
.task-item.locked .task-item-left i { color: #f97316; }
.task-item.done .task-item-left i { color: #949ba4; }

.task-name {
  color: #f2f3f5;
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.task-meta {
  color: #949ba4;
  font-size: 11px;
}

.task-item-right {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.task-bounty {
  color: #57f287;
  font-weight: 700;
  font-size: 13px;
}

.submit-btn {
  background: #57f287;
  color: #1e1f22;
  border: none;
  padding: 4px 14px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}
.submit-btn:hover {
  background: #45d66e;
}

.status-label {
  font-size: 11px;
  padding: 3px 10px;
  border-radius: 4px;
  font-weight: 600;
}
.status-label.locked-label {
  background: rgba(249, 115, 22, 0.15);
  color: #f97316;
  white-space: nowrap;
}
.status-label.in-progress {
  background: rgba(250, 166, 26, 0.15);
  color: #faa61a;
}
.status-label.done {
  background: rgba(149, 155, 164, 0.15);
  color: #949ba4;
}

/* ===== Chat Area ===== */
.chat-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 0;
}

.chat-messages {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

/* Messages */
.message {
  display: flex;
  padding: 4px 0;
  gap: 12px;
}
.message:hover {
  background: rgba(255,255,255,0.02);
  border-radius: 4px;
}

.msg-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 13px;
  font-weight: 700;
  flex-shrink: 0;
}
.msg-avatar.mod { background: rgba(124,58,237,0.15); color: #a78bfa; }
.msg-avatar.user1 { background: rgba(52,152,219,0.15); color: #5dade2; }
.msg-avatar.user2 { background: rgba(231,76,60,0.15); color: #e74c3c; }
.msg-avatar.user3 { background: rgba(243,156,18,0.15); color: #f39c12; }

.msg-content {
  flex: 1;
  min-width: 0;
}

.msg-header {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 2px;
}

.msg-username {
  color: #f2f3f5;
  font-weight: 600;
  font-size: 14px;
}
.msg-username.mod { color: #a78bfa; }

.role-badge {
  font-size: 9px;
  font-weight: 700;
  padding: 1px 5px;
  border-radius: 3px;
  text-transform: uppercase;
}
.role-badge.mod { background: rgba(124,58,237,0.2); color: #a78bfa; }
.role-badge.creator { background: rgba(52,152,219,0.15); color: #5dade2; }
.role-badge.super-creator { background: rgba(243,156,18,0.15); color: #f39c12; }

.msg-timestamp {
  color: #949ba4;
  font-size: 11px;
}

.msg-text {
  color: #dbdee1;
  font-size: 14px;
  line-height: 1.5;
}

.msg-reply-ref {
  color: #949ba4;
  font-size: 12px;
  margin-bottom: 2px;
  display: flex;
  align-items: center;
}

.msg-reactions {
  display: flex;
  gap: 6px;
  margin-top: 6px;
}

.reaction {
  background: #2b2d31;
  border: 1px solid #3f4147;
  padding: 2px 8px;
  border-radius: 8px;
  font-size: 12px;
  color: #dbdee1;
  cursor: pointer;
}
.reaction:hover {
  border-color: #5865f2;
}
.reaction.active {
  border-color: #5865f2;
  background: rgba(88, 101, 242, 0.15);
}

/* System messages */
.system-message {
  padding: 6px 0;
}

.msg-system-icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #5865f2;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 14px;
  flex-shrink: 0;
}
.msg-system-icon.broadcast {
  background: #faa61a;
}
.msg-system-icon.task-icon {
  background: #57f287;
  color: #1e1f22;
}

.msg-system-text {
  color: #949ba4;
  font-size: 13px;
  line-height: 1.5;
}
.msg-system-text strong {
  color: #f2f3f5;
}
.msg-system-text.broadcast {
  color: #faa61a;
}
.msg-system-text.broadcast strong {
  color: #f2f3f5;
}

.system-label {
  background: #5865f2;
  color: white;
  font-size: 9px;
  font-weight: 700;
  padding: 1px 5px;
  border-radius: 3px;
  margin-right: 6px;
}

.broadcast-label {
  background: #faa61a;
  color: #1e1f22;
  font-size: 9px;
  font-weight: 700;
  padding: 1px 5px;
  border-radius: 3px;
  margin-right: 6px;
}

.msg-time {
  color: #72767d;
  font-size: 11px;
  margin-top: 2px;
}

/* Task Card embedded in chat */
.task-card {
  background: #2b2d31;
  border: 1px solid #3f4147;
  border-left: 4px solid #57f287;
  border-radius: 8px;
  padding: 12px 16px;
  margin-top: 4px;
  max-width: 480px;
}

.task-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}

.task-card-type {
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  color: #57f287;
  letter-spacing: 0.05em;
}

.task-card-bounty {
  background: #57f287;
  color: #1e1f22;
  font-weight: 700;
  font-size: 14px;
  padding: 2px 10px;
  border-radius: 4px;
}

.task-card-title {
  color: #f2f3f5;
  font-weight: 600;
  font-size: 15px;
  margin-bottom: 6px;
}

.task-card-desc {
  color: #949ba4;
  font-size: 13px;
  line-height: 1.4;
  margin-bottom: 10px;
}

.task-card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.task-card-meta {
  display: flex;
  gap: 16px;
  color: #72767d;
  font-size: 12px;
}

.task-card-submit {
  background: #57f287;
  color: #1e1f22;
  border: none;
  padding: 6px 20px;
  border-radius: 4px;
  font-weight: 700;
  font-size: 13px;
  cursor: pointer;
}
.task-card-submit:hover {
  background: #45d66e;
}

.locked-card-banner {
  display: flex;
  align-items: center;
  background: rgba(249, 115, 22, 0.12);
  border: 1px solid rgba(249, 115, 22, 0.25);
  border-radius: 6px;
  padding: 8px 12px;
  margin-bottom: 10px;
  font-size: 12px;
  color: #f97316;
}
.locked-card-banner strong {
  color: #fb923c;
}

/* Chat Input */
.chat-input {
  padding: 0 16px 16px;
  flex-shrink: 0;
}

.input-wrapper {
  display: flex;
  align-items: center;
  background: #383a40;
  border-radius: 8px;
  padding: 4px 12px;
}

.input-wrapper input {
  flex: 1;
  background: none;
  border: none;
  outline: none;
  color: #dbdee1;
  font-size: 14px;
  padding: 8px;
}
.input-wrapper input::placeholder {
  color: #72767d;
}

.input-btn {
  background: none;
  border: none;
  color: #b5bac1;
  font-size: 18px;
  cursor: pointer;
  padding: 4px;
}
.input-btn:hover {
  color: #f2f3f5;
}

.input-actions {
  display: flex;
  gap: 4px;
}

/* ===== Profile Dropdown ===== */
.user-profile-pill {
  position: relative;
}
.profile-dropdown {
  position: absolute;
  top: 100%;
  right: 0;
  margin-top: 8px;
  background: #1e1f22;
  border: 1px solid #3f4147;
  border-radius: 8px;
  padding: 6px;
  min-width: 200px;
  z-index: 100;
  box-shadow: 0 8px 24px rgba(0,0,0,0.4);
}
.dropdown-item {
  display: flex;
  align-items: center;
  padding: 8px 12px;
  border-radius: 4px;
  color: #dbdee1;
  font-size: 13px;
  font-weight: 400;
  cursor: pointer;
  text-decoration: none;
}
.dropdown-item:hover {
  background: #5865f2;
  color: #f2f3f5;
}
.dropdown-item.logout {
  color: #ed4245;
}
.dropdown-item.logout:hover {
  background: #ed4245;
  color: white;
}
.dropdown-divider {
  height: 1px;
  background: #3f4147;
  margin: 4px 0;
}

/* ===== Wallet/Notification link reset ===== */
a.wallet-badge,
a.top-icon {
  text-decoration: none;
  color: inherit;
}
a.wallet-badge {
  color: #e3f8e8;
}
a.wallet-badge:hover {
  background: #34915a;
}
a.top-icon {
  color: #b5bac1;
}
a.top-icon:hover {
  color: #f2f3f5;
}

/* ===== Message Hover Toolbar ===== */
.message {
  position: relative;
}
.msg-hover-toolbar {
  position: absolute;
  top: -8px;
  right: 8px;
  display: none;
  background: #2b2d31;
  border: 1px solid #3f4147;
  border-radius: 6px;
  padding: 2px;
  gap: 2px;
  z-index: 10;
  box-shadow: 0 2px 8px rgba(0,0,0,0.3);
}
.message:hover .msg-hover-toolbar {
  display: flex;
}
.msg-hover-toolbar button {
  background: none;
  border: none;
  color: #b5bac1;
  font-size: 14px;
  padding: 4px 8px;
  border-radius: 4px;
  cursor: pointer;
}
.msg-hover-toolbar button:hover {
  background: #383a40;
  color: #f2f3f5;
}

/* ===== Private Messages ===== */
.private-message {
  background: rgba(88, 101, 242, 0.06);
  border-left: 3px solid #5865f2;
  border-radius: 4px;
  padding: 6px 8px;
  margin: 2px 0;
}
.private-badge {
  font-size: 10px;
  font-weight: 600;
  color: #5865f2;
  background: rgba(88, 101, 242, 0.15);
  padding: 1px 6px;
  border-radius: 3px;
}
.msg-avatar.user-self {
  background: rgba(88,101,242,0.15);
  color: #818cf8;
}
.msg-username.self {
  color: #818cf8;
}

/* ===== Automated Message Badge ===== */
.automated-badge {
  font-size: 9px;
  font-weight: 600;
  color: #949ba4;
  background: rgba(148, 155, 164, 0.15);
  padding: 1px 6px;
  border-radius: 3px;
  text-transform: uppercase;
  letter-spacing: 0.03em;
}

/* ===== Visibility Note ===== */
.msg-visibility-note {
  display: flex;
  align-items: center;
  font-size: 11px;
  color: #72767d;
  margin-top: 4px;
  padding: 4px 8px;
  background: rgba(114, 118, 125, 0.1);
  border-radius: 4px;
  gap: 4px;
}
.msg-visibility-sep {
  margin: 0 4px;
  color: #3f4147;
}
.review-link {
  color: #5865f2;
  text-decoration: none;
  font-weight: 600;
  cursor: pointer;
}
.review-link:hover {
  text-decoration: underline;
  color: #7983f5;
}

/* ===== Task List Toggle ===== */
.task-list-toggle {
  display: flex;
  gap: 4px;
  margin-bottom: 8px;
  padding: 4px;
  background: #1e1f22;
  border-radius: 6px;
}
.task-list-toggle button {
  flex: 1;
  padding: 4px 12px;
  border: none;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  background: transparent;
  color: #949ba4;
  transition: all 0.15s;
}
.task-list-toggle button.active {
  background: #5865f2;
  color: white;
}
.task-list-toggle button:not(.active):hover {
  background: #35373c;
  color: #dbdee1;
}
</style>
