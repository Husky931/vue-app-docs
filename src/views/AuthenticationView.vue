<template>
  <SectionCard>
    <template #title>Authentication Related Pages</template>

    <div class="grid md:grid-cols-2 gap-8">
      <!-- Login -->
      <div>
        <h3 class="text-xl font-semibold mb-4 text-blue-400">Login</h3>
        <div class="bg-[#1e1f22] rounded-lg p-6">
          <div class="bg-[#313338] rounded-lg shadow-md p-6 max-w-sm mx-auto border border-[#3f4147]">
            <div class="text-center mb-6">
              <h4 class="text-lg font-bold text-[#f2f3f5]">Creator Hub</h4>
              <p class="text-sm text-[#949ba4]">Sign in to your account</p>
            </div>
            <div class="space-y-4">
              <div class="flex items-center justify-center">
                <div class="inline-flex items-center bg-[#1e1f22] border border-[#3f4147] rounded-lg p-1">
                  <button
                    class="px-3 py-1 rounded text-xs font-semibold transition"
                    :class="loginMethod === 'email' ? 'bg-[#5865f2] text-white' : 'text-[#949ba4] hover:text-[#f2f3f5]'"
                    @click="loginMethod = 'email'"
                    type="button"
                  >
                    Email
                  </button>
                  <button
                    class="px-3 py-1 rounded text-xs font-semibold transition"
                    :class="loginMethod === 'phone' ? 'bg-[#5865f2] text-white' : 'text-[#949ba4] hover:text-[#f2f3f5]'"
                    @click="loginMethod = 'phone'"
                    type="button"
                  >
                    Phone (中国)
                  </button>
                </div>
              </div>

              <div v-if="loginMethod === 'email'" class="pt-2">
                <div class="text-xs font-semibold text-[#949ba4] uppercase tracking-wider mb-2">Email + Password</div>
                <div>
                  <label class="block text-sm font-medium mb-1 text-[#dbdee1]">Email</label>
                  <input type="email" class="w-full p-2 border border-[#3f4147] bg-[#1e1f22] text-[#f2f3f5] rounded-lg text-sm" placeholder="you@example.com" />
                </div>
                <div>
                  <label class="block text-sm font-medium mb-1 text-[#dbdee1]">Password</label>
                  <input type="password" class="w-full p-2 border border-[#3f4147] bg-[#1e1f22] text-[#f2f3f5] rounded-lg text-sm" placeholder="••••••••" />
                </div>
                <button class="w-full py-2 bg-[#5865f2] text-white rounded-lg hover:bg-[#4752c4] transition text-sm">
                  Sign In
                </button>
              </div>

              <div v-else class="pt-2">
                <div class="text-xs font-semibold text-[#949ba4] uppercase tracking-wider mb-2">Phone + OTP</div>
                <div>
                  <label class="block text-sm font-medium mb-1 text-[#dbdee1]">Phone</label>
                  <input type="tel" class="w-full p-2 border border-[#3f4147] bg-[#1e1f22] text-[#f2f3f5] rounded-lg text-sm" placeholder="+86 138 0000 0000" />
                </div>
                <div class="flex items-end space-x-2">
                  <div class="flex-1">
                    <label class="block text-sm font-medium mb-1 text-[#dbdee1]">OTP</label>
                    <input type="text" class="w-full p-2 border border-[#3f4147] bg-[#1e1f22] text-[#f2f3f5] rounded-lg text-sm" placeholder="123456" />
                  </div>
                  <button class="px-3 py-2 bg-[#35373c] text-[#dbdee1] rounded-lg text-sm hover:bg-[#3f4147] transition" type="button">
                    Send OTP
                  </button>
                </div>
                <button class="w-full py-2 bg-[#5865f2] text-white rounded-lg hover:bg-[#4752c4] transition text-sm mt-3">
                  Sign In
                </button>
              </div>
            </div>
          </div>

          <div class="mt-4 text-xs text-[#949ba4]">
            After login, the server issues a <strong class="text-[#dbdee1]">JWT</strong> used to authenticate API requests. Logout/session expiry invalidates the session.
          </div>
        </div>
      </div>

      <!-- Signup with Invite Code -->
      <div>
        <h3 class="text-xl font-semibold mb-4 text-green-400">Signup with Invite Code</h3>
        <div class="bg-[#1e1f22] rounded-lg p-6">
          <div class="bg-[#313338] rounded-lg shadow-md p-6 max-w-sm mx-auto border border-[#3f4147]">
            <div class="text-center mb-6">
              <h4 class="text-lg font-bold text-[#f2f3f5]">Join Creator Hub</h4>
              <p class="text-sm text-[#949ba4]">You need an invite code to register</p>
            </div>
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-medium mb-1 text-[#dbdee1]">Invite Code</label>
                <input type="text" class="w-full p-2 border border-[#3f4147] bg-[#1e1f22] text-[#f2f3f5] rounded-lg text-sm" placeholder="Enter invite code" />
              </div>

              <div class="flex items-center justify-center">
                <div class="inline-flex items-center bg-[#1e1f22] border border-[#3f4147] rounded-lg p-1">
                  <button
                    class="px-3 py-1 rounded text-xs font-semibold transition"
                    :class="signupMethod === 'email' ? 'bg-green-600 text-white' : 'text-[#949ba4] hover:text-[#f2f3f5]'"
                    @click="signupMethod = 'email'"
                    type="button"
                  >
                    Email
                  </button>
                  <button
                    class="px-3 py-1 rounded text-xs font-semibold transition"
                    :class="signupMethod === 'phone' ? 'bg-green-600 text-white' : 'text-[#949ba4] hover:text-[#f2f3f5]'"
                    @click="signupMethod = 'phone'"
                    type="button"
                  >
                    Phone (中国)
                  </button>
                </div>
              </div>

              <div v-if="signupMethod === 'email'" class="pt-2">
                <div class="text-xs font-semibold text-[#949ba4] uppercase tracking-wider mb-2">Email + Password</div>
                <div>
                  <label class="block text-sm font-medium mb-1 text-[#dbdee1]">Email</label>
                  <input type="email" class="w-full p-2 border border-[#3f4147] bg-[#1e1f22] text-[#f2f3f5] rounded-lg text-sm" placeholder="you@example.com" />
                </div>
                <div>
                  <label class="block text-sm font-medium mb-1 text-[#dbdee1]">Username</label>
                  <input type="text" class="w-full p-2 border border-[#3f4147] bg-[#1e1f22] text-[#f2f3f5] rounded-lg text-sm" placeholder="Choose a username" />
                </div>
                <div>
                  <label class="block text-sm font-medium mb-1 text-[#dbdee1]">Password</label>
                  <input type="password" class="w-full p-2 border border-[#3f4147] bg-[#1e1f22] text-[#f2f3f5] rounded-lg text-sm" placeholder="••••••••" />
                </div>
                <button class="w-full py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-sm">
                  Create Account
                </button>
              </div>

              <div v-else class="pt-2">
                <div class="text-xs font-semibold text-[#949ba4] uppercase tracking-wider mb-2">Phone + OTP</div>
                <div>
                  <label class="block text-sm font-medium mb-1 text-[#dbdee1]">Phone</label>
                  <input type="tel" class="w-full p-2 border border-[#3f4147] bg-[#1e1f22] text-[#f2f3f5] rounded-lg text-sm" placeholder="+86 138 0000 0000" />
                </div>
                <div class="flex items-end space-x-2">
                  <div class="flex-1">
                    <label class="block text-sm font-medium mb-1 text-[#dbdee1]">OTP</label>
                    <input type="text" class="w-full p-2 border border-[#3f4147] bg-[#1e1f22] text-[#f2f3f5] rounded-lg text-sm" placeholder="123456" />
                  </div>
                  <button class="px-3 py-2 bg-[#35373c] text-[#dbdee1] rounded-lg text-sm hover:bg-[#3f4147] transition" type="button">
                    Send OTP
                  </button>
                </div>
                <div>
                  <label class="block text-sm font-medium mb-1 text-[#dbdee1] mt-3">Username</label>
                  <input type="text" class="w-full p-2 border border-[#3f4147] bg-[#1e1f22] text-[#f2f3f5] rounded-lg text-sm" placeholder="Choose a username" />
                </div>
                <button class="w-full py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-sm mt-3">
                  Create Account
                </button>
              </div>
            </div>
          </div>

          <div class="mt-4 text-xs text-[#949ba4]">
            Successful signup also issues a <strong class="text-[#dbdee1]">JWT</strong> for authenticated API access.
          </div>
        </div>
      </div>
    </div>

    <!-- Logout & Login Again -->
    <div class="mt-8 grid md:grid-cols-2 gap-8">
      <div>
        <h3 class="text-xl font-semibold mb-4 text-orange-400">Logout</h3>
        <div class="p-4 bg-orange-500/10 rounded-lg">
          <p class="text-sm text-orange-300 mb-3">When users log out, they are redirected to the login page. Session is destroyed server-side.</p>
          <div class="bg-[#313338] rounded-lg p-4 border border-[#3f4147]">
            <div class="flex items-center justify-between">
              <div class="flex items-center space-x-3">
                <div class="w-8 h-8 bg-[#35373c] rounded-full flex items-center justify-center">
                  <i class="fas fa-user text-[#949ba4] text-sm"></i>
                </div>
                <span class="font-medium text-sm text-[#f2f3f5]">User_A</span>
              </div>
              <button class="px-3 py-1 bg-orange-600 text-white rounded text-sm hover:bg-orange-700">
                <i class="fas fa-sign-out-alt mr-1"></i>Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      <div>
        <h3 class="text-xl font-semibold mb-4 text-purple-400">Login Again</h3>
        <div class="p-4 bg-purple-500/10 rounded-lg">
          <p class="text-sm text-purple-300 mb-3">After session expiry or logout, users see a "Login Again" prompt preserving their last context.</p>
          <div class="bg-[#313338] rounded-lg p-4 border border-[#3f4147] text-center">
            <i class="fas fa-lock text-purple-400 text-3xl mb-3"></i>
            <p class="font-semibold mb-1 text-[#f2f3f5]">Session Expired</p>
            <p class="text-sm text-[#949ba4] mb-4">Please log in again to continue.</p>
            <button class="px-6 py-2 bg-purple-600 text-white rounded-lg text-sm hover:bg-purple-700">
              Log In Again
            </button>
          </div>
        </div>
      </div>
    </div>

    <div class="mt-8">
      <h3 class="text-xl font-semibold mb-4 text-red-400">Permanent Ban</h3>
      <div class="p-4 bg-red-500/10 rounded-lg border border-red-500/20">
        <div class="bg-[#313338] rounded-lg p-4 border border-[#3f4147]">
          <div class="flex items-start space-x-3">
            <div class="w-10 h-10 bg-red-500/20 rounded-full flex items-center justify-center flex-shrink-0">
              <i class="fas fa-ban text-red-400"></i>
            </div>
            <div>
              <div class="font-semibold text-[#f2f3f5]">Account Permanently Banned</div>
              <div class="text-sm text-[#949ba4] mt-1">
                The user is blocked from logging in and accessing any content. This state is permanent unless an admin explicitly reverses it.
              </div>
              <div class="text-xs text-[#72767d] mt-2">
                Recommended behavior: show a clear ban reason + appeal guidance (if appeals are allowed).
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </SectionCard>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import SectionCard from '../components/ui/SectionCard.vue';

const loginMethod = ref<'email' | 'phone'>('email');
const signupMethod = ref<'email' | 'phone'>('email');
</script>
