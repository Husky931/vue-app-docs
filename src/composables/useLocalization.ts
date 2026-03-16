import { ref, computed } from 'vue'

export type Language = 'en' | 'zh'

export interface LocalizationStrings {
  [key: string]: {
    en: string
    zh: string
  }
}

const currentLanguage = ref<Language>('en')

// Translation strings for the interface
const translations: LocalizationStrings = {
  // Landing Page
  'landing.hero.badge': {
    en: 'Now Accepting Creators',
    zh: '正在招募创作者'
  },
  'landing.hero.title': {
    en: 'Turn Your AI Skills Into Real Income',
    zh: '将您的AI技能转化为真实收入'
  },
  'landing.hero.subtitle': {
    en: 'You already know how to make AI create amazing things. We pay you to do exactly that — and together, we build something bigger.',
    zh: '您已经知道如何让AI创造出令人惊叹的作品。我们正是为此付费给您——共同，我们构建更宏大的事业。'
  },
  'landing.hero.see_how': {
    en: 'See How It Works',
    zh: '了解工作原理'
  },
  'landing.hero.apply_now': {
    en: 'Apply Now',
    zh: '立即申请'
  },
  'landing.stats.skills': {
    en: 'Skill Channels',
    zh: '技能频道'
  },
  'landing.stats.payouts': {
    en: 'Monthly Payouts',
    zh: '月度报酬'
  },
  'landing.stats.remote': {
    en: 'Remote & Flexible',
    zh: '远程灵活'
  },
  
  // Navigation
  'nav.language': {
    en: 'Language',
    zh: '语言'
  },
  
  // Channel Management
  'channel.management': {
    en: 'Channel Management',
    zh: '频道管理'
  },
  'channel.special': {
    en: 'Special Channels',
    zh: '特殊频道'
  },
  'channel.task': {
    en: 'Task Channels',
    zh: '任务频道'
  },
  'channel.discussion': {
    en: 'Discussion Channels',
    zh: '讨论频道'
  },
  'channel.configuration': {
    en: 'Channel Configuration',
    zh: '频道配置'
  },
  'channel.create_new': {
    en: 'Create New Channel',
    zh: '创建新频道'
  },
  'channel.special_note': {
    en: 'Special channels are fixed and cannot be created or deleted. Only task channels and discussion channels can be created.',
    zh: '特殊频道是固定的，不能创建或删除。只能创建任务频道和讨论频道。'
  },
  'channel.name': {
    en: 'Channel Name',
    zh: '频道名称'
  },
  'channel.type': {
    en: 'Channel Type',
    zh: '频道类型'
  },
  'channel.description': {
    en: 'Description',
    zh: '描述'
  },
  'channel.assigned_mods': {
    en: 'Assigned Mods',
    zh: '分配的管理员'
  },
  'channel.save': {
    en: 'Save Channel',
    zh: '保存频道'
  },
  'channel.cancel': {
    en: 'Cancel',
    zh: '取消'
  },
  'channel.add_mod': {
    en: 'Add Mod',
    zh: '添加管理员'
  },
  'channel.select_mod': {
    en: 'Select mod to add...',
    zh: '选择要添加的管理员...'
  },
  
  // Common
  'common.fixed': {
    en: 'Fixed',
    zh: '固定'
  },
  'common.mods': {
    en: 'Mods',
    zh: '管理员'
  },
  'common.delete': {
    en: 'Delete',
    zh: '删除'
  },
  'common.public': {
    en: 'Public',
    zh: '公开'
  },
  'common.tag': {
    en: 'Tag',
    zh: '标签'
  }
}

