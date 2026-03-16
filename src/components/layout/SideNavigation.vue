<template>
  <nav class="w-80 bg-[#2b2d31] shadow-lg overflow-y-auto border-r border-[#1e1f22]">
    <div class="p-6 bg-gradient-to-r from-[#5865f2] to-[#7c3aed] text-white">
      <h1 class="text-2xl font-bold mb-2">Creator Hub</h1>
      <p class="text-sm opacity-90">Product Documentation V1.0</p>
    </div>

    <div class="p-4">
      <!-- General Interfaces -->
      <div class="mb-6">
        <h3 class="text-xs font-semibold text-[#949ba4] uppercase tracking-wider mb-3">General Interfaces</h3>
        <ul class="space-y-2">
          
          <li>
            <RouterLink
              to="/overview"
              class="nav-item block p-3 rounded-lg hover:bg-[#35373c] text-[#949ba4] hover:text-[#f2f3f5]"
              :class="{ 'active-section text-white': isActive('/overview') }"
            >
              <i class="fas fa-home w-5 mr-3"></i>Product Overview
            </RouterLink>
          </li>
          <li>
            <RouterLink
              to="/landing"
              class="nav-item block p-3 rounded-lg hover:bg-[#35373c] text-[#949ba4] hover:text-[#f2f3f5]"
              :class="{ 'active-section text-white': isActive('/landing') }"
            >
              <i class="fas fa-rocket w-5 mr-3"></i>Landing Page
            </RouterLink>
          </li>
          <li>
            <RouterLink
              to="/community-mockup"
              class="nav-item block p-3 rounded-lg hover:bg-[#35373c] text-[#949ba4] hover:text-[#f2f3f5]"
              :class="{ 'active-section text-white': isActive('/community-mockup') }"
            >
              <i class="fab fa-discord w-5 mr-3"></i>Discord-like Community
            </RouterLink>
          </li>
          <li>
            <RouterLink
              to="/navigation"
              class="nav-item block p-3 rounded-lg hover:bg-[#35373c] text-[#949ba4] hover:text-[#f2f3f5]"
              :class="{ 'active-section text-white': isActive('/navigation') }"
            >
              <i class="fas fa-sitemap w-5 mr-3"></i>Navigation Sitemaps
            </RouterLink>
          </li>
          <li>
            <RouterLink
              to="/messages"
              class="nav-item block p-3 rounded-lg hover:bg-[#35373c] text-[#949ba4] hover:text-[#f2f3f5]"
              :class="{ 'active-section text-white': isActive('/messages') }"
            >
              <i class="fas fa-comments w-5 mr-3"></i>Messages
            </RouterLink>
          </li>
          <li>
            <RouterLink
              to="/authentication"
              class="nav-item block p-3 rounded-lg hover:bg-[#35373c] text-[#949ba4] hover:text-[#f2f3f5]"
              :class="{ 'active-section text-white': isActive('/authentication') }"
            >
              <i class="fas fa-sign-in-alt w-5 mr-3"></i>Authentication
            </RouterLink>
          </li>
          <li>
            <RouterLink
              to="/channel-discord"
              class="nav-item block p-3 rounded-lg hover:bg-[#35373c] text-[#949ba4] hover:text-[#f2f3f5]"
              :class="{ 'active-section text-white': isActive('/channel-discord') }"
            >
              <i class="fas fa-hashtag w-5 mr-3"></i>Channels & Discord
            </RouterLink>
          </li>
        </ul>
      </div>

      <!-- Tasks & Templates -->
      <div class="mb-6">
        <h3 class="text-xs font-semibold text-[#949ba4] uppercase tracking-wider mb-3">Tasks & Templates</h3>
        <ul class="space-y-2">
          <li>
            <RouterLink
              to="/task-list"
              class="nav-item block p-3 rounded-lg hover:bg-[#35373c] text-[#949ba4] hover:text-[#f2f3f5]"
              :class="{ 'active-section text-white': isActive('/task-list') }"
            >
              <i class="fas fa-list w-5 mr-3"></i>Task List
            </RouterLink>
          </li>
          <li>
            <RouterLink
              to="/task-templates"
              class="nav-item block p-3 rounded-lg hover:bg-[#35373c] text-[#949ba4] hover:text-[#f2f3f5]"
              :class="{ 'active-section text-white': isActive('/task-templates') }"
            >
              <i class="fas fa-clone w-5 mr-3"></i>Task Templates
            </RouterLink>
          </li>
          <li>
            <RouterLink
              to="/upload-tasks"
              class="nav-item block p-3 rounded-lg hover:bg-[#35373c] text-[#949ba4] hover:text-[#f2f3f5]"
              :class="{ 'active-section text-white': isActive('/upload-tasks') }"
            >
              <i class="fas fa-upload w-5 mr-3"></i>Upload Tasks
            </RouterLink>
          </li>
          <li>
            <RouterLink
              to="/review-tasks"
              class="nav-item block p-3 rounded-lg hover:bg-[#35373c] text-[#949ba4] hover:text-[#f2f3f5]"
              :class="{ 'active-section text-white': isActive('/review-tasks') }"
            >
              <i class="fas fa-search w-5 mr-3"></i>Review Tasks
            </RouterLink>
          </li>
          <li>
            <RouterLink
              to="/task-management"
              class="nav-item block p-3 rounded-lg hover:bg-[#35373c] text-[#949ba4] hover:text-[#f2f3f5]"
              :class="{ 'active-section text-white': isActive('/task-management') }"
            >
              <i class="fas fa-cogs w-5 mr-3"></i>Task Management
            </RouterLink>
          </li>
          <li>
            <RouterLink
              to="/task-templates-mgmt"
              class="nav-item block p-3 rounded-lg hover:bg-[#35373c] text-[#949ba4] hover:text-[#f2f3f5]"
              :class="{ 'active-section text-white': isActive('/task-templates-mgmt') }"
            >
              <i class="fas fa-file-alt w-5 mr-3"></i>Task Templates Mgmt
            </RouterLink>
          </li>
        </ul>
      </div>

      <!-- Training -->
      <div class="mb-6">
        <h3 class="text-xs font-semibold text-[#949ba4] uppercase tracking-wider mb-3">Training</h3>
        <ul class="space-y-2">
          <li>
            <RouterLink
              to="/training-test"
              class="nav-item block p-3 rounded-lg hover:bg-[#35373c] text-[#949ba4] hover:text-[#f2f3f5]"
              :class="{ 'active-section text-white': isActive('/training-test') }"
            >
              <i class="fas fa-graduation-cap w-5 mr-3"></i>beginner-training
            </RouterLink>
          </li>
          <li>
            <RouterLink
              to="/training-test-system"
              class="nav-item block p-3 rounded-lg hover:bg-[#35373c] text-[#949ba4] hover:text-[#f2f3f5]"
              :class="{ 'active-section text-white': isActive('/training-test-system') }"
            >
              <i class="fas fa-graduation-cap w-5 mr-3"></i>train-test
            </RouterLink>
          </li>
        </ul>
      </div>

      <!-- Wallet -->
      <div class="mb-6">
        <h3 class="text-xs font-semibold text-[#949ba4] uppercase tracking-wider mb-3">Wallet</h3>
        <ul class="space-y-2">
          <li>
            <RouterLink
              to="/wallet"
              class="nav-item block p-3 rounded-lg hover:bg-[#35373c] text-[#949ba4] hover:text-[#f2f3f5]"
              :class="{ 'active-section text-white': isActive('/wallet') }"
            >
              <i class="fas fa-wallet w-5 mr-3"></i>Wallet
            </RouterLink>
          </li>
          <li>
            <RouterLink
              to="/notifications"
              class="nav-item block p-3 rounded-lg hover:bg-[#35373c] text-[#949ba4] hover:text-[#f2f3f5]"
              :class="{ 'active-section text-white': isActive('/notifications') }"
            >
              <i class="fas fa-bell w-5 mr-3"></i>Notifications
            </RouterLink>
          </li>
        </ul>
      </div>

      <!-- Appeals & Operations -->
      <div class="mb-6">
        <h3 class="text-xs font-semibold text-[#949ba4] uppercase tracking-wider mb-3">Appeals & Operations</h3>
        <ul class="space-y-2">
          <li>
            <RouterLink
              to="/appeal-management"
              class="nav-item block p-3 rounded-lg hover:bg-[#35373c] text-[#949ba4] hover:text-[#f2f3f5]"
              :class="{ 'active-section text-white': isActive('/appeal-management') }"
            >
              <i class="fas fa-gavel w-5 mr-3"></i>Appeal Management
            </RouterLink>
          </li>
          <li>
            <RouterLink
              to="/user-management"
              class="nav-item block p-3 rounded-lg hover:bg-[#35373c] text-[#949ba4] hover:text-[#f2f3f5]"
              :class="{ 'active-section text-white': isActive('/user-management') }"
            >
              <i class="fas fa-users-cog w-5 mr-3"></i>User Management
            </RouterLink>
          </li>
          <li>
            <RouterLink
              to="/channel-management"
              class="nav-item block p-3 rounded-lg hover:bg-[#35373c] text-[#949ba4] hover:text-[#f2f3f5]"
              :class="{ 'active-section text-white': isActive('/channel-management') }"
            >
              <i class="fas fa-sliders-h w-5 mr-3"></i>Channel Management
            </RouterLink>
          </li>
        </ul>
      </div>

      <!-- System & Localization -->
      <div class="mb-6">
        <h3 class="text-xs font-semibold text-[#949ba4] uppercase tracking-wider mb-3">System & Localization</h3>
        <ul class="space-y-2">
          <li>
            <RouterLink
              to="/localizations"
              class="nav-item block p-3 rounded-lg hover:bg-[#35373c] text-[#949ba4] hover:text-[#f2f3f5]"
              :class="{ 'active-section text-white': isActive('/localizations') }"
            >
              <i class="fas fa-globe w-5 mr-3"></i>Localizations
            </RouterLink>
          </li>
        </ul>
      </div>

      <!-- Data & Architecture -->
      <div class="mb-6">
        <h3 class="text-xs font-semibold text-[#949ba4] uppercase tracking-wider mb-3">Data & Architecture</h3>
        <ul class="space-y-2">
          <li>
            <RouterLink
              to="/state-machine"
              class="nav-item block p-3 rounded-lg hover:bg-[#35373c] text-[#949ba4] hover:text-[#f2f3f5]"
              :class="{ 'active-section text-white': isActive('/state-machine') }"
            >
              <i class="fas fa-project-diagram w-5 mr-3"></i>State Machine
            </RouterLink>
          </li>
          <li>
            <RouterLink
              to="/data-structure"
              class="nav-item block p-3 rounded-lg hover:bg-[#35373c] text-[#949ba4] hover:text-[#f2f3f5]"
              :class="{ 'active-section text-white': isActive('/data-structure') }"
            >
              <i class="fas fa-database w-5 mr-3"></i>Data Structure
            </RouterLink>
          </li>
          <li>
            <RouterLink
              to="/permissions"
              class="nav-item block p-3 rounded-lg hover:bg-[#35373c] text-[#949ba4] hover:text-[#f2f3f5]"
              :class="{ 'active-section text-white': isActive('/permissions') }"
            >
              <i class="fas fa-shield-alt w-5 mr-3"></i>Role Permissions
            </RouterLink>
          </li>
          <li>
            <RouterLink
              to="/api-design"
              class="nav-item block p-3 rounded-lg hover:bg-[#35373c] text-[#949ba4] hover:text-[#f2f3f5]"
              :class="{ 'active-section text-white': isActive('/api-design') }"
            >
              <i class="fas fa-code w-5 mr-3"></i>API Design
            </RouterLink>
          </li>
        </ul>
      </div>

      <!-- User & Profile -->
      <div class="mb-6">
        <h3 class="text-xs font-semibold text-[#949ba4] uppercase tracking-wider mb-3">User & Profile</h3>
        <ul class="space-y-2">
          <li>
            <RouterLink
              to="/onboarding"
              class="nav-item block p-3 rounded-lg hover:bg-[#35373c] text-[#949ba4] hover:text-[#f2f3f5]"
              :class="{ 'active-section text-white': isActive('/onboarding') }"
            >
              <i class="fas fa-hand-sparkles w-5 mr-3"></i>Onboarding
            </RouterLink>
          </li>
          <li>
            <RouterLink
              to="/profile-edit"
              class="nav-item block p-3 rounded-lg hover:bg-[#35373c] text-[#949ba4] hover:text-[#f2f3f5]"
              :class="{ 'active-section text-white': isActive('/profile-edit') }"
            >
              <i class="fas fa-user-edit w-5 mr-3"></i>Profile
            </RouterLink>
          </li>
          <li>
            <RouterLink
              to="/account-settings"
              class="nav-item block p-3 rounded-lg hover:bg-[#35373c] text-[#949ba4] hover:text-[#f2f3f5]"
              :class="{ 'active-section text-white': isActive('/account-settings') }"
            >
              <i class="fas fa-cog w-5 mr-3"></i>Account Settings
            </RouterLink>
          </li>
          <li>
          <RouterLink
            to="/system-updates"
            class="nav-item block p-3 rounded-lg hover:bg-[#35373c] text-[#949ba4] hover:text-[#f2f3f5]"
            :class="{ 'active-section text-white': isActive('/system-updates') }"
          >
            <i class="fas fa-bell w-5 mr-3"></i>System Updates
          </RouterLink>
          </li>
        </ul>
      </div>

    </div>
  </nav>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router';

const route = useRoute();

function isActive(path: string): boolean {
  return route.path === path;
}
</script>