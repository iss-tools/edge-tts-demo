<template>
  <header class="header panel">
    <div class="logo">
      <div class="logo-icon"/>
      <h1 class="logo-text">{{ $t('header.title') }}</h1>
    </div>
    
    <div class="header-actions">
      <div class="language-dropdown" style="width: 180px;">
        <CustomSelect 
          v-model="selectedLang" 
          :options="languages" 
          :searchable="true"
          placeholder="选择语言..."
        />
      </div>
      
      <button class="theme-toggle btn btn-outline" :title="$t('header.themeToggle')" @click="toggleTheme">
        <Sun v-if="isDark" class="icon" />
        <Moon v-else class="icon" />
      </button>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { Sun, Moon } from 'lucide-vue-next'
import { useTheme } from '~/composables/useTheme'
import CustomSelect from './CustomSelect.vue'
import { useI18n } from 'vue-i18n'

const { isDark, toggleTheme } = useTheme()
const { locale, setLocale } = useI18n()

const languages = [
  { value: 'zh-CN', label: '🇨🇳 简体中文' },
  { value: 'en', label: '🇺🇸 English' },
  { value: 'ko', label: '🇰🇷 한국어' },
  { value: 'ja', label: '🇯🇵 日本語' },
  { value: 'fr', label: '🇫🇷 Français' },
  { value: 'ru', label: '🇷🇺 Русский' },
  { value: 'de', label: '🇩🇪 Deutsch' },
  { value: 'id', label: '🇮🇩 Bahasa Indonesia' },
  { value: 'tl', label: '🇵🇭 Tagalog' },
  { value: 'sq', label: '🇦🇱 Shqip' },
  { value: 'tr', label: '🇹🇷 Türkçe' },
  { value: 'my', label: '🇲🇲 မြန်မာစာ' },
  { value: 'th', label: '🇹🇭 ภาษาไทย' },
  { value: 'vi', label: '🇻🇳 Tiếng Việt' },
  { value: 'pl', label: '🇵🇱 Polski' },
  { value: 'pt', label: '🇵🇹 Português' }
]

const selectedLang = ref(locale.value)

watch(selectedLang, (newVal) => {
  setLocale(newVal)
})
</script>

<style scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1.5rem;
  margin-bottom: 1.5rem;
  position: relative;
  z-index: 100;
}

.logo-text {
  font-size: 1.25rem;
  font-weight: bold;
  color: var(--primary-color);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 1rem;
}



.icon {
  width: 1.25rem;
  height: 1.25rem;
}
</style>