export function useLocalization() {
  const setLanguage = (lang: Language) => {
    currentLanguage.value = lang
    // Save to localStorage for persistence
    localStorage.setItem('preferred-language', lang)
  }

  const t = (key: string): string => {
    const translation = translations[key]
    if (!translation) {
      console.warn(`Translation key "${key}" not found`)
      return key
    }
    return translation[currentLanguage.value] || translation.en || key
  }

  const initLanguage = () => {
    const saved = localStorage.getItem('preferred-language') as Language
    if (saved && (saved === 'en' || saved === 'zh')) {
      currentLanguage.value = saved
    }
  }

  const getLanguageName = (lang: Language): string => {
    return lang === 'en' ? 'English' : '中文'
  }

  const getLanguageFlag = (lang: Language): string => {
    return lang === 'en' ? '🇺🇸' : '🇨🇳'
  }

  // Channel name localizations
  const getChannelName = (channelKey: string, fallbackName: string): string => {
    const channelNames: Record<string, LocalizationStrings[string]> = {
      'announcements': {
        en: 'announcements',
        zh: '公告'
      },
      'beginner-training': {
        en: 'beginner-training',
        zh: '新手培训'
      },
      'appeals': {
        en: 'appeals',
        zh: '申诉'
      },
      'payment-issues': {
        en: 'payment-issues',
        zh: '支付问题'
      },
      'voiceover-basic': {
        en: 'voiceover-basic',
        zh: '基础配音'
      },
      'voiceover-pro': {
        en: 'voiceover-pro',
        zh: '专业配音'
      },
      'video-acting': {
        en: 'video-acting',
        zh: '视频表演'
      },
      'translation': {
        en: 'translation',
        zh: '翻译'
      },
      'general': {
        en: 'general',
        zh: '综合讨论'
      },
      'feedback': {
        en: 'feedback',
        zh: '反馈建议'
      },
      'tips': {
        en: 'tips',
        zh: '技巧分享'
      },
      'off-topic': {
        en: 'off-topic',
        zh: '闲聊'
      }
    }

    const channelName = channelNames[channelKey]
    if (channelName) {
      return channelName[currentLanguage.value] || channelName.en || fallbackName
    }
    return fallbackName
  }

  const getChannelDescription = (channelKey: string, fallbackDescription: string): string => {
    const channelDescriptions: Record<string, LocalizationStrings[string]> = {
      'announcements': {
        en: 'System-wide updates, read-only for creators',
        zh: '全系统更新，创作者只读'
      },
      'beginner-training': {
        en: 'New user training and orientation',
        zh: '新用户培训和指导'
      },
      'appeals': {
        en: 'Dispute resolution for rejected tasks',
        zh: '被拒绝任务的争议解决'
      },
      'payment-issues': {
        en: 'Private payment discussions - only visible to supermods and admins',
        zh: '私人支付讨论 - 仅超级管理员和管理员可见'
      },
      'voiceover-basic': {
        en: 'Entry-level voiceover tasks',
        zh: '入门级配音任务'
      },
      'voiceover-pro': {
        en: 'Advanced voiceover tasks',
        zh: '高级配音任务'
      },
      'video-acting': {
        en: 'Video performance tasks',
        zh: '视频表演任务'
      },
      'translation': {
        en: 'Text translation tasks',
        zh: '文本翻译任务'
      },
      'general': {
        en: 'Open discussion for all users',
        zh: '所有用户开放讨论'
      },
      'feedback': {
        en: 'Product feedback and suggestions',
        zh: '产品反馈和建议'
      },
      'tips': {
        en: 'Best practices and creator tips',
        zh: '最佳实践和创作者技巧'
      },
      'off-topic': {
        en: 'Casual chat',
        zh: '休闲聊天'
      }
    }

    const channelDesc = channelDescriptions[channelKey]
    if (channelDesc) {
      return channelDesc[currentLanguage.value] || channelDesc.en || fallbackDescription
    }
    return fallbackDescription
  }

  return {
    currentLanguage: computed(() => currentLanguage.value),
    setLanguage,
    t,
    initLanguage,
    getLanguageName,
    getLanguageFlag,
    getChannelName,
    getChannelDescription
  }
}
