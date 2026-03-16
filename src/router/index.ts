import { createRouter, createWebHistory } from 'vue-router'
import MainLayout from '../components/layout/MainLayout.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: MainLayout,
      children: [
        {
          path: '',
          redirect: '/overview'
        },
        {
          path: 'landing',
          name: 'landing',
          component: () => import('../views/LandingPageView.vue')
        },
        {
          path: 'overview',
          name: 'overview',
          component: () => import('../views/OverviewView.vue')
        },
        {
          path: 'state-machine',
          name: 'state-machine',
          component: () => import('../views/StateMachineView.vue')
        },
        {
          path: 'system-updates',
          name: 'system-updates',
          component: () => import('../views/SystemUpdatesView.vue')
        },
        {
          path: 'training-test',
          name: 'training-test',
          component: () => import('../views/TrainingTestView.vue')
        },
        {
          path: 'task-templates',
          name: 'task-templates',
          component: () => import('../views/TaskTemplatesView.vue')
        },
        {
          path: 'data-structure',
          name: 'data-structure',
          component: () => import('../views/DataStructureView.vue')
        },
        {
          path: 'permissions',
          name: 'permissions',
          component: () => import('../views/PermissionsView.vue')
        },
        {
          path: 'api-design',
          name: 'api-design',
          component: () => import('../views/ApiDesignView.vue')
        },
        {
          path: 'navigation',
          name: 'navigation',
          component: () => import('../views/NavigationView.vue')
        },
        {
          path: 'authentication',
          name: 'authentication',
          component: () => import('../views/AuthenticationView.vue')
        },
        {
          path: 'channel-discord',
          name: 'channel-discord',
          component: () => import('../views/ChannelDiscordView.vue')
        },
        {
          path: 'task-list',
          name: 'task-list',
          component: () => import('../views/TaskListView.vue')
        },
        {
          path: 'upload-tasks',
          name: 'upload-tasks',
          component: () => import('../views/UploadTasksView.vue')
        },
        {
          path: 'review-tasks',
          name: 'review-tasks',
          component: () => import('../views/ReviewTasksView.vue')
        },
        {
          path: 'task-management',
          name: 'task-management',
          component: () => import('../views/TaskManagementView.vue')
        },
        {
          path: 'task-templates-mgmt',
          name: 'task-templates-mgmt',
          component: () => import('../views/TaskTemplatesMgmtView.vue')
        },
        {
          path: 'training-test-system',
          name: 'training-test-system',
          component: () => import('../views/TrainingTestSystemView.vue')
        },
        {
          path: 'user-management',
          name: 'user-management',
          component: () => import('../views/UserManagementView.vue')
        },
        {
          path: 'channel-management',
          name: 'channel-management',
          component: () => import('../views/ChannelManagementView.vue')
        },
        {
          path: 'appeal-management',
          name: 'appeal-management',
          component: () => import('../views/AppealManagementView.vue')
        },
        {
          path: 'wallet',
          name: 'wallet',
          component: () => import('../views/WalletView.vue')
        },
        {
          path: 'notifications',
          name: 'notifications',
          component: () => import('../views/NotificationsView.vue')
        },
        {
          path: 'localizations',
          name: 'localizations',
          component: () => import('../views/LocalizationsView.vue')
        },
        {
          path: 'messages',
          name: 'messages',
          component: () => import('../views/MessagesView.vue')
        },
        {
          path: 'community-mockup',
          name: 'community-mockup',
          component: () => import('../views/CommunityMockupView.vue')
        },
        {
          path: 'onboarding',
          name: 'onboarding',
          component: () => import('../views/OnboardingView.vue')
        },
        {
          path: 'account-settings',
          name: 'account-settings',
          component: () => import('../views/AccountSettingsView.vue')
        },
        {
          path: 'profile-edit',
          name: 'profile-edit',
          component: () => import('../views/ProfileEditView.vue')
        }
      ]
    }
  ]
})

export default router