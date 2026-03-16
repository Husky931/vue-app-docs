<template>
  <SectionCard>
    <template #title>Message Types & Chat Stream</template>
    <template #subtitle>
      All message type combinations shown in a realistic chat stream. Toggle between User and Mod perspectives.
    </template>

    <!-- View Toggle -->
    <div class="mv-toggle-bar">
      <button
        class="mv-toggle-btn"
        :class="{ active: viewMode === 'user' }"
        @click="viewMode = 'user'"
      >
        <i class="fas fa-user mr-2"></i>Normal User View
      </button>
      <button
        class="mv-toggle-btn"
        :class="{ active: viewMode === 'mod' }"
        @click="viewMode = 'mod'"
      >
        <i class="fas fa-user-shield mr-2"></i>Moderator View
      </button>
    </div>

    <!-- ====== MESSAGE TYPE TAXONOMY ====== -->
    <div class="mv-taxonomy">
      <h3 class="mv-section-heading">
        <i class="fas fa-sitemap mr-2"></i>Message Type Taxonomy
        <span class="mv-badge">{{ viewMode === 'user' ? '12 types' : '14 types' }}</span>
      </h3>
      <div class="mv-taxonomy-grid">
        <!-- Axis: Sender -->
        <div class="mv-tax-group">
          <div class="mv-tax-label">By Sender</div>
          <div class="mv-tax-chips">
            <span class="mv-chip self">You (Self)</span>
            <span class="mv-chip other">Other Creator</span>
            <span class="mv-chip mod">Moderator</span>
            <span class="mv-chip system">System / Auto</span>
          </div>
        </div>
        <!-- Axis: Type -->
        <div class="mv-tax-group">
          <div class="mv-tax-label">By Type</div>
          <div class="mv-tax-chips">
            <span class="mv-chip chat">Chat (manual)</span>
            <span class="mv-chip auto">Auto: Task Submitted</span>
            <span class="mv-chip approve">Auto: Task Approved</span>
            <span class="mv-chip reject">Auto: Task Rejected</span>
            <span class="mv-chip mention">@Mention</span>
          </div>
        </div>
        <!-- Axis: Visibility -->
        <div class="mv-tax-group">
          <div class="mv-tax-label">By Visibility</div>
          <div class="mv-tax-chips">
            <span class="mv-chip public">Public (channel)</span>
            <span class="mv-chip private">Private (you ↔ mod)</span>
            <span class="mv-chip modonly">Mod-only content</span>
          </div>
        </div>
      </div>
    </div>

    <!-- ====== CHAT STREAM ====== -->
    <div class="mv-stream-wrapper">
      <div class="mv-channel-header">
        <i class="fas fa-hashtag mr-2"></i>voiceover-basic
        <span class="mv-channel-topic">Voice recording tasks — Submit, review, and discuss</span>
      </div>

      <div class="mv-stream">
        <!-- DATE DIVIDER -->
        <div class="mv-date-divider"><span>Today — Mar 2, 2026</span></div>

        <!-- ============================================ -->
        <!-- 1. SYSTEM ANNOUNCEMENT -->
        <!-- ============================================ -->
        <div class="mv-msg system-announcement">
          <div class="mv-msg-icon system"><i class="fas fa-bullhorn"></i></div>
          <div class="mv-msg-body">
            <div class="mv-msg-header">
              <span class="mv-sender system">System</span>
              <span class="mv-type-tag announcement">ANNOUNCEMENT</span>
              <span class="mv-time">9:00 AM</span>
            </div>
            <div class="mv-msg-text">
              New batch of voiceover tasks available! 8 tasks added to <strong>#voiceover-basic</strong>. Check the task list for details.
            </div>
          </div>
          <div class="mv-msg-label-strip">
            <span class="mv-label-tag">1</span> System → Announcement → Public
          </div>
        </div>

        <!-- ============================================ -->
        <!-- 2. MOD → PUBLIC CHAT -->
        <!-- ============================================ -->
        <div class="mv-msg mod-public">
          <div class="mv-msg-icon mod"><i class="fas fa-user-shield"></i></div>
          <div class="mv-msg-body">
            <div class="mv-msg-header">
              <span class="mv-sender mod">Mod_Sarah</span>
              <span class="mv-role-badge mod">MOD</span>
              <span class="mv-type-tag mod-chat">PUBLIC</span>
              <span class="mv-time">9:05 AM</span>
            </div>
            <div class="mv-msg-text">
              Hey everyone! Quick reminder — please make sure your recordings have no background noise. We've had to reject a few submissions this week for fan hum. A closet with blankets works great as a recording booth.
            </div>
          </div>
          <div class="mv-msg-label-strip">
            <span class="mv-label-tag">2</span> Mod → Public Chat → Channel
          </div>
        </div>

        <!-- ============================================ -->
        <!-- 3. OTHER CREATOR → PUBLIC CHAT -->
        <!-- ============================================ -->
        <div class="mv-msg other-chat">
          <div class="mv-msg-icon other"><i class="fas fa-user"></i></div>
          <div class="mv-msg-body">
            <div class="mv-msg-header">
              <span class="mv-sender other">Creator_Jake</span>
              <span class="mv-time">9:12 AM</span>
            </div>
            <div class="mv-msg-text">
              Thanks for the tip! Is there a recommended mic sensitivity setting for the voice tasks?
            </div>
          </div>
          <div class="mv-msg-label-strip">
            <span class="mv-label-tag">3</span> Other Creator → Public Chat → Channel
          </div>
        </div>

        <!-- ============================================ -->
        <!-- 4. SELF → PUBLIC CHAT -->
        <!-- ============================================ -->
        <div class="mv-msg self-public">
          <div class="mv-msg-icon self"><i class="fas fa-user"></i></div>
          <div class="mv-msg-body">
            <div class="mv-msg-header">
              <span class="mv-sender self">You</span>
              <span class="mv-type-tag self-tag">YOU</span>
              <span class="mv-time">9:15 AM</span>
            </div>
            <div class="mv-msg-text">
              I found that setting input gain to around 70% with a pop filter works perfectly. Also, recording in WAV instead of MP3 gives much cleaner results.
            </div>
          </div>
          <div class="mv-msg-label-strip">
            <span class="mv-label-tag">4</span> Self → Public Chat → Channel
          </div>
        </div>

        <!-- ============================================ -->
        <!-- 5. SELF → AUTO: TASK SUBMITTED (user sees summary, mod sees content) -->
        <!-- ============================================ -->
        <div class="mv-msg self-auto-submit">
          <div class="mv-msg-icon auto-self"><i class="fas fa-upload"></i></div>
          <div class="mv-msg-body">
            <div class="mv-msg-header">
              <span class="mv-sender self">You</span>
              <span class="mv-type-tag auto-submit">AUTO · SUBMITTED</span>
              <span class="mv-time">9:30 AM</span>
            </div>
            <div class="mv-msg-text">
              Submitted attempt #1 to <strong>Voice Recording #42 — English Narration</strong>
            </div>
            <!-- User view: just sees the summary -->
            <div v-if="viewMode === 'user'" class="mv-task-embed compact">
              <div class="mv-embed-row">
                <i class="fas fa-file-audio"></i>
                <span>narration_take1.wav</span>
                <span class="mv-embed-meta">2.4 MB · 02:05</span>
              </div>
              <div class="mv-embed-note">
                <i class="fas fa-eye-slash mr-1"></i>Content visible only to you and moderators
              </div>
            </div>
            <!-- Mod view: sees inline playable content -->
            <div v-if="viewMode === 'mod'" class="mv-task-embed expanded">
              <div class="mv-embed-file-row">
                <div class="mv-embed-player">
                  <button class="mv-play-btn"><i class="fas fa-play"></i></button>
                  <div class="mv-waveform">
                    <div class="mv-wave-bar" v-for="n in 24" :key="n" :style="{ height: randomBarHeight() }"></div>
                  </div>
                  <span class="mv-duration">02:05</span>
                </div>
                <div class="mv-embed-file-info">
                  <span class="mv-filename">narration_take1.wav</span>
                  <span class="mv-filesize">2.4 MB · WAV 44.1kHz</span>
                </div>
              </div>
              <button class="mv-view-all-btn" @click="openAttemptsPanel('Voice Recording #42', 'voiceover')">
                <i class="fas fa-layer-group mr-1"></i>View All Attempts for This Task (3 total)
              </button>
            </div>
          </div>
          <div class="mv-msg-label-strip">
            <span class="mv-label-tag">5</span> Self → Auto: Task Submitted → {{ viewMode === 'user' ? 'Summary (content hidden from others)' : 'Mod sees inline content + "View All Attempts"' }}
          </div>
        </div>

        <!-- ============================================ -->
        <!-- 6. OTHER → AUTO: TASK SUBMITTED (user sees only summary, no content) -->
        <!-- ============================================ -->
        <div class="mv-msg other-auto-submit">
          <div class="mv-msg-icon auto-other"><i class="fas fa-upload"></i></div>
          <div class="mv-msg-body">
            <div class="mv-msg-header">
              <span class="mv-sender other">Creator_Jake</span>
              <span class="mv-type-tag auto-submit">AUTO · SUBMITTED</span>
              <span class="mv-time">9:45 AM</span>
            </div>
            <div class="mv-msg-text" v-if="viewMode === 'user'">
              Submitted an attempt to <strong>Voice Recording #42 — English Narration</strong>
            </div>
            <div class="mv-msg-text" v-if="viewMode === 'mod'">
              Submitted attempt #2 to <strong>Voice Recording #42 — English Narration</strong>
            </div>
            <!-- User view: no content visible -->
            <div v-if="viewMode === 'user'" class="mv-embed-hidden">
              <i class="fas fa-lock mr-1"></i>Submission content is private
            </div>
            <!-- Mod view: sees inline content -->
            <div v-if="viewMode === 'mod'" class="mv-task-embed expanded">
              <div class="mv-embed-file-row">
                <div class="mv-embed-player">
                  <button class="mv-play-btn"><i class="fas fa-play"></i></button>
                  <div class="mv-waveform">
                    <div class="mv-wave-bar" v-for="n in 24" :key="n" :style="{ height: randomBarHeight() }"></div>
                  </div>
                  <span class="mv-duration">01:58</span>
                </div>
                <div class="mv-embed-file-info">
                  <span class="mv-filename">jake_voiceover_v2.wav</span>
                  <span class="mv-filesize">2.1 MB · WAV 44.1kHz</span>
                </div>
              </div>
              <button class="mv-view-all-btn" @click="openAttemptsPanel('Voice Recording #42', 'voiceover')">
                <i class="fas fa-layer-group mr-1"></i>View All Attempts for This Task (3 total)
              </button>
            </div>
          </div>
          <div class="mv-msg-label-strip">
            <span class="mv-label-tag">6</span> Other → Auto: Task Submitted → {{ viewMode === 'user' ? 'Content hidden from other users' : 'Mod sees inline content + "View All Attempts"' }}
          </div>
        </div>

        <!-- ============================================ -->
        <!-- 7. MOD → @MENTION YOU -->
        <!-- ============================================ -->
        <div class="mv-msg mod-mention">
          <div class="mv-msg-icon mod"><i class="fas fa-user-shield"></i></div>
          <div class="mv-msg-body">
            <div class="mv-msg-header">
              <span class="mv-sender mod">Mod_Sarah</span>
              <span class="mv-role-badge mod">MOD</span>
              <span class="mv-type-tag mention-tag">@MENTION</span>
              <span class="mv-time">10:02 AM</span>
            </div>
            <div class="mv-msg-text">
              <span class="mv-at-mention">@You</span> Great first submission! Just a small note on audio levels — check the rejection feedback for details. You're very close!
            </div>
          </div>
          <div class="mv-msg-label-strip">
            <span class="mv-label-tag">7</span> Mod → @Mention You → Public (highlighted for you)
          </div>
        </div>

        <!-- ============================================ -->
        <!-- 8. SYSTEM → AUTO: YOUR TASK REJECTED (red) -->
        <!-- ============================================ -->
        <div class="mv-msg system-reject">
          <div class="mv-msg-icon reject"><i class="fas fa-times-circle"></i></div>
          <div class="mv-msg-body">
            <div class="mv-msg-header">
              <span class="mv-sender system">System</span>
              <span class="mv-type-tag reject-tag">REJECTED</span>
              <span class="mv-time">10:15 AM</span>
            </div>
            <div class="mv-msg-text">
              Your attempt #1 on <strong>Voice Recording #42</strong> was <strong class="mv-reject-text">rejected</strong>.
            </div>
            <div class="mv-review-result reject">
              <div class="mv-result-reason">
                <div class="mv-reason-label"><i class="fas fa-times-circle mr-1"></i>Rejection Reason</div>
                <div class="mv-reason-text">Audio clipping detected at 0:42 and 1:15. Peak levels exceeded -1dB in multiple sections.</div>
              </div>
              <div class="mv-mod-note">
                <i class="fas fa-user-shield mr-1"></i>
                <strong>Mod note:</strong> Good pacing and tone overall. Just fix the input levels and re-record — you're close!
              </div>
              <div class="mv-attempts-remaining warn">
                <i class="fas fa-redo mr-1"></i>2 attempts remaining
              </div>
            </div>
          </div>
          <div class="mv-msg-label-strip">
            <span class="mv-label-tag">8</span> System → Auto: Your Task Rejected → Private (only you + mod see reason)
          </div>
        </div>

        <!-- ============================================ -->
        <!-- 9. SELF → PRIVATE TO MOD -->
        <!-- ============================================ -->
        <div class="mv-msg self-private">
          <div class="mv-msg-icon self"><i class="fas fa-user"></i></div>
          <div class="mv-msg-body">
            <div class="mv-msg-header">
              <span class="mv-sender self">You</span>
              <span class="mv-type-tag private-tag"><i class="fas fa-lock mr-1"></i>PRIVATE TO MODS</span>
              <span class="mv-time">10:20 AM</span>
            </div>
            <div class="mv-msg-text">
              Hi, I fixed the audio levels. Could you let me know if the new submission sounds better before I use my last attempt?
            </div>
          </div>
          <div class="mv-msg-label-strip">
            <span class="mv-label-tag">9</span> Self → Private Chat → Only you + mods see this
          </div>
        </div>

        <!-- ============================================ -->
        <!-- 10. MOD → PRIVATE TO YOU -->
        <!-- ============================================ -->
        <div class="mv-msg mod-private">
          <div class="mv-msg-icon mod"><i class="fas fa-user-shield"></i></div>
          <div class="mv-msg-body">
            <div class="mv-msg-header">
              <span class="mv-sender mod">Mod_Sarah</span>
              <span class="mv-role-badge mod">MOD</span>
              <span class="mv-type-tag private-tag"><i class="fas fa-lock mr-1"></i>PRIVATE</span>
              <span class="mv-time">10:25 AM</span>
            </div>
            <div class="mv-msg-text">
              Sure! I listened to your draft — the levels are much better now. Go ahead and submit, I think it'll pass.
            </div>
          </div>
          <div class="mv-msg-label-strip">
            <span class="mv-label-tag">10</span> Mod → Private to You → Only you + this mod see this
          </div>
        </div>

        <!-- ============================================ -->
        <!-- 11. SELF → AUTO: TASK SUBMITTED (2nd attempt) -->
        <!-- ============================================ -->
        <div class="mv-msg self-auto-submit">
          <div class="mv-msg-icon auto-self"><i class="fas fa-upload"></i></div>
          <div class="mv-msg-body">
            <div class="mv-msg-header">
              <span class="mv-sender self">You</span>
              <span class="mv-type-tag auto-submit">AUTO · SUBMITTED</span>
              <span class="mv-time">10:40 AM</span>
            </div>
            <div class="mv-msg-text">
              Submitted attempt #2 to <strong>Voice Recording #42 — English Narration</strong>
            </div>
            <div v-if="viewMode === 'user'" class="mv-task-embed compact">
              <div class="mv-embed-row">
                <i class="fas fa-file-audio"></i>
                <span>narration_take2.wav</span>
                <span class="mv-embed-meta">2.3 MB · 02:02</span>
              </div>
              <div class="mv-embed-note">
                <i class="fas fa-eye-slash mr-1"></i>Content visible only to you and moderators
              </div>
            </div>
            <div v-if="viewMode === 'mod'" class="mv-task-embed expanded">
              <div class="mv-embed-file-row">
                <div class="mv-embed-player">
                  <button class="mv-play-btn"><i class="fas fa-play"></i></button>
                  <div class="mv-waveform">
                    <div class="mv-wave-bar" v-for="n in 24" :key="n" :style="{ height: randomBarHeight() }"></div>
                  </div>
                  <span class="mv-duration">02:02</span>
                </div>
                <div class="mv-embed-file-info">
                  <span class="mv-filename">narration_take2.wav</span>
                  <span class="mv-filesize">2.3 MB · WAV 44.1kHz</span>
                </div>
              </div>
              <button class="mv-view-all-btn" @click="openAttemptsPanel('Voice Recording #42', 'voiceover')">
                <i class="fas fa-layer-group mr-1"></i>View All Attempts for This Task (3 total)
              </button>
            </div>
          </div>
          <div class="mv-msg-label-strip">
            <span class="mv-label-tag">11</span> Self → Auto: Task Submitted (attempt #2)
          </div>
        </div>

        <!-- ============================================ -->
        <!-- 12. SYSTEM → AUTO: YOUR TASK APPROVED (green) -->
        <!-- ============================================ -->
        <div class="mv-msg system-approve">
          <div class="mv-msg-icon approve"><i class="fas fa-check-circle"></i></div>
          <div class="mv-msg-body">
            <div class="mv-msg-header">
              <span class="mv-sender system">System</span>
              <span class="mv-type-tag approve-tag">APPROVED</span>
              <span class="mv-time">11:30 AM</span>
            </div>
            <div class="mv-msg-text">
              Your attempt #2 on <strong>Voice Recording #42</strong> was <strong class="mv-approve-text">approved</strong>!
            </div>
            <div class="mv-review-result approve">
              <div class="mv-bounty-earned">
                <i class="fas fa-coins mr-2"></i>
                <span><strong>$25.00</strong> added to your wallet</span>
              </div>
              <div class="mv-mod-note approve">
                <i class="fas fa-user-shield mr-1"></i>
                <strong>Mod note:</strong> Perfect! Clean audio, great pacing. Exactly what we needed.
              </div>
            </div>
          </div>
          <div class="mv-msg-label-strip">
            <span class="mv-label-tag">12</span> System → Auto: Your Task Approved → Private (bounty info only to you)
          </div>
        </div>

        <!-- ============================================ -->
        <!-- 13. OTHER → AUTO: TASK APPROVED (public celebration) -->
        <!-- ============================================ -->
        <div class="mv-msg other-auto-approved">
          <div class="mv-msg-icon approve-other"><i class="fas fa-star"></i></div>
          <div class="mv-msg-body">
            <div class="mv-msg-header">
              <span class="mv-sender system">System</span>
              <span class="mv-type-tag approve-public-tag">COMPLETED</span>
              <span class="mv-time">11:45 AM</span>
            </div>
            <div class="mv-msg-text">
              <strong>Creator_Jake</strong> completed <strong>Voice Recording #42</strong>! 🎉
            </div>
            <div class="mv-celebration">
              <span class="mv-celebrate-note">Another task done in #voiceover-basic</span>
            </div>
          </div>
          <div class="mv-msg-label-strip">
            <span class="mv-label-tag">13</span> Other → Auto: Task Approved → Public (no bounty amount shown)
          </div>
        </div>

        <!-- ============================================ -->
        <!-- 14. OTHER → AUTO: VIDEO TASK SUBMITTED (shows thumbnail for mod) -->
        <!-- ============================================ -->
        <div class="mv-msg other-auto-submit">
          <div class="mv-msg-icon auto-other"><i class="fas fa-upload"></i></div>
          <div class="mv-msg-body">
            <div class="mv-msg-header">
              <span class="mv-sender other">Creator_Mia</span>
              <span class="mv-type-tag auto-submit-video">AUTO · VIDEO</span>
              <span class="mv-time">12:10 PM</span>
            </div>
            <div class="mv-msg-text" v-if="viewMode === 'user'">
              Submitted an attempt to <strong>AI Video Clip #18 — Ocean Documentary Intro</strong>
            </div>
            <div class="mv-msg-text" v-if="viewMode === 'mod'">
              Submitted attempt #1 to <strong>AI Video Clip #18 — Ocean Documentary Intro</strong>
            </div>
            <div v-if="viewMode === 'user'" class="mv-embed-hidden">
              <i class="fas fa-lock mr-1"></i>Submission content is private
            </div>
            <div v-if="viewMode === 'mod'" class="mv-task-embed expanded">
              <div class="mv-embed-video-row">
                <div class="mv-video-thumb">
                  <div class="mv-thumb-placeholder">
                    <i class="fas fa-play-circle"></i>
                  </div>
                  <span class="mv-video-duration">00:32</span>
                </div>
                <div class="mv-embed-file-info">
                  <span class="mv-filename">ocean_intro_v1.mp4</span>
                  <span class="mv-filesize">48 MB · 1080p · H.264</span>
                </div>
              </div>
              <button class="mv-view-all-btn" @click="openAttemptsPanel('AI Video Clip #18', 'video')">
                <i class="fas fa-layer-group mr-1"></i>View All Attempts for This Task (1 total)
              </button>
            </div>
          </div>
          <div class="mv-msg-label-strip">
            <span class="mv-label-tag">14</span> Other → Auto: Video Submitted → {{ viewMode === 'user' ? 'Content hidden' : 'Mod sees thumbnail + player' }}
          </div>
        </div>

        <!-- ============================================ -->
        <!-- 15. MOD → @MENTION ANOTHER USER (you observe) -->
        <!-- ============================================ -->
        <div class="mv-msg mod-mention-other">
          <div class="mv-msg-icon mod"><i class="fas fa-user-shield"></i></div>
          <div class="mv-msg-body">
            <div class="mv-msg-header">
              <span class="mv-sender mod">Mod_Sarah</span>
              <span class="mv-role-badge mod">MOD</span>
              <span class="mv-type-tag mod-chat">PUBLIC</span>
              <span class="mv-time">12:20 PM</span>
            </div>
            <div class="mv-msg-text">
              <span class="mv-at-mention-other">@Creator_Mia</span> Nice work on the ocean video! One revision — can you adjust the color grading to be slightly warmer? See the style guide for reference.
            </div>
          </div>
          <div class="mv-msg-label-strip">
            <span class="mv-label-tag">15</span> Mod → @Mention Other → Public (you see it, not highlighted for you)
          </div>
        </div>

      </div>
    </div>

    <!-- ====== SLIDE-OUT: ALL ATTEMPTS PANEL (Mod only) ====== -->
    <div v-if="attemptsPanel.open" class="mv-overlay" @click="attemptsPanel.open = false"></div>
    <Transition name="slide">
      <div v-if="attemptsPanel.open" class="mv-attempts-panel">
        <div class="mv-ap-header">
          <div>
            <h3 class="mv-ap-title">{{ attemptsPanel.taskName }}</h3>
            <span class="mv-ap-subtitle">All attempts from all creators</span>
          </div>
          <button class="mv-ap-close" @click="attemptsPanel.open = false"><i class="fas fa-times"></i></button>
        </div>

        <div class="mv-ap-body">
          <!-- Per-creator sections -->
          <div v-for="creator in attemptsPanel.creators" :key="creator.name" class="mv-ap-creator">
            <div class="mv-ap-creator-header">
              <i class="fas fa-user mr-2"></i>
              <strong>{{ creator.name }}</strong>
              <span class="mv-ap-attempt-count">{{ creator.attempts.length }} attempt{{ creator.attempts.length !== 1 ? 's' : '' }}</span>
            </div>
            <div class="mv-ap-attempts-list">
              <div
                v-for="attempt in creator.attempts"
                :key="attempt.id"
                class="mv-ap-attempt"
                :class="attempt.status"
              >
                <div class="mv-ap-attempt-top">
                  <span class="mv-ap-attempt-num">#{{ attempt.id }}</span>
                  <span class="mv-ap-attempt-date">{{ attempt.date }}</span>
                  <span class="mv-ap-status" :class="attempt.status">
                    <i class="fas" :class="statusIcon(attempt.status)"></i>
                    {{ statusLabel(attempt.status) }}
                  </span>
                </div>
                <!-- Inline player -->
                <div class="mv-ap-player" v-if="attemptsPanel.type === 'voiceover'">
                  <button class="mv-play-btn small"><i class="fas fa-play"></i></button>
                  <div class="mv-waveform small">
                    <div class="mv-wave-bar" v-for="n in 18" :key="n" :style="{ height: randomBarHeight() }"></div>
                  </div>
                  <span class="mv-ap-file">{{ attempt.fileName }}</span>
                </div>
                <div class="mv-ap-player" v-if="attemptsPanel.type === 'video'">
                  <div class="mv-video-thumb small">
                    <div class="mv-thumb-placeholder small"><i class="fas fa-play-circle"></i></div>
                  </div>
                  <span class="mv-ap-file">{{ attempt.fileName }}</span>
                </div>
                <!-- Rejection info -->
                <div v-if="attempt.status === 'rejected' && attempt.reason" class="mv-ap-rejection">
                  <div class="mv-ap-reason-label">Rejection reason:</div>
                  <div class="mv-ap-reason-text">{{ attempt.reason }}</div>
                </div>
                <!-- Review actions (for pending) -->
                <div v-if="attempt.status === 'pending'" class="mv-ap-actions">
                  <button class="mv-ap-btn approve"><i class="fas fa-check mr-1"></i>Approve</button>
                  <button class="mv-ap-btn reject"><i class="fas fa-times mr-1"></i>Reject</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="mv-ap-footer">
          <div class="mv-ap-insight">
            <i class="fas fa-info-circle mr-2"></i>
            Reviewing all attempts side-by-side helps mods see improvement over time and make fairer decisions.
          </div>
        </div>
      </div>
    </Transition>

  </SectionCard>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue';
import SectionCard from '../components/ui/SectionCard.vue';

const viewMode = ref<'user' | 'mod'>('user');

const attemptsPanel = reactive({
  open: false,
  taskName: '',
  type: '' as 'voiceover' | 'video',
  creators: [] as Array<{
    name: string;
    attempts: Array<{
      id: number;
      date: string;
      fileName: string;
      status: 'approved' | 'rejected' | 'pending';
      reason?: string;
    }>;
  }>,
});

function openAttemptsPanel(taskName: string, type: 'voiceover' | 'video') {
  attemptsPanel.taskName = taskName;
  attemptsPanel.type = type;
  if (type === 'voiceover') {
    attemptsPanel.creators = [
      {
        name: 'You',
        attempts: [
          { id: 1, date: 'Mar 2, 9:30 AM', fileName: 'narration_take1.wav', status: 'rejected', reason: 'Audio clipping detected at 0:42 and 1:15. Peak levels exceeded -1dB.' },
          { id: 2, date: 'Mar 2, 10:40 AM', fileName: 'narration_take2.wav', status: 'approved' },
        ],
      },
      {
        name: 'Creator_Jake',
        attempts: [
          { id: 1, date: 'Mar 2, 9:45 AM', fileName: 'jake_voiceover_v2.wav', status: 'pending' },
        ],
      },
    ];
  } else {
    attemptsPanel.creators = [
      {
        name: 'Creator_Mia',
        attempts: [
          { id: 1, date: 'Mar 2, 12:10 PM', fileName: 'ocean_intro_v1.mp4', status: 'pending' },
        ],
      },
    ];
  }
  attemptsPanel.open = true;
}

function randomBarHeight(): string {
  return (8 + Math.random() * 20) + 'px';
}

function statusIcon(status: string): string {
  switch (status) {
    case 'approved': return 'fa-check-circle';
    case 'rejected': return 'fa-times-circle';
    case 'pending': return 'fa-hourglass-half';
    default: return 'fa-circle';
  }
}

function statusLabel(status: string): string {
  switch (status) {
    case 'approved': return 'Approved';
    case 'rejected': return 'Rejected';
    case 'pending': return 'Under Review';
    default: return status;
  }
}
</script>

<style scoped>
/* ===== VIEW TOGGLE ===== */
.mv-toggle-bar {
  display: flex;
  gap: 4px;
  background: #1e1f22;
  padding: 4px;
  border-radius: 8px;
  margin-bottom: 20px;
}
.mv-toggle-btn {
  flex: 1;
  padding: 10px 16px;
  font-size: 13px;
  font-weight: 600;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  background: transparent;
  color: #72767d;
  transition: all 0.15s;
}
.mv-toggle-btn.active {
  background: #5865f2;
  color: white;
}
.mv-toggle-btn:not(.active):hover {
  background: #35373c;
  color: #b5bac1;
}

/* ===== TAXONOMY ===== */
.mv-taxonomy {
  background: #1e1f22;
  border: 1px solid #3f4147;
  border-radius: 10px;
  padding: 18px 20px;
  margin-bottom: 20px;
}
.mv-section-heading {
  font-size: 14px;
  font-weight: 700;
  color: #f2f3f5;
  margin-bottom: 14px;
  display: flex;
  align-items: center;
}
.mv-badge {
  margin-left: 8px;
  background: #5865f2;
  color: white;
  font-size: 10px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 10px;
}
.mv-taxonomy-grid {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.mv-tax-group {
  display: flex;
  align-items: center;
  gap: 12px;
}
.mv-tax-label {
  font-size: 11px;
  font-weight: 700;
  color: #72767d;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  min-width: 80px;
}
.mv-tax-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.mv-chip {
  font-size: 11px;
  font-weight: 600;
  padding: 3px 10px;
  border-radius: 4px;
}
.mv-chip.self { background: rgba(88,101,242,0.15); color: #818cf8; }
.mv-chip.other { background: rgba(148,155,164,0.15); color: #949ba4; }
.mv-chip.mod { background: rgba(124,58,237,0.15); color: #a78bfa; }
.mv-chip.system { background: rgba(250,166,26,0.15); color: #faa61a; }
.mv-chip.chat { background: rgba(255,255,255,0.06); color: #b5bac1; }
.mv-chip.auto { background: rgba(52,152,219,0.15); color: #5dade2; }
.mv-chip.approve { background: rgba(87,242,135,0.15); color: #57f287; }
.mv-chip.reject { background: rgba(237,66,69,0.15); color: #ed4245; }
.mv-chip.mention { background: rgba(250,166,26,0.15); color: #faa61a; }
.mv-chip.public { background: rgba(255,255,255,0.06); color: #b5bac1; }
.mv-chip.private { background: rgba(237,66,69,0.1); color: #e74c3c; }
.mv-chip.modonly { background: rgba(124,58,237,0.12); color: #a78bfa; }

/* ===== CHANNEL HEADER ===== */
.mv-stream-wrapper {
  border: 1px solid #3f4147;
  border-radius: 10px;
  overflow: hidden;
}
.mv-channel-header {
  padding: 12px 18px;
  background: #1e1f22;
  font-size: 14px;
  font-weight: 700;
  color: #f2f3f5;
  border-bottom: 1px solid #3f4147;
  display: flex;
  align-items: center;
}
.mv-channel-topic {
  font-size: 12px;
  font-weight: 400;
  color: #72767d;
  margin-left: 12px;
  padding-left: 12px;
  border-left: 1px solid #3f4147;
}

/* ===== STREAM ===== */
.mv-stream {
  background: #313338;
  padding: 8px 0;
}
.mv-date-divider {
  display: flex;
  align-items: center;
  padding: 8px 18px;
}
.mv-date-divider::before,
.mv-date-divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: #3f4147;
}
.mv-date-divider span {
  font-size: 11px;
  font-weight: 600;
  color: #72767d;
  padding: 0 12px;
}

/* ===== MESSAGE BASE ===== */
.mv-msg {
  padding: 10px 18px;
  display: flex;
  gap: 12px;
  position: relative;
  transition: background 0.1s;
}
.mv-msg:hover {
  background: rgba(255,255,255,0.02);
}

/* Label strip at the bottom of each message */
.mv-msg-label-strip {
  position: absolute;
  bottom: 2px;
  right: 18px;
  font-size: 9px;
  font-weight: 600;
  color: #4f545c;
  display: flex;
  align-items: center;
  gap: 4px;
}
.mv-label-tag {
  background: #3f4147;
  color: #72767d;
  font-size: 8px;
  font-weight: 800;
  padding: 1px 5px;
  border-radius: 3px;
}

/* ===== MESSAGE ICONS ===== */
.mv-msg-icon {
  width: 36px;
  height: 36px;
  min-width: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  margin-top: 2px;
}
.mv-msg-icon.system { background: rgba(250,166,26,0.15); color: #faa61a; }
.mv-msg-icon.mod { background: rgba(124,58,237,0.15); color: #a78bfa; }
.mv-msg-icon.other { background: rgba(148,155,164,0.12); color: #949ba4; }
.mv-msg-icon.self { background: rgba(88,101,242,0.15); color: #818cf8; }
.mv-msg-icon.auto-self { background: rgba(88,101,242,0.12); color: #818cf8; }
.mv-msg-icon.auto-other { background: rgba(148,155,164,0.1); color: #72767d; }
.mv-msg-icon.reject { background: rgba(237,66,69,0.15); color: #ed4245; }
.mv-msg-icon.approve { background: rgba(87,242,135,0.15); color: #57f287; }
.mv-msg-icon.approve-other { background: rgba(87,242,135,0.12); color: #57f287; }

/* ===== MESSAGE HEADER ===== */
.mv-msg-body {
  flex: 1;
  min-width: 0;
}
.mv-msg-header {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 4px;
  flex-wrap: wrap;
}
.mv-sender {
  font-size: 13px;
  font-weight: 700;
}
.mv-sender.system { color: #faa61a; }
.mv-sender.mod { color: #a78bfa; }
.mv-sender.other { color: #b5bac1; }
.mv-sender.self { color: #818cf8; }
.mv-role-badge {
  font-size: 9px;
  font-weight: 800;
  padding: 1px 6px;
  border-radius: 3px;
  text-transform: uppercase;
}
.mv-role-badge.mod { background: rgba(124,58,237,0.2); color: #a78bfa; }
.mv-time {
  font-size: 11px;
  color: #4f545c;
  margin-left: auto;
}

/* ===== TYPE TAGS ===== */
.mv-type-tag {
  font-size: 9px;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: 3px;
  text-transform: uppercase;
  letter-spacing: 0.03em;
}
.mv-type-tag.announcement { background: rgba(250,166,26,0.15); color: #faa61a; }
.mv-type-tag.mod-chat { background: rgba(124,58,237,0.12); color: #a78bfa; }
.mv-type-tag.self-tag { background: rgba(88,101,242,0.15); color: #818cf8; }
.mv-type-tag.auto-submit { background: rgba(52,152,219,0.15); color: #5dade2; }
.mv-type-tag.auto-submit-video { background: rgba(155,89,182,0.15); color: #bb86fc; }
.mv-type-tag.mention-tag { background: rgba(250,166,26,0.15); color: #faa61a; }
.mv-type-tag.reject-tag { background: rgba(237,66,69,0.2); color: #ed4245; }
.mv-type-tag.approve-tag { background: rgba(87,242,135,0.2); color: #57f287; }
.mv-type-tag.approve-public-tag { background: rgba(87,242,135,0.15); color: #57f287; }
.mv-type-tag.private-tag { background: rgba(237,66,69,0.1); color: #e06666; font-size: 9px; }

/* ===== MESSAGE TEXT ===== */
.mv-msg-text {
  font-size: 14px;
  color: #dbdee1;
  line-height: 1.55;
}
.mv-msg-text strong { color: #f2f3f5; }
.mv-reject-text { color: #ed4245; }
.mv-approve-text { color: #57f287; }
.mv-at-mention {
  background: rgba(88,101,242,0.2);
  color: #818cf8;
  font-weight: 600;
  padding: 0 3px;
  border-radius: 3px;
}
.mv-at-mention-other {
  background: rgba(148,155,164,0.1);
  color: #b5bac1;
  font-weight: 600;
  padding: 0 3px;
  border-radius: 3px;
}

/* ===== SPECIAL MESSAGE BACKGROUNDS ===== */
.mv-msg.self-public { background: rgba(88,101,242,0.03); }
.mv-msg.self-private { background: rgba(237,66,69,0.03); border-left: 3px solid rgba(237,66,69,0.3); }
.mv-msg.mod-private { background: rgba(124,58,237,0.03); border-left: 3px solid rgba(124,58,237,0.3); }
.mv-msg.mod-mention { background: rgba(250,166,26,0.04); border-left: 3px solid rgba(250,166,26,0.4); }
.mv-msg.system-reject { background: rgba(237,66,69,0.03); }
.mv-msg.system-approve { background: rgba(87,242,135,0.03); }
.mv-msg.system-announcement { background: rgba(250,166,26,0.03); }

/* ===== TASK EMBED (USER VIEW) ===== */
.mv-task-embed.compact {
  background: #1e1f22;
  border: 1px solid #3f4147;
  border-radius: 6px;
  padding: 10px 12px;
  margin-top: 8px;
}
.mv-embed-row {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #b5bac1;
}
.mv-embed-row i { color: #5dade2; }
.mv-embed-meta { color: #72767d; font-size: 11px; margin-left: auto; }
.mv-embed-note {
  font-size: 11px;
  color: #4f545c;
  margin-top: 6px;
}
.mv-embed-hidden {
  font-size: 12px;
  color: #4f545c;
  background: rgba(255,255,255,0.02);
  border: 1px dashed #3f4147;
  border-radius: 6px;
  padding: 10px 14px;
  margin-top: 8px;
}

/* ===== TASK EMBED (MOD VIEW) ===== */
.mv-task-embed.expanded {
  background: #1e1f22;
  border: 1px solid #3f4147;
  border-radius: 8px;
  padding: 12px 14px;
  margin-top: 8px;
}
.mv-embed-file-row {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 10px;
}
.mv-embed-player {
  display: flex;
  align-items: center;
  gap: 10px;
  background: #2b2d31;
  border-radius: 6px;
  padding: 8px 12px;
}
.mv-play-btn {
  width: 32px;
  height: 32px;
  min-width: 32px;
  border-radius: 50%;
  background: #5865f2;
  color: white;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  transition: background 0.15s;
}
.mv-play-btn:hover { background: #4752c4; }
.mv-play-btn.small { width: 26px; height: 26px; min-width: 26px; font-size: 10px; }
.mv-waveform {
  display: flex;
  align-items: center;
  gap: 2px;
  flex: 1;
}
.mv-waveform.small { gap: 1.5px; }
.mv-wave-bar {
  width: 3px;
  background: #5865f2;
  border-radius: 2px;
  opacity: 0.5;
}
.mv-waveform.small .mv-wave-bar { width: 2px; }
.mv-duration {
  font-size: 11px;
  color: #72767d;
  font-weight: 600;
}
.mv-embed-file-info {
  display: flex;
  align-items: center;
  gap: 8px;
}
.mv-filename { font-size: 12px; color: #b5bac1; font-weight: 600; }
.mv-filesize { font-size: 11px; color: #4f545c; }

/* Video thumbnail */
.mv-embed-video-row {
  display: flex;
  gap: 12px;
  align-items: center;
  margin-bottom: 10px;
}
.mv-video-thumb {
  position: relative;
  width: 160px;
  height: 90px;
  min-width: 160px;
  border-radius: 6px;
  overflow: hidden;
  background: #1e1f22;
}
.mv-video-thumb.small { width: 100px; height: 56px; min-width: 100px; }
.mv-thumb-placeholder {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #2b2d31, #1e1f22);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  color: rgba(255,255,255,0.3);
}
.mv-thumb-placeholder.small { font-size: 18px; }
.mv-video-duration {
  position: absolute;
  bottom: 4px;
  right: 4px;
  background: rgba(0,0,0,0.7);
  color: white;
  font-size: 10px;
  font-weight: 700;
  padding: 1px 5px;
  border-radius: 3px;
}

/* View All Attempts button */
.mv-view-all-btn {
  width: 100%;
  padding: 8px 14px;
  background: rgba(88,101,242,0.1);
  border: 1px solid rgba(88,101,242,0.2);
  color: #818cf8;
  font-size: 12px;
  font-weight: 600;
  border-radius: 6px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.15s;
}
.mv-view-all-btn:hover {
  background: rgba(88,101,242,0.2);
  border-color: rgba(88,101,242,0.4);
}

/* ===== REVIEW RESULT BLOCKS ===== */
.mv-review-result {
  margin-top: 8px;
  border-radius: 8px;
  padding: 12px 14px;
}
.mv-review-result.reject {
  background: rgba(237,66,69,0.06);
  border: 1px solid rgba(237,66,69,0.15);
}
.mv-review-result.approve {
  background: rgba(87,242,135,0.06);
  border: 1px solid rgba(87,242,135,0.15);
}
.mv-result-reason { margin-bottom: 8px; }
.mv-reason-label {
  font-size: 10px;
  font-weight: 700;
  color: #ed4245;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  margin-bottom: 3px;
}
.mv-reason-text { font-size: 13px; color: #dbdee1; line-height: 1.5; }
.mv-mod-note {
  font-size: 12px;
  color: #b5bac1;
  padding-top: 8px;
  border-top: 1px solid rgba(237,66,69,0.1);
}
.mv-mod-note.approve { border-top-color: rgba(87,242,135,0.1); }
.mv-mod-note strong { color: #dbdee1; }
.mv-attempts-remaining {
  margin-top: 8px;
  font-size: 12px;
  font-weight: 600;
}
.mv-attempts-remaining.warn { color: #faa61a; }
.mv-bounty-earned {
  display: flex;
  align-items: center;
  font-size: 15px;
  color: #57f287;
  margin-bottom: 8px;
}
.mv-bounty-earned strong { color: #57f287; }

/* Celebration */
.mv-celebration {
  margin-top: 6px;
}
.mv-celebrate-note {
  font-size: 12px;
  color: #72767d;
}

/* ===== OVERLAY & PANEL ===== */
.mv-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.5);
  z-index: 100;
}
.mv-attempts-panel {
  position: fixed;
  top: 0;
  right: 0;
  width: 480px;
  max-width: 90vw;
  height: 100vh;
  background: #2b2d31;
  border-left: 1px solid #3f4147;
  z-index: 101;
  display: flex;
  flex-direction: column;
  box-shadow: -8px 0 40px rgba(0,0,0,0.3);
}
.slide-enter-active,
.slide-leave-active {
  transition: transform 0.25s ease;
}
.slide-enter-from,
.slide-leave-to {
  transform: translateX(100%);
}

/* Panel header */
.mv-ap-header {
  padding: 18px 20px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  border-bottom: 1px solid #3f4147;
}
.mv-ap-title {
  font-size: 16px;
  font-weight: 700;
  color: #f2f3f5;
}
.mv-ap-subtitle {
  font-size: 12px;
  color: #72767d;
}
.mv-ap-close {
  background: none;
  border: none;
  color: #72767d;
  font-size: 16px;
  cursor: pointer;
  padding: 4px;
}
.mv-ap-close:hover { color: #f2f3f5; }

/* Panel body */
.mv-ap-body {
  flex: 1;
  overflow-y: auto;
  padding: 16px 20px;
}
.mv-ap-creator {
  margin-bottom: 20px;
}
.mv-ap-creator-header {
  font-size: 13px;
  color: #b5bac1;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
}
.mv-ap-creator-header strong { color: #f2f3f5; }
.mv-ap-attempt-count {
  margin-left: auto;
  font-size: 11px;
  color: #72767d;
}
.mv-ap-attempts-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.mv-ap-attempt {
  background: #313338;
  border: 1px solid #3f4147;
  border-radius: 8px;
  padding: 12px 14px;
  border-left: 4px solid #3f4147;
}
.mv-ap-attempt.rejected { border-left-color: #ed4245; }
.mv-ap-attempt.approved { border-left-color: #57f287; }
.mv-ap-attempt.pending { border-left-color: #faa61a; }
.mv-ap-attempt-top {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}
.mv-ap-attempt-num { font-size: 12px; font-weight: 700; color: #f2f3f5; }
.mv-ap-attempt-date { font-size: 11px; color: #72767d; }
.mv-ap-status {
  margin-left: auto;
  font-size: 10px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 4px;
  display: flex;
  align-items: center;
  gap: 4px;
}
.mv-ap-status.approved { background: rgba(87,242,135,0.15); color: #57f287; }
.mv-ap-status.rejected { background: rgba(237,66,69,0.15); color: #ed4245; }
.mv-ap-status.pending { background: rgba(250,166,26,0.15); color: #faa61a; }

.mv-ap-player {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #2b2d31;
  border-radius: 6px;
  padding: 8px 10px;
  margin-bottom: 6px;
}
.mv-ap-file {
  font-size: 11px;
  color: #949ba4;
}

.mv-ap-rejection {
  background: rgba(237,66,69,0.06);
  border: 1px solid rgba(237,66,69,0.12);
  border-radius: 6px;
  padding: 8px 10px;
  margin-top: 6px;
}
.mv-ap-reason-label {
  font-size: 10px;
  font-weight: 700;
  color: #ed4245;
  text-transform: uppercase;
  margin-bottom: 3px;
}
.mv-ap-reason-text { font-size: 12px; color: #dbdee1; line-height: 1.5; }

.mv-ap-actions {
  display: flex;
  gap: 6px;
  margin-top: 8px;
}
.mv-ap-btn {
  flex: 1;
  padding: 7px 12px;
  border: none;
  border-radius: 5px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.15s;
}
.mv-ap-btn.approve { background: #57f287; color: #1e1f22; }
.mv-ap-btn.approve:hover { background: #3ddc72; }
.mv-ap-btn.reject { background: #ed4245; color: white; }
.mv-ap-btn.reject:hover { background: #d63638; }

/* Panel footer */
.mv-ap-footer {
  padding: 14px 20px;
  border-top: 1px solid #3f4147;
}
.mv-ap-insight {
  font-size: 12px;
  color: #72767d;
  display: flex;
  align-items: flex-start;
}
.mv-ap-insight i { margin-top: 2px; flex-shrink: 0; }

/* ===== RESPONSIVE ===== */
@media (max-width: 700px) {
  .mv-tax-group { flex-direction: column; align-items: flex-start; }
  .mv-attempts-panel { width: 100%; }
}
</style>
