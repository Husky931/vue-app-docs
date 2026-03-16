<template>
  <SectionCard>
    <template #title>Channel and Discord Related Interfaces</template>

    <!-- Channel Types as Discord-style sidebar preview -->
    <div class="cd-section">
      <h3 class="cd-heading"><i class="fas fa-list mr-2"></i>Channel Types</h3>
      <div class="cd-sidebar-preview">
        <div class="cd-category">
          <div class="cd-category-header"><i class="fas fa-chevron-down cd-chevron"></i>SPECIAL</div>
          <div class="cd-channel"><i class="fas fa-bullhorn cd-ch-icon"></i>#{{ getChannelName('announcements', 'announcements') }}</div>
          <div class="cd-channel"><i class="fas fa-graduation-cap cd-ch-icon"></i>#{{ getChannelName('beginner-training', 'beginner-training') }}</div>
          <div class="cd-channel"><i class="fas fa-gavel cd-ch-icon"></i>#{{ getChannelName('appeals', 'appeals') }}</div>
          <div class="cd-channel"><i class="fas fa-coins cd-ch-icon"></i>#{{ getChannelName('payment-issues', 'paymentproblems') }}</div>
        </div>
        <div class="cd-category">
          <div class="cd-category-header"><i class="fas fa-chevron-down cd-chevron"></i>TASK CHANNELS</div>
          <div class="cd-channel active"><i class="fas fa-hashtag cd-ch-icon"></i>#{{ getChannelName('voiceover-basic', 'voiceover-basic') }} <span class="cd-badge">12</span></div>
          <div class="cd-channel"><i class="fas fa-hashtag cd-ch-icon"></i>#{{ getChannelName('voiceover-pro', 'voiceover-pro') }} <span class="cd-badge">5</span></div>
          <div class="cd-channel"><i class="fas fa-hashtag cd-ch-icon"></i>#{{ getChannelName('video-acting', 'video-acting') }} <span class="cd-badge">8</span></div>
          <div class="cd-channel"><i class="fas fa-hashtag cd-ch-icon"></i>#{{ getChannelName('translation', 'translation') }} <span class="cd-badge">3</span></div>
          <div class="cd-channel locked"><i class="fas fa-lock cd-ch-icon"></i><span class="cd-locked-name">#pro-translation</span></div>
        </div>
        <div class="cd-category">
          <div class="cd-category-header"><i class="fas fa-chevron-down cd-chevron"></i>DISCUSSION</div>
          <div class="cd-channel"><i class="fas fa-hashtag cd-ch-icon"></i>#{{ getChannelName('general', 'general') }}</div>
          <div class="cd-channel"><i class="fas fa-hashtag cd-ch-icon"></i>#{{ getChannelName('feedback', 'feedback') }}</div>
          <div class="cd-channel"><i class="fas fa-hashtag cd-ch-icon"></i>#{{ getChannelName('tips', 'tips') }}</div>
          <div class="cd-channel"><i class="fas fa-hashtag cd-ch-icon"></i>#{{ getChannelName('off-topic', 'off-topic') }}</div>
        </div>
      </div>
    </div>

    <!-- ============================================ -->
    <!-- CHAT LOGIC DOCUMENTATION -->
    <!-- ============================================ -->

    <!-- 1. Reply Logic -->
    <div class="cd-section">
      <h3 class="cd-heading"><i class="fas fa-reply mr-2"></i>Reply Logic</h3>
      <div class="cd-logic-card">
        <div class="cd-logic-description">
          Inline replies reference a parent message. The reply includes a clickable quote preview of the original message above the reply text.
        </div>

        <div class="cd-chat-preview">
          <!-- Original message -->
          <div class="cd-msg">
            <div class="cd-msg-avatar mod-purple">MS</div>
            <div class="cd-msg-body">
              <div class="cd-msg-header">
                <span class="cd-msg-name mod">Mod_Sarah</span>
                <span class="cd-label mod">MOD</span>
                <span class="cd-msg-ts">Today at 9:05 AM</span>
              </div>
              <div class="cd-msg-text">Please make sure your recordings have no background noise. We've had to reject a few this week.</div>
            </div>
          </div>
          <!-- Reply message -->
          <div class="cd-msg">
            <div class="cd-msg-avatar user-blue">UB</div>
            <div class="cd-msg-body">
              <div class="cd-reply-ref">
                <i class="fas fa-reply cd-reply-icon"></i>
                <span class="cd-reply-author mod">Mod_Sarah</span>
                <span class="cd-reply-preview">Please make sure your recordings have no background noise…</span>
              </div>
              <div class="cd-msg-header">
                <span class="cd-msg-name">User_Bob</span>
                <span class="cd-msg-ts">Today at 9:12 AM</span>
              </div>
              <div class="cd-msg-text">Got it! Is there a recommended dB threshold for background noise?</div>
            </div>
          </div>
        </div>

        <div class="cd-rules">
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Click "Reply" on any message to compose an inline reply</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Reply preview shows sender name + truncated text (max ~60 chars)</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Clicking the reply preview scrolls to / highlights the original message</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>If original message is deleted, reply preview shows <em>"Original message was deleted"</em></div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Users can reply to their own messages</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Private messages can only be replied to within the same private context</div>
          <div class="cd-rule"><i class="fas fa-times cd-rule-no"></i>No thread creation — replies are always flat / inline (not nested)</div>
        </div>
      </div>
    </div>

    <!-- 2. New Message / Unread Logic -->
    <div class="cd-section">
      <h3 class="cd-heading"><i class="fas fa-circle cd-unread-dot mr-2"></i>New Message / Unread Logic</h3>
      <div class="cd-logic-card">
        <div class="cd-logic-description">
          Unread indicators help users track new activity across channels. The system tracks the last-read message per user per channel.
        </div>

        <!-- Sidebar unread demo -->
        <div class="cd-sidebar-preview" style="max-width:320px;">
          <div class="cd-category">
            <div class="cd-category-header"><i class="fas fa-chevron-down cd-chevron"></i>TASK CHANNELS</div>
            <div class="cd-channel unread-bold"><i class="fas fa-hashtag cd-ch-icon"></i>#voiceover-basic <span class="cd-badge">12</span></div>
            <div class="cd-channel unread-bold"><i class="fas fa-hashtag cd-ch-icon"></i>#video-acting <span class="cd-badge">3</span></div>
            <div class="cd-channel"><i class="fas fa-hashtag cd-ch-icon"></i>#translation</div>
          </div>
        </div>

        <!-- Unread divider in chat -->
        <div class="cd-chat-preview" style="margin-top:12px;">
          <div class="cd-msg">
            <div class="cd-msg-avatar user-blue">UB</div>
            <div class="cd-msg-body">
              <div class="cd-msg-header">
                <span class="cd-msg-name">User_Bob</span>
                <span class="cd-msg-ts">Yesterday at 11:50 PM</span>
              </div>
              <div class="cd-msg-text">Finishing up for the night, good luck everyone!</div>
            </div>
          </div>
          <div class="cd-unread-divider"><span>NEW MESSAGES</span></div>
          <div class="cd-msg">
            <div class="cd-msg-avatar mod-purple">MS</div>
            <div class="cd-msg-body">
              <div class="cd-msg-header">
                <span class="cd-msg-name mod">Mod_Sarah</span>
                <span class="cd-label mod">MOD</span>
                <span class="cd-msg-ts">Today at 8:00 AM</span>
              </div>
              <div class="cd-msg-text">Good morning! New batch of tasks is live.</div>
            </div>
          </div>
          <div class="cd-msg">
            <div class="cd-msg-avatar user-red">UC</div>
            <div class="cd-msg-body">
              <div class="cd-msg-header">
                <span class="cd-msg-name">User_Carol</span>
                <span class="cd-msg-ts">Today at 8:05 AM</span>
              </div>
              <div class="cd-msg-text">Awesome, grabbing one now!</div>
            </div>
          </div>
        </div>

        <div class="cd-rules">
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Channels with unread messages show <strong>bold name</strong> + red badge with count in sidebar</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Red "NEW MESSAGES" divider appears in chat at the first unread message</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Opening a channel marks all messages as read (server updates <code>last_read_message_id</code>)</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>If user scrolls up without reaching bottom, unread state is NOT cleared — a "Jump to new messages" bar appears at bottom</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Badge count caps at 99+ for display</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Muted channels do not show unread badges (future: channel mute setting)</div>
        </div>
      </div>
    </div>

    <!-- 3. @Mention Logic -->
    <div class="cd-section">
      <h3 class="cd-heading"><i class="fas fa-at mr-2"></i>@Mention Logic</h3>
      <div class="cd-logic-card">
        <div class="cd-logic-description">
          Users can @mention others in messages. The mentioned user receives a notification and the message is highlighted for them.
        </div>

        <div class="cd-chat-preview">
          <!-- Mention autocomplete demo -->
          <div class="cd-compose-area">
            <div class="cd-compose-text">Hey <span class="cd-mention-highlight">@Mod_S</span></div>
            <div class="cd-mention-popup">
              <div class="cd-mention-item active">
                <div class="cd-msg-avatar mod-purple" style="width:24px;height:24px;font-size:9px;">MS</div>
                <span class="cd-mention-name">Mod_Sarah</span>
                <span class="cd-mention-role">MOD</span>
              </div>
              <div class="cd-mention-item">
                <div class="cd-msg-avatar mod-purple" style="width:24px;height:24px;font-size:9px;">MJ</div>
                <span class="cd-mention-name">Mod_Steve</span>
                <span class="cd-mention-role">MOD</span>
              </div>
            </div>
          </div>

          <!-- Rendered mention in message -->
          <div class="cd-msg mention-highlight">
            <div class="cd-msg-avatar user-blue">UB</div>
            <div class="cd-msg-body">
              <div class="cd-msg-header">
                <span class="cd-msg-name">User_Bob</span>
                <span class="cd-msg-ts">Today at 10:02 AM</span>
              </div>
              <div class="cd-msg-text">Hey <span class="cd-at-mention">@Mod_Sarah</span> can you review my latest submission when you have time?</div>
            </div>
          </div>

          <!-- Being mentioned — how it looks to the mentioned user -->
          <div class="cd-msg mention-highlight self-mentioned">
            <div class="cd-msg-avatar mod-purple">MS</div>
            <div class="cd-msg-body">
              <div class="cd-msg-header">
                <span class="cd-msg-name mod">Mod_Sarah</span>
                <span class="cd-label mod">MOD</span>
                <span class="cd-msg-ts">Today at 10:15 AM</span>
              </div>
              <div class="cd-msg-text"><span class="cd-at-mention">@User_Bob</span> Sure! I'll check it in the next 30 min.</div>
            </div>
          </div>
        </div>

        <div class="cd-rules">
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Typing <code>@</code> opens an autocomplete popup filtered by partial name match</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Mentions render as highlighted clickable chips in the message</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Messages that mention you have a highlighted background (yellow-left-border)</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Mentioned users receive a push notification (see Notifications page)</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Mention badge: sidebar shows separate <strong>@</strong> count when you are mentioned</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Users can only mention people who have access to the current channel</div>
          <div class="cd-rule"><i class="fas fa-times cd-rule-no"></i>No @everyone or @here — only individual mentions</div>
        </div>
      </div>
    </div>

    <!-- 4. Private Message (DM) Logic -->
    <div class="cd-section">
      <h3 class="cd-heading"><i class="fas fa-lock mr-2"></i>Private Message Logic</h3>
      <div class="cd-logic-card">
        <div class="cd-logic-description">
          Private messages are scoped within a channel and visible only to the sender and moderators. They are NOT separate DM channels — they exist inline in the channel chat.
        </div>

        <div class="cd-chat-preview">
          <!-- Public message for context -->
          <div class="cd-msg">
            <div class="cd-msg-avatar user-red">UC</div>
            <div class="cd-msg-body">
              <div class="cd-msg-header">
                <span class="cd-msg-name">User_Carol</span>
                <span class="cd-msg-ts">Today at 10:30 AM</span>
              </div>
              <div class="cd-msg-text">Just submitted my second attempt on task #18.</div>
            </div>
          </div>
          <!-- Private message from mod to user -->
          <div class="cd-msg private">
            <div class="cd-msg-avatar mod-purple">MS</div>
            <div class="cd-msg-body">
              <div class="cd-msg-header">
                <span class="cd-msg-name mod">Mod_Sarah</span>
                <span class="cd-label mod">MOD</span>
                <span class="cd-label private"><i class="fas fa-lock mr-1"></i>Private</span>
                <span class="cd-msg-ts">Today at 10:35 AM</span>
              </div>
              <div class="cd-msg-text">Carol, your first attempt had some issues with the intro timing. The second one looks much better — I'll approve it shortly.</div>
              <div class="cd-msg-note"><i class="fas fa-eye mr-1"></i>Visible to: User_Carol, Moderators</div>
            </div>
          </div>
          <!-- Private reply from user -->
          <div class="cd-msg private">
            <div class="cd-msg-avatar user-red">UC</div>
            <div class="cd-msg-body">
              <div class="cd-reply-ref">
                <i class="fas fa-reply cd-reply-icon"></i>
                <span class="cd-reply-author mod">Mod_Sarah</span>
                <span class="cd-reply-preview">Carol, your first attempt had some issues…</span>
              </div>
              <div class="cd-msg-header">
                <span class="cd-msg-name">User_Carol</span>
                <span class="cd-label private"><i class="fas fa-lock mr-1"></i>Private</span>
                <span class="cd-msg-ts">Today at 10:37 AM</span>
              </div>
              <div class="cd-msg-text">Thanks Sarah! I re-timed the intro. Let me know if anything else needs fixing.</div>
              <div class="cd-msg-note"><i class="fas fa-eye mr-1"></i>Visible to: User_Carol, Moderators</div>
            </div>
          </div>
        </div>

        <div class="cd-rules">
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Private messages live inside the channel — not a separate DM system</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Only the target user + all channel mods can see the private message</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Private messages are visually distinguished with a left-border + lock icon</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Users can initiate a private reply to a mod from the message hover toolbar</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Mods can initiate private messages to any user in the channel</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Private conversation continues inline (not threaded) with the same visibility scope</div>
          <div class="cd-rule"><i class="fas fa-times cd-rule-no"></i>No user-to-user private messages — only user ↔ mod</div>
          <div class="cd-rule"><i class="fas fa-times cd-rule-no"></i>No separate DM/inbox — all private chat happens within a channel</div>
        </div>
      </div>
    </div>

    <!-- 5. Scrolling Logic -->
    <div class="cd-section">
      <h3 class="cd-heading"><i class="fas fa-arrows-alt-v mr-2"></i>Scrolling Logic</h3>
      <div class="cd-logic-card">
        <div class="cd-logic-description">
          The chat viewport defaults to the bottom (latest messages). Scrolling behavior manages history loading, new message arrival, and unread anchoring.
        </div>

        <div class="cd-scroll-diagram">
          <div class="cd-scroll-viewport">
            <div class="cd-scroll-label top">↑ Older messages (lazy-loaded)</div>
            <div class="cd-scroll-zone history">
              <div class="cd-scroll-msg dim">Message from 2 days ago…</div>
              <div class="cd-scroll-msg dim">Message from yesterday…</div>
            </div>
            <div class="cd-unread-divider"><span>NEW MESSAGES</span></div>
            <div class="cd-scroll-zone current">
              <div class="cd-scroll-msg">First unread message</div>
              <div class="cd-scroll-msg">Second message…</div>
              <div class="cd-scroll-msg highlight">Latest message (viewport bottom)</div>
            </div>
            <div class="cd-scroll-label bottom">↓ Default position: bottom</div>
          </div>

          <!-- Jump to bottom bar -->
          <div class="cd-jump-bar">
            <i class="fas fa-arrow-down mr-2"></i>You're viewing older messages — <strong>Jump to latest</strong>
            <span class="cd-jump-badge">5 new</span>
          </div>
        </div>

        <div class="cd-rules">
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i><strong>Default position:</strong> Chat opens scrolled to the bottom (latest messages)</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i><strong>Scroll to unread:</strong> If channel has unread messages, auto-scroll to first unread message with the "NEW MESSAGES" divider</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i><strong>Scroll up:</strong> Triggers lazy-load of older messages (pagination via cursor / <code>before</code> param)</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i><strong>Loading indicator:</strong> Spinner shown at top while fetching older messages</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i><strong>New message while scrolled up:</strong> "Jump to latest" bar appears at bottom with count of new messages</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i><strong>Auto-scroll:</strong> If user is at the bottom, new incoming messages auto-scroll the view down</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i><strong>Scroll position preserved:</strong> Navigating away and back restores last scroll position (within session)</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i><strong>Initial load:</strong> Fetch the latest N messages (e.g. 50) on channel open; older messages loaded on demand</div>
        </div>
      </div>
    </div>

    <!-- 6. Scroll to Last Unread -->
    <div class="cd-section">
      <h3 class="cd-heading"><i class="fas fa-bookmark mr-2"></i>Scroll to Last Unread Message</h3>
      <div class="cd-logic-card">
        <div class="cd-logic-description">
          When entering a channel with unread messages, the viewport scrolls to the first unread message rather than the absolute bottom.
        </div>

        <div class="cd-flow-steps">
          <div class="cd-flow-step">
            <div class="cd-flow-num">1</div>
            <div class="cd-flow-content">
              <strong>User opens channel</strong> → Client sends <code>GET /channels/:id/messages?around=last_read_message_id</code>
            </div>
          </div>
          <div class="cd-flow-step">
            <div class="cd-flow-num">2</div>
            <div class="cd-flow-content">
              <strong>Server returns messages around the last-read marker</strong> → Both older and newer messages are included in the response
            </div>
          </div>
          <div class="cd-flow-step">
            <div class="cd-flow-num">3</div>
            <div class="cd-flow-content">
              <strong>Client renders &amp; scrolls</strong> → Viewport positions at the "NEW MESSAGES" divider
            </div>
          </div>
          <div class="cd-flow-step">
            <div class="cd-flow-num">4</div>
            <div class="cd-flow-content">
              <strong>User scrolls to bottom</strong> → All messages marked as read, badge cleared
            </div>
          </div>
        </div>

        <div class="cd-rules">
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>If unread count > 50, only load around the marker; user can scroll down to reach the bottom</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>If unread count is small (< 50), all unread messages fit in one fetch</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>"Mark as read" is triggered when the user scrolls the newest message into the viewport</div>
        </div>
      </div>
    </div>

    <!-- 7. Ban Logic -->
    <div class="cd-section">
      <h3 class="cd-heading"><i class="fas fa-ban mr-2"></i>Ban Logic</h3>
      <div class="cd-logic-card">
        <div class="cd-logic-description">
          Moderators can ban users from individual channels. Banning restricts the user from sending messages or interacting in that channel.
        </div>

        <div class="cd-chat-preview">
          <!-- Ban action from hover toolbar -->
          <div class="cd-msg">
            <div class="cd-msg-avatar user-green">UT</div>
            <div class="cd-msg-body">
              <div class="cd-msg-header">
                <span class="cd-msg-name">User_Troll</span>
                <span class="cd-msg-ts">Today at 2:15 PM</span>
              </div>
              <div class="cd-msg-text">This is a spammy message that violates community guidelines...</div>
            </div>
            <div class="cd-hover-toolbar visible">
              <button title="Reply"><i class="fas fa-reply"></i></button>
              <button title="React"><i class="fas fa-smile"></i></button>
              <button title="Delete" class="danger"><i class="fas fa-trash"></i></button>
              <button title="Ban User" class="danger"><i class="fas fa-ban"></i></button>
            </div>
          </div>

          <!-- Ban confirmation dialog -->
          <div class="cd-dialog-preview">
            <div class="cd-dialog">
              <div class="cd-dialog-header danger">
                <i class="fas fa-ban mr-2"></i>Ban User from Channel
              </div>
              <div class="cd-dialog-body">
                <div class="cd-dialog-row">
                  <span class="cd-dialog-label">User:</span>
                  <span>User_Troll</span>
                </div>
                <div class="cd-dialog-row">
                  <span class="cd-dialog-label">Channel:</span>
                  <span>#voiceover-basic</span>
                </div>
                <div class="cd-dialog-row">
                  <span class="cd-dialog-label">Reason:</span>
                  <input type="text" class="cd-dialog-input" value="Repeated spam and guideline violations" readonly />
                </div>
                <div class="cd-dialog-row">
                  <span class="cd-dialog-label">Also delete messages:</span>
                  <span class="cd-toggle on"><i class="fas fa-toggle-on"></i> Last 24h</span>
                </div>
              </div>
              <div class="cd-dialog-actions">
                <button class="cd-btn secondary">Cancel</button>
                <button class="cd-btn danger">Ban User</button>
              </div>
            </div>
          </div>
        </div>

        <div class="cd-rules">
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Only mods/supermods/admins can ban users from a channel</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Ban is per-channel, not platform-wide (platform ban is separate admin action)</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Banned user sees the channel as read-only with a banner: <em>"You have been banned from this channel"</em></div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Mod can optionally delete recent messages (last 1h / 24h / 7d / all) from the banned user</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Ban reason is logged and visible to other mods</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Banned users can still view the channel history but cannot send, react, or interact</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Mods can unban users from channel settings</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Ban triggers a system message in the channel: <em>"User_Troll was banned by Mod_Sarah"</em> (visible to mods only)</div>
        </div>
      </div>
    </div>

    <!-- 8. Reaction Logic -->
    <div class="cd-section">
      <h3 class="cd-heading"><i class="fas fa-smile mr-2"></i>Reaction Logic</h3>
      <div class="cd-logic-card">
        <div class="cd-logic-description">
          Users can add emoji reactions to messages. Reactions are aggregated — clicking an existing reaction toggles your vote.
        </div>

        <div class="cd-chat-preview">
          <div class="cd-msg">
            <div class="cd-msg-avatar mod-purple">MS</div>
            <div class="cd-msg-body">
              <div class="cd-msg-header">
                <span class="cd-msg-name mod">Mod_Sarah</span>
                <span class="cd-label mod">MOD</span>
                <span class="cd-msg-ts">Today at 11:00 AM</span>
              </div>
              <div class="cd-msg-text">Great news — we've increased the bounty for voiceover-pro tasks by 20%!</div>
              <div class="cd-msg-reactions">
                <span class="cd-reaction reacted">🎉 12</span>
                <span class="cd-reaction">🔥 8</span>
                <span class="cd-reaction reacted">❤️ 5</span>
                <span class="cd-reaction">👏 3</span>
                <span class="cd-reaction-add" title="Add Reaction"><i class="fas fa-plus"></i></span>
              </div>
            </div>
          </div>
        </div>

        <div class="cd-rules">
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Click the smiley icon on hover toolbar or the ➕ button on existing reactions to add a reaction</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Identical emoji reactions are aggregated with a count</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Your own reactions are highlighted (blue border)</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Clicking your own reaction removes it (toggle behavior)</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Hovering a reaction shows a tooltip with the list of users who reacted</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Max unique emoji per message: 20</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Banned users cannot add reactions</div>
          <div class="cd-rule"><i class="fas fa-times cd-rule-no"></i>No custom emoji upload — standard Unicode emoji only</div>
        </div>
      </div>
    </div>

    <!-- 9. Emoji Logic -->
    <div class="cd-section">
      <h3 class="cd-heading"><i class="fas fa-grin mr-2"></i>Emoji Logic</h3>
      <div class="cd-logic-card">
        <div class="cd-logic-description">
          Emoji can be inserted into messages via an emoji picker or typed using shortcodes (e.g., <code>:thumbsup:</code>).
        </div>

        <div class="cd-emoji-picker-demo">
          <div class="cd-emoji-picker">
            <div class="cd-emoji-search">
              <i class="fas fa-search"></i>
              <input type="text" placeholder="Search emoji…" readonly />
            </div>
            <div class="cd-emoji-categories">
              <span class="active">😊</span>
              <span>🐱</span>
              <span>🍕</span>
              <span>⚽</span>
              <span>🚗</span>
              <span>💡</span>
              <span>🏁</span>
            </div>
            <div class="cd-emoji-grid">
              <span>😀</span><span>😂</span><span>🥰</span><span>😎</span><span>🤔</span><span>👍</span>
              <span>👎</span><span>❤️</span><span>🔥</span><span>✅</span><span>🎉</span><span>⭐</span>
              <span>💪</span><span>🙏</span><span>👋</span><span>🎯</span><span>📝</span><span>🎵</span>
            </div>
          </div>
        </div>

        <div class="cd-rules">
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Emoji picker opens via smiley icon in the compose toolbar</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Search filters emoji by name/keyword</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Category tabs for quick browsing (Smileys, Animals, Food, etc.)</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Frequently used emoji shown at top</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Shortcode autocomplete: typing <code>:</code> triggers inline search (e.g., <code>:thu</code> → <code>:thumbsup: 👍</code>)</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Emoji render at standard size inline; a message containing only 1–3 emoji renders them larger (jumbo emoji)</div>
          <div class="cd-rule"><i class="fas fa-times cd-rule-no"></i>No custom emoji or sticker packs</div>
        </div>
      </div>
    </div>

    <!-- 10. Send Image Logic -->
    <div class="cd-section">
      <h3 class="cd-heading"><i class="fas fa-image mr-2"></i>Send Image Logic</h3>
      <div class="cd-logic-card">
        <div class="cd-logic-description">
          Users can attach images to messages. Images are displayed inline with a thumbnail preview and can be expanded in a lightbox.
        </div>

        <div class="cd-chat-preview">
          <!-- Compose bar with attachment -->
          <div class="cd-compose-bar-demo">
            <div class="cd-compose-attachments">
              <div class="cd-attach-thumb">
                <div class="cd-thumb-placeholder"><i class="fas fa-image"></i></div>
                <span class="cd-attach-name">screenshot.png</span>
                <button class="cd-attach-remove"><i class="fas fa-times"></i></button>
              </div>
            </div>
            <div class="cd-compose-row">
              <button class="cd-compose-icon" title="Attach file"><i class="fas fa-plus-circle"></i></button>
              <div class="cd-compose-input">Type a message…</div>
              <button class="cd-compose-icon" title="Emoji"><i class="fas fa-smile"></i></button>
            </div>
          </div>

          <!-- Rendered image message -->
          <div class="cd-msg" style="margin-top:12px;">
            <div class="cd-msg-avatar user-blue">UB</div>
            <div class="cd-msg-body">
              <div class="cd-msg-header">
                <span class="cd-msg-name">User_Bob</span>
                <span class="cd-msg-ts">Today at 3:00 PM</span>
              </div>
              <div class="cd-msg-text">Here's my recording setup for reference:</div>
              <div class="cd-msg-image">
                <div class="cd-image-placeholder">
                  <i class="fas fa-image"></i>
                  <span>screenshot.png — 1200×800</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="cd-rules">
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Attach via ➕ button in compose bar, or paste from clipboard, or drag-and-drop</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Supported formats: JPEG, PNG, GIF, WebP</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Max file size: 10 MB per image</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Images are displayed as inline thumbnails (max 400px wide, aspect ratio preserved)</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Clicking an image opens a full-resolution lightbox overlay</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Upload shows a progress bar while uploading</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Multiple images can be attached to a single message (up to 5)</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Image previews show in the compose area before sending — user can remove before send</div>
          <div class="cd-rule"><i class="fas fa-times cd-rule-no"></i>No video, audio, or document file attachments in chat (task submissions use the task upload system)</div>
        </div>
      </div>
    </div>

    <!-- 11. Network Disconnected / Server Error Logic -->
    <div class="cd-section">
      <h3 class="cd-heading"><i class="fas fa-exclamation-triangle mr-2"></i>Network Disconnected / Server Error</h3>
      <div class="cd-logic-card">
        <div class="cd-logic-description">
          The chat client handles connectivity issues gracefully with clear user feedback and automatic recovery.
        </div>

        <!-- Disconnected banner -->
        <div class="cd-error-banners">
          <div class="cd-error-banner warning">
            <i class="fas fa-wifi mr-2"></i>
            <span>Connection lost. Attempting to reconnect…</span>
            <div class="cd-reconnect-dots">
              <span class="dot"></span><span class="dot"></span><span class="dot"></span>
            </div>
          </div>
          <div class="cd-error-banner danger">
            <i class="fas fa-exclamation-circle mr-2"></i>
            <span>Unable to connect to the server. <a href="#">Retry now</a></span>
          </div>
          <div class="cd-error-banner success">
            <i class="fas fa-check-circle mr-2"></i>
            <span>Connection restored. Syncing messages…</span>
          </div>
        </div>

        <!-- Failed message -->
        <div class="cd-chat-preview" style="margin-top:12px;">
          <div class="cd-msg failed">
            <div class="cd-msg-avatar user-blue">UB</div>
            <div class="cd-msg-body">
              <div class="cd-msg-header">
                <span class="cd-msg-name">User_Bob</span>
                <span class="cd-msg-ts failed"><i class="fas fa-exclamation-triangle mr-1"></i>Failed to send</span>
              </div>
              <div class="cd-msg-text">This message couldn't be delivered.</div>
              <div class="cd-msg-fail-actions">
                <button class="cd-retry-btn"><i class="fas fa-redo mr-1"></i>Retry</button>
                <button class="cd-delete-btn"><i class="fas fa-trash mr-1"></i>Delete</button>
              </div>
            </div>
          </div>
        </div>

        <div class="cd-rules">
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i><strong>WebSocket disconnect:</strong> Yellow banner with reconnect animation; auto-retry with exponential backoff (1s, 2s, 4s, 8s…)</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i><strong>Reconnect success:</strong> Green banner briefly; client fetches missed messages since last known message ID</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i><strong>Prolonged disconnect (>30s):</strong> Red banner with manual "Retry" button</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i><strong>Message send failure:</strong> Message appears with red status and Retry / Delete options</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i><strong>Optimistic sending:</strong> Messages appear immediately in chat (gray/pending state), confirmed once server acknowledges</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i><strong>Server error (5xx):</strong> Toast notification with error details; non-blocking — user can continue viewing existing messages</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i><strong>Rate limiting (429):</strong> Compose bar temporarily disabled with cooldown timer</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i><strong>Offline queue:</strong> Messages composed while disconnected are queued and sent in order upon reconnection</div>
        </div>
      </div>
    </div>

    <!-- 12. Message Deletion Logic -->
    <div class="cd-section">
      <h3 class="cd-heading"><i class="fas fa-trash mr-2"></i>Message Deletion</h3>
      <div class="cd-logic-card">
        <div class="cd-logic-description">
          Users can delete their own messages. Moderators can delete any message in channels they moderate.
        </div>
        <div class="cd-rules">
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Users can delete their own messages at any time</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Mods can delete any message in their channels</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Deletion requires a confirmation dialog</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Deleted messages show <em>"This message was deleted"</em> placeholder briefly, then disappear</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Replies referencing a deleted message show <em>"Original message was deleted"</em></div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Mod deletions are logged in the mod audit log</div>
          <div class="cd-rule"><i class="fas fa-times cd-rule-no"></i>No edit message — only delete and resend</div>
        </div>
      </div>
    </div>

    <!-- 13. Report Logic -->
    <div class="cd-section">
      <h3 class="cd-heading"><i class="fas fa-flag mr-2"></i>Report Message</h3>
      <div class="cd-logic-card">
        <div class="cd-logic-description">
          Users can report messages that violate guidelines. Reports are queued for moderator review.
        </div>
        <div class="cd-rules">
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Report option available in the message "More" menu (...)</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Report reasons: Spam, Harassment, Inappropriate content, Other (free text)</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>User receives confirmation: <em>"Report submitted. A moderator will review this."</em></div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Mods see reported messages in a dedicated mod queue with context</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Mod actions on report: Dismiss, Delete message, Warn user, Ban user</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Duplicate reports on the same message are merged (count incremented)</div>
        </div>
      </div>
    </div>

    <!-- 14. Message Hover Toolbar -->
    <div class="cd-section">
      <h3 class="cd-heading"><i class="fas fa-mouse-pointer mr-2"></i>Message Hover Toolbar</h3>
      <div class="cd-logic-card">
        <div class="cd-logic-description">
          Hovering over a message reveals a contextual action toolbar. Available actions depend on the user's role and message ownership.
        </div>

        <div class="cd-toolbar-comparison">
          <div class="cd-toolbar-col">
            <div class="cd-toolbar-label">Normal User (own message)</div>
            <div class="cd-hover-toolbar visible">
              <button title="Reply"><i class="fas fa-reply"></i></button>
              <button title="React"><i class="fas fa-smile"></i></button>
              <button title="Delete" class="danger"><i class="fas fa-trash"></i></button>
            </div>
          </div>
          <div class="cd-toolbar-col">
            <div class="cd-toolbar-label">Normal User (other's message)</div>
            <div class="cd-hover-toolbar visible">
              <button title="Reply"><i class="fas fa-reply"></i></button>
              <button title="React"><i class="fas fa-smile"></i></button>
              <button title="Report"><i class="fas fa-flag"></i></button>
            </div>
          </div>
          <div class="cd-toolbar-col">
            <div class="cd-toolbar-label">Moderator (any message)</div>
            <div class="cd-hover-toolbar visible">
              <button title="Reply"><i class="fas fa-reply"></i></button>
              <button title="React"><i class="fas fa-smile"></i></button>
              <button title="Private Msg"><i class="fas fa-lock"></i></button>
              <button title="Delete" class="danger"><i class="fas fa-trash"></i></button>
              <button title="Ban" class="danger"><i class="fas fa-ban"></i></button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 15. Compose Bar -->
    <div class="cd-section">
      <h3 class="cd-heading"><i class="fas fa-keyboard mr-2"></i>Compose Bar</h3>
      <div class="cd-logic-card">
        <div class="cd-logic-description">
          The message compose bar at the bottom of the chat. Supports text input, emoji, image attachments, and reply mode.
        </div>

        <div class="cd-compose-bar-demo full">
          <div class="cd-compose-reply-banner">
            <i class="fas fa-reply mr-2"></i>Replying to <strong>Mod_Sarah</strong>
            <button class="cd-compose-reply-close"><i class="fas fa-times"></i></button>
          </div>
          <div class="cd-compose-row">
            <button class="cd-compose-icon" title="Attach file"><i class="fas fa-plus-circle"></i></button>
            <div class="cd-compose-input">Message #voiceover-basic</div>
            <button class="cd-compose-icon" title="Emoji"><i class="fas fa-smile"></i></button>
          </div>
        </div>

        <div class="cd-rules">
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Placeholder text: <code>Message #channel-name</code></div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Enter to send, Shift+Enter for new line</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Reply mode: banner above compose shows who you're replying to, with close button</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>➕ button for image attachments</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Smiley button opens emoji picker</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Max message length: 2000 characters</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Empty messages cannot be sent (button disabled)</div>
          <div class="cd-rule"><i class="fas fa-check cd-rule-ok"></i>Banned users see a disabled compose bar: <em>"You are banned from this channel"</em></div>
        </div>
      </div>
    </div>

    <!-- Excluded Features Notice -->
    <div class="cd-section">
      <h3 class="cd-heading"><i class="fas fa-info-circle mr-2"></i>Excluded from V1</h3>
      <div class="cd-excluded-grid">
        <div class="cd-excluded-item"><i class="fas fa-microphone"></i><span>Voice Channels</span></div>
        <div class="cd-excluded-item"><i class="fas fa-circle"></i><span>Presence / Online Status</span></div>
        <div class="cd-excluded-item"><i class="fas fa-keyboard"></i><span>Typing Indicator</span></div>
        <div class="cd-excluded-item"><i class="fas fa-check-double"></i><span>Seen By / Read Receipts</span></div>
        <div class="cd-excluded-item"><i class="fas fa-calendar"></i><span>Scheduled Messages</span></div>
        <div class="cd-excluded-item"><i class="fas fa-thumbtack"></i><span>Pinning</span></div>
        <div class="cd-excluded-item"><i class="fas fa-project-diagram"></i><span>Thread Creation</span></div>
        <div class="cd-excluded-item"><i class="fas fa-robot"></i><span>Auto-moderation</span></div>
        <div class="cd-excluded-item"><i class="fas fa-user-slash"></i><span>Shadow Banning</span></div>
        <div class="cd-excluded-item"><i class="fas fa-sticky-note"></i><span>Stickers</span></div>
        <div class="cd-excluded-item"><i class="fas fa-code"></i><span>Codeblock / Markdown / Spoilers</span></div>
        <div class="cd-excluded-item"><i class="fas fa-search"></i><span>Search</span></div>
        <div class="cd-excluded-item"><i class="fas fa-users"></i><span>Who-is-in-the-group</span></div>
      </div>
    </div>
  </SectionCard>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import SectionCard from '../components/ui/SectionCard.vue'
import { useLocalization } from '../composables/useLocalization'

const { getChannelName, initLanguage } = useLocalization()

// Initialize language on component mount
onMounted(() => {
  initLanguage()
})
</script>

<style scoped>
.cd-section {
  margin-bottom: 28px;
}
.cd-section:last-child {
  margin-bottom: 0;
}
.cd-heading {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 12px;
  color: #f2f3f5;
  display: flex;
  align-items: center;
}
.cd-unread-dot {
  font-size: 8px;
  color: #ed4245;
}

/* ===== Logic Card ===== */
.cd-logic-card {
  background: #1e1f22;
  border: 1px solid #3f4147;
  border-radius: 10px;
  padding: 18px 20px;
}
.cd-logic-description {
  color: #b5bac1;
  font-size: 13px;
  line-height: 1.5;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid #2b2d31;
}

/* ===== Rules ===== */
.cd-rules {
  margin-top: 14px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding-top: 12px;
  border-top: 1px solid #2b2d31;
}
.cd-rule {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 12px;
  color: #b5bac1;
  line-height: 1.5;
}
.cd-rule code {
  background: rgba(88,101,242,0.15);
  color: #818cf8;
  padding: 1px 5px;
  border-radius: 3px;
  font-size: 11px;
}
.cd-rule-ok {
  color: #57f287;
  font-size: 10px;
  margin-top: 3px;
  flex-shrink: 0;
}
.cd-rule-no {
  color: #ed4245;
  font-size: 10px;
  margin-top: 3px;
  flex-shrink: 0;
}

/* ===== Sidebar Preview ===== */
.cd-sidebar-preview {
  background: #2b2d31;
  border-radius: 8px;
  padding: 12px 8px;
  max-width: 280px;
  border: 1px solid #1e1f22;
}
.cd-category {
  margin-bottom: 8px;
}
.cd-category:last-child {
  margin-bottom: 0;
}
.cd-category-header {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.02em;
  color: #949ba4;
  padding: 4px 8px 4px;
  display: flex;
  align-items: center;
  cursor: pointer;
}
.cd-category-header:hover {
  color: #dbdee1;
}
.cd-chevron {
  font-size: 10px;
  margin-right: 4px;
}
.cd-channel {
  display: flex;
  align-items: center;
  padding: 5px 12px;
  border-radius: 4px;
  font-size: 14px;
  color: #949ba4;
  cursor: pointer;
  margin: 1px 0;
}
.cd-channel:hover {
  background: #35373c;
  color: #dbdee1;
}
.cd-channel.active {
  background: #404249;
  color: #f2f3f5;
}
.cd-channel.locked {
  cursor: not-allowed;
  opacity: 0.5;
}
.cd-channel.unread-bold {
  color: #f2f3f5;
  font-weight: 600;
}
.cd-ch-icon {
  font-size: 14px;
  margin-right: 8px;
  width: 16px;
  text-align: center;
  opacity: 0.7;
}
.cd-badge {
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
.cd-locked-name {
  opacity: 0.5;
}

/* ===== Chat Preview ===== */
.cd-chat-preview {
  background: #313338;
  border-radius: 8px;
  padding: 12px;
  border: 1px solid #1e1f22;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.cd-msg {
  display: flex;
  padding: 6px 4px;
  gap: 12px;
  border-radius: 4px;
  position: relative;
}
.cd-msg:hover {
  background: rgba(255,255,255,0.02);
}
.cd-msg.system {
  padding: 4px;
}
.cd-msg.private {
  background: rgba(88, 101, 242, 0.06);
  border-left: 3px solid #5865f2;
  padding-left: 8px;
}
.cd-msg.mention-highlight {
  background: rgba(250, 166, 26, 0.06);
  border-left: 3px solid #faa61a;
  padding-left: 8px;
}
.cd-msg.self-mentioned {
  background: rgba(250, 166, 26, 0.1);
}
.cd-msg.failed {
  opacity: 0.7;
}
.cd-msg-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 12px;
  font-weight: 700;
  flex-shrink: 0;
}
.cd-msg-avatar.system-icon {
  background: #5865f2;
  font-size: 14px;
}
.cd-msg-avatar.mod-purple { background: #9b59b6; }
.cd-msg-avatar.user-blue { background: #3498db; }
.cd-msg-avatar.user-red { background: #e74c3c; }
.cd-msg-avatar.user-green { background: #2ecc71; }

.cd-msg-body {
  flex: 1;
  min-width: 0;
}
.cd-msg-header {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 2px;
  flex-wrap: wrap;
}
.cd-msg-name {
  color: #f2f3f5;
  font-weight: 600;
  font-size: 13px;
}
.cd-msg-name.mod { color: #9b59b6; }
.cd-msg-ts {
  color: #949ba4;
  font-size: 10px;
}
.cd-msg-ts.failed {
  color: #ed4245;
}
.cd-msg-text {
  color: #dbdee1;
  font-size: 13px;
  line-height: 1.4;
}
.cd-msg-text strong {
  color: #f2f3f5;
}
.cd-msg-system-text {
  color: #949ba4;
  font-size: 13px;
  line-height: 1.4;
}
.cd-msg-system-text strong {
  color: #f2f3f5;
}
.cd-msg-time {
  color: #72767d;
  font-size: 10px;
  margin-top: 2px;
}
.cd-msg-note {
  font-size: 10px;
  color: #72767d;
  margin-top: 4px;
  padding: 3px 6px;
  background: rgba(114, 118, 125, 0.1);
  border-radius: 4px;
  display: inline-flex;
  align-items: center;
  gap: 2px;
}
.cd-msg-note a {
  color: #5865f2;
  text-decoration: none;
  font-weight: 600;
}
.cd-msg-note a:hover {
  text-decoration: underline;
}

.cd-label {
  font-size: 9px;
  font-weight: 700;
  padding: 1px 5px;
  border-radius: 3px;
  text-transform: uppercase;
}
.cd-label.system { background: #5865f2; color: white; }
.cd-label.mod { background: #9b59b6; color: white; }
.cd-label.creator { background: #3498db; color: white; }
.cd-label.automated { background: rgba(148, 155, 164, 0.15); color: #949ba4; }
.cd-label.private { background: rgba(88, 101, 242, 0.15); color: #5865f2; font-size: 10px; }

/* ===== Reactions ===== */
.cd-msg-reactions {
  display: flex;
  gap: 6px;
  margin-top: 4px;
  flex-wrap: wrap;
  align-items: center;
}
.cd-reaction {
  background: #2b2d31;
  border: 1px solid #3f4147;
  padding: 2px 8px;
  border-radius: 8px;
  font-size: 11px;
  color: #dbdee1;
  cursor: pointer;
}
.cd-reaction:hover {
  border-color: #5865f2;
}
.cd-reaction.reacted {
  border-color: #5865f2;
  background: rgba(88, 101, 242, 0.1);
}
.cd-reaction-add {
  width: 24px;
  height: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #2b2d31;
  border: 1px dashed #3f4147;
  border-radius: 8px;
  font-size: 10px;
  color: #72767d;
  cursor: pointer;
}
.cd-reaction-add:hover {
  border-color: #5865f2;
  color: #5865f2;
}

/* ===== Hover toolbar ===== */
.cd-hover-toolbar {
  position: relative;
  top: auto;
  right: auto;
  display: none;
  background: #2b2d31;
  border: 1px solid #3f4147;
  border-radius: 6px;
  padding: 2px;
  gap: 2px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.3);
}
.cd-hover-toolbar.visible {
  display: flex;
}
.cd-hover-toolbar button {
  background: none;
  border: none;
  color: #b5bac1;
  font-size: 13px;
  padding: 4px 7px;
  border-radius: 4px;
  cursor: pointer;
}
.cd-hover-toolbar button:hover {
  background: #383a40;
  color: #f2f3f5;
}
.cd-hover-toolbar button.danger {
  color: #ed4245;
}
.cd-hover-toolbar button.danger:hover {
  background: rgba(237, 66, 69, 0.15);
}

/* ===== Reply Reference ===== */
.cd-reply-ref {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  color: #72767d;
  margin-bottom: 4px;
  padding: 2px 0;
  cursor: pointer;
}
.cd-reply-ref:hover {
  color: #b5bac1;
}
.cd-reply-icon {
  font-size: 10px;
  color: #5865f2;
}
.cd-reply-author {
  font-weight: 600;
  color: #b5bac1;
}
.cd-reply-author.mod {
  color: #9b59b6;
}
.cd-reply-preview {
  color: #72767d;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 300px;
}

/* ===== Unread Divider ===== */
.cd-unread-divider {
  display: flex;
  align-items: center;
  margin: 8px 0;
  gap: 8px;
}
.cd-unread-divider::before,
.cd-unread-divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: #ed4245;
}
.cd-unread-divider span {
  font-size: 10px;
  font-weight: 700;
  color: #ed4245;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  white-space: nowrap;
}

/* ===== @Mention ===== */
.cd-at-mention {
  background: rgba(88, 101, 242, 0.2);
  color: #818cf8;
  padding: 0 3px;
  border-radius: 3px;
  font-weight: 600;
  cursor: pointer;
}
.cd-at-mention:hover {
  background: rgba(88, 101, 242, 0.4);
}
.cd-mention-highlight {
  background: rgba(250, 166, 26, 0.15);
  color: #faa61a;
  padding: 0 2px;
  border-radius: 3px;
}

/* ===== Mention Autocomplete Popup ===== */
.cd-compose-area {
  background: #313338;
  border-radius: 8px;
  padding: 10px 12px;
  border: 1px solid #3f4147;
  position: relative;
  margin-bottom: 8px;
}
.cd-compose-text {
  color: #dbdee1;
  font-size: 13px;
}
.cd-mention-popup {
  background: #2b2d31;
  border: 1px solid #3f4147;
  border-radius: 8px;
  padding: 6px;
  margin-top: 8px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  max-width: 260px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.4);
}
.cd-mention-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 8px;
  border-radius: 4px;
  cursor: pointer;
}
.cd-mention-item.active {
  background: #5865f2;
}
.cd-mention-name {
  color: #f2f3f5;
  font-size: 13px;
  font-weight: 600;
}
.cd-mention-role {
  font-size: 9px;
  font-weight: 700;
  background: rgba(155, 89, 182, 0.3);
  color: #a78bfa;
  padding: 1px 5px;
  border-radius: 3px;
  margin-left: auto;
}

/* ===== Scroll Diagram ===== */
.cd-scroll-diagram {
  background: #313338;
  border: 1px solid #1e1f22;
  border-radius: 8px;
  padding: 16px;
}
.cd-scroll-viewport {
  border: 2px dashed #3f4147;
  border-radius: 8px;
  padding: 12px;
}
.cd-scroll-label {
  font-size: 10px;
  color: #72767d;
  text-align: center;
  padding: 4px 0;
}
.cd-scroll-label.top { margin-bottom: 8px; }
.cd-scroll-label.bottom { margin-top: 8px; }
.cd-scroll-zone {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 6px 0;
}
.cd-scroll-msg {
  background: #2b2d31;
  padding: 6px 12px;
  border-radius: 4px;
  font-size: 12px;
  color: #b5bac1;
}
.cd-scroll-msg.dim {
  opacity: 0.4;
}
.cd-scroll-msg.highlight {
  border-left: 3px solid #5865f2;
  color: #f2f3f5;
  background: rgba(88, 101, 242, 0.08);
}

/* ===== Jump Bar ===== */
.cd-jump-bar {
  background: #5865f2;
  color: white;
  font-size: 12px;
  font-weight: 600;
  padding: 8px 16px;
  border-radius: 6px;
  margin-top: 12px;
  display: flex;
  align-items: center;
  cursor: pointer;
}
.cd-jump-bar:hover {
  background: #4752c4;
}
.cd-jump-badge {
  margin-left: auto;
  background: rgba(255,255,255,0.2);
  padding: 2px 8px;
  border-radius: 10px;
  font-size: 11px;
}

/* ===== Flow Steps ===== */
.cd-flow-steps {
  display: flex;
  flex-direction: column;
  gap: 0;
}
.cd-flow-step {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 12px 0;
  border-left: 2px solid #3f4147;
  margin-left: 14px;
  padding-left: 20px;
  position: relative;
}
.cd-flow-step:last-child {
  border-left-color: transparent;
}
.cd-flow-num {
  position: absolute;
  left: -14px;
  width: 26px;
  height: 26px;
  background: #5865f2;
  color: white;
  font-size: 12px;
  font-weight: 700;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}
.cd-flow-content {
  font-size: 13px;
  color: #b5bac1;
  line-height: 1.5;
}
.cd-flow-content strong {
  color: #f2f3f5;
}
.cd-flow-content code {
  background: rgba(88,101,242,0.15);
  color: #818cf8;
  padding: 1px 5px;
  border-radius: 3px;
  font-size: 11px;
}

/* ===== Ban Dialog ===== */
.cd-dialog-preview {
  margin-top: 12px;
  display: flex;
  justify-content: center;
}
.cd-dialog {
  background: #313338;
  border: 1px solid #3f4147;
  border-radius: 10px;
  width: 380px;
  box-shadow: 0 8px 32px rgba(0,0,0,0.5);
  overflow: hidden;
}
.cd-dialog-header {
  padding: 14px 18px;
  font-size: 14px;
  font-weight: 700;
  color: #f2f3f5;
  display: flex;
  align-items: center;
}
.cd-dialog-header.danger {
  background: rgba(237, 66, 69, 0.1);
  color: #ed4245;
}
.cd-dialog-body {
  padding: 14px 18px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.cd-dialog-row {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  color: #dbdee1;
}
.cd-dialog-label {
  color: #949ba4;
  font-size: 12px;
  min-width: 120px;
  font-weight: 600;
}
.cd-dialog-input {
  flex: 1;
  background: #1e1f22;
  border: 1px solid #3f4147;
  border-radius: 4px;
  padding: 6px 10px;
  color: #dbdee1;
  font-size: 12px;
}
.cd-toggle {
  font-size: 13px;
  color: #57f287;
}
.cd-toggle.on i {
  color: #57f287;
}
.cd-dialog-actions {
  padding: 12px 18px;
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  background: #2b2d31;
}
.cd-btn {
  padding: 8px 18px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 600;
  border: none;
  cursor: pointer;
}
.cd-btn.secondary {
  background: #4e5058;
  color: #dbdee1;
}
.cd-btn.secondary:hover {
  background: #6d6f78;
}
.cd-btn.danger {
  background: #ed4245;
  color: white;
}
.cd-btn.danger:hover {
  background: #c03537;
}

/* ===== Emoji Picker ===== */
.cd-emoji-picker-demo {
  display: flex;
  justify-content: center;
}
.cd-emoji-picker {
  background: #2b2d31;
  border: 1px solid #3f4147;
  border-radius: 10px;
  width: 320px;
  padding: 12px;
  box-shadow: 0 8px 24px rgba(0,0,0,0.4);
}
.cd-emoji-search {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #1e1f22;
  border-radius: 6px;
  padding: 8px 10px;
  margin-bottom: 10px;
  color: #72767d;
}
.cd-emoji-search input {
  background: transparent;
  border: none;
  color: #dbdee1;
  font-size: 13px;
  flex: 1;
  outline: none;
}
.cd-emoji-categories {
  display: flex;
  gap: 4px;
  padding-bottom: 8px;
  border-bottom: 1px solid #3f4147;
  margin-bottom: 10px;
}
.cd-emoji-categories span {
  font-size: 16px;
  padding: 4px 6px;
  border-radius: 4px;
  cursor: pointer;
  opacity: 0.5;
}
.cd-emoji-categories span.active {
  opacity: 1;
  background: rgba(88,101,242,0.15);
}
.cd-emoji-categories span:hover {
  opacity: 1;
}
.cd-emoji-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 4px;
}
.cd-emoji-grid span {
  font-size: 22px;
  text-align: center;
  padding: 4px;
  border-radius: 4px;
  cursor: pointer;
}
.cd-emoji-grid span:hover {
  background: #35373c;
}

/* ===== Compose Bar Demo ===== */
.cd-compose-bar-demo {
  background: #313338;
  border: 1px solid #3f4147;
  border-radius: 8px;
  overflow: hidden;
}
.cd-compose-bar-demo.full {
  margin-top: 0;
}
.cd-compose-attachments {
  padding: 8px 12px;
  border-bottom: 1px solid #3f4147;
}
.cd-attach-thumb {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: #2b2d31;
  border: 1px solid #3f4147;
  border-radius: 6px;
  padding: 6px 10px;
}
.cd-thumb-placeholder {
  width: 40px;
  height: 40px;
  background: #1e1f22;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #72767d;
  font-size: 16px;
}
.cd-attach-name {
  font-size: 12px;
  color: #b5bac1;
}
.cd-attach-remove {
  background: none;
  border: none;
  color: #ed4245;
  cursor: pointer;
  font-size: 11px;
  padding: 2px;
}
.cd-compose-reply-banner {
  display: flex;
  align-items: center;
  padding: 8px 12px;
  background: #2b2d31;
  font-size: 12px;
  color: #b5bac1;
  border-bottom: 1px solid #3f4147;
}
.cd-compose-reply-close {
  margin-left: auto;
  background: none;
  border: none;
  color: #72767d;
  cursor: pointer;
  font-size: 12px;
}
.cd-compose-reply-close:hover {
  color: #dbdee1;
}
.cd-compose-row {
  display: flex;
  align-items: center;
  padding: 8px 12px;
  gap: 8px;
}
.cd-compose-icon {
  background: none;
  border: none;
  color: #b5bac1;
  font-size: 18px;
  cursor: pointer;
  padding: 4px;
}
.cd-compose-icon:hover {
  color: #f2f3f5;
}
.cd-compose-input {
  flex: 1;
  color: #72767d;
  font-size: 13px;
}

/* ===== Image in Message ===== */
.cd-msg-image {
  margin-top: 8px;
}
.cd-image-placeholder {
  width: 300px;
  height: 180px;
  background: #2b2d31;
  border: 1px solid #3f4147;
  border-radius: 6px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: #72767d;
  font-size: 12px;
}
.cd-image-placeholder i {
  font-size: 28px;
  opacity: 0.5;
}

/* ===== Error Banners ===== */
.cd-error-banners {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.cd-error-banner {
  display: flex;
  align-items: center;
  padding: 10px 16px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
}
.cd-error-banner.warning {
  background: rgba(250, 166, 26, 0.1);
  border: 1px solid rgba(250, 166, 26, 0.3);
  color: #faa61a;
}
.cd-error-banner.danger {
  background: rgba(237, 66, 69, 0.1);
  border: 1px solid rgba(237, 66, 69, 0.3);
  color: #ed4245;
}
.cd-error-banner.danger a {
  color: #ed4245;
  font-weight: 700;
  text-decoration: underline;
  margin-left: 2px;
}
.cd-error-banner.success {
  background: rgba(87, 242, 135, 0.1);
  border: 1px solid rgba(87, 242, 135, 0.3);
  color: #57f287;
}
.cd-reconnect-dots {
  display: flex;
  gap: 4px;
  margin-left: 10px;
}
.cd-reconnect-dots .dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #faa61a;
  animation: blink 1.2s infinite;
}
.cd-reconnect-dots .dot:nth-child(2) { animation-delay: 0.2s; }
.cd-reconnect-dots .dot:nth-child(3) { animation-delay: 0.4s; }
@keyframes blink {
  0%, 80%, 100% { opacity: 0.2; }
  40% { opacity: 1; }
}

/* ===== Failed Message Actions ===== */
.cd-msg-fail-actions {
  display: flex;
  gap: 8px;
  margin-top: 6px;
}
.cd-retry-btn, .cd-delete-btn {
  font-size: 11px;
  padding: 3px 10px;
  border-radius: 4px;
  border: none;
  cursor: pointer;
  font-weight: 600;
}
.cd-retry-btn {
  background: rgba(88, 101, 242, 0.15);
  color: #5865f2;
}
.cd-retry-btn:hover {
  background: rgba(88, 101, 242, 0.3);
}
.cd-delete-btn {
  background: rgba(237, 66, 69, 0.15);
  color: #ed4245;
}
.cd-delete-btn:hover {
  background: rgba(237, 66, 69, 0.3);
}

/* ===== Toolbar Comparison ===== */
.cd-toolbar-comparison {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}
@media (max-width: 768px) {
  .cd-toolbar-comparison {
    grid-template-columns: 1fr;
  }
}
.cd-toolbar-col {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}
.cd-toolbar-label {
  font-size: 11px;
  color: #949ba4;
  font-weight: 600;
  text-align: center;
}

/* ===== Excluded Features Grid ===== */
.cd-excluded-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 8px;
}
.cd-excluded-item {
  display: flex;
  align-items: center;
  gap: 10px;
  background: #2b2d31;
  border: 1px solid #3f4147;
  border-radius: 6px;
  padding: 10px 14px;
  font-size: 12px;
  color: #72767d;
}
.cd-excluded-item i {
  font-size: 14px;
  width: 18px;
  text-align: center;
  opacity: 0.5;
}
</style>
