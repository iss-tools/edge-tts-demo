<template>
  <div class="container">
    <Header />
    
    <main class="layout-grid">
      <!-- Left Panel: Translation -->
      <section class="panel translation-panel">
        <h2 class="panel-title">{{ $t('tts.translate.panelTitle', '翻译面板') }}</h2>
        
        <div class="translation-boxes">
          <div class="box">
            <label>{{ $t('tts.translate.original', '原始文本 (Original)') }}</label>
            <textarea v-model="translationSource" rows="8" :placeholder="$t('tts.translate.originalPlaceholder', 'Enter text to translate...')" @input="handleTranslate"></textarea>
          </div>
          
          <div class="box">
            <div class="box-header">
              <label>{{ $t('tts.translate.label') }}</label>
              <div class="box-actions">
                <div style="flex: 1; min-width: 130px; max-width: 200px;">
                  <CustomSelect
                    v-model="targetLang"
                    :options="mappedLanguageOptions"
                    :searchable="true"
                    :placeholder="$t('tts.translate.selectLang')"
                    @change="handleTranslate"
                  />
                </div>
                <button class="btn btn-outline action-btn" @click="copyTranslated" title="Copy text">
                  <CopyIcon class="btn-icon-small" />
                  <span>{{ $t('tts.translate.copy') }}</span>
                </button>
                <button class="btn btn-primary action-btn" @click="setTranslatedToTTS" title="Send to TTS">
                  <span>{{ $t('tts.translate.set') }}</span>
                  <ArrowRight class="btn-icon-small" />
                </button>
              </div>
            </div>
            <textarea v-model="translationTarget" rows="8" :placeholder="$t('tts.translate.placeholder')"></textarea>
          </div>
        </div>
      </section>

      <!-- Middle Panel: Voice Generation -->
      <section class="panel generation-panel">
        <h2 class="panel-title">{{ $t('tts.panelTitle') }}</h2>
        
        <div class="tts-form">
          <label>{{ $t('tts.inputLabel') }}</label>
          <textarea v-model="ttsInput" rows="6" :placeholder="$t('tts.inputPlaceholder')"></textarea>
          
          <div class="task-actions" v-if="tasks.length > 0">
             <button class="btn btn-primary generate-btn" @click="generateAll" :disabled="isGenerating">
               {{ isGenerating ? $t('tts.generatingBtn') : $t('tts.generateBtn') }}
             </button>
          </div>

          <div class="tts-tasks">
            <h3>{{ $t('tts.tasks.title') }}</h3>
            <div v-if="tasks.length === 0" class="empty-state">
              {{ $t('tts.tasks.empty') }}
            </div>
            
            <div class="tasks-list-container">
              <div v-for="(task, index) in tasks" :key="task.id" class="task-item">
                <div class="task-header">
                  <span class="task-voice">{{ task.request.voice }}</span>
                  <div class="task-header-actions">
                    <span class="task-status" :class="task.status">{{ task.status === 'pending' ? $t('tts.tasks.status.pending') : task.status === 'generating' ? $t('tts.tasks.status.generating') : task.status === 'success' ? $t('tts.tasks.status.success') : $t('tts.tasks.status.error') }}</span>
                    <button class="btn-icon-small hover-btn" @click="task.isExpanded = !task.isExpanded" v-if="task.status === 'pending'" title="Toggle settings">
                      <ChevronUp v-if="task.isExpanded" />
                      <ChevronDown v-else />
                    </button>
                    <button class="btn-remove" @click="removeTask(index)">✕</button>
                  </div>
                </div>
                
                <Transition name="fade">
                  <div class="task-settings global-settings" v-if="task.status === 'pending' && task.isExpanded">
                    <div class="setting-group">
                      <label>{{ $t('tts.tasks.settings.styleLabel') }}</label>
                      <CustomSelect
                        v-model="task.request.style"
                        :options="mappedStylesList"
                        :searchable="true"
                        :placeholder="$t('tts.tasks.settings.stylePlaceholder')"
                      />
                    </div>
                    <div class="setting-group">
                      <label>{{ $t('tts.tasks.settings.speedLabel') }}: {{ task.request.speed }}</label>
                      <input type="range" v-model="task.request.speed" min="0.5" max="2.0" step="0.1" />
                    </div>
                    <div class="setting-group">
                      <label>{{ $t('tts.tasks.settings.pitchLabel') }}: {{ task.request.pitch }}</label>
                      <input type="range" v-model="task.request.pitch" min="-50" max="50" step="1" />
                    </div>
                  </div>
                </Transition>
                
                <div class="task-result" v-if="task.audioUrl">
                   <audio :src="task.audioUrl" controls class="audio-player"></audio>
                   <a :href="task.audioUrl" download="output.mp3" class="btn btn-outline action-btn" title="下载音频">
                     <DownloadIcon class="btn-icon-small" />
                     <span>下载</span>
                   </a>
                </div>
                <div class="task-error" v-if="task.error">
                  {{ task.error }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Right Panel: Voice Actors -->
      <section class="panel actor-panel">
        <h2 class="panel-title">{{ $t('voices.panelTitle') }}</h2>
        
        <div class="filters">
          <div style="flex: 1; min-width: 200px;">
            <CustomSelect
              v-model="actorLangFilter"
              :options="[{value: '', label: $t('voices.allLangs')}, ...mappedActorLangs]"
              :searchable="true"
              :placeholder="$t('voices.filterLangPlaceholder')"
            />
          </div>
          
          <div class="gender-toggle">
            <button class="btn" :class="{ active: actorGenderFilter === '' }" @click="actorGenderFilter = ''">{{ $t('voices.genderAll') }}</button>
            <button class="btn" :class="{ active: actorGenderFilter === 'Male' }" @click="actorGenderFilter = 'Male'">{{ $t('voices.genderMale') }}</button>
            <button class="btn" :class="{ active: actorGenderFilter === 'Female' }" @click="actorGenderFilter = 'Female'">{{ $t('voices.genderFemale') }}</button>
          </div>
        </div>
        
        <div class="actor-list">
          <div v-if="filteredVoices.length === 0" class="empty-state">{{ $t('voices.empty') }}</div>
          <div v-for="voice in filteredVoices.slice(0, 50)" :key="voice.ShortName" class="actor-item">
            <div class="actor-info">
              <div><strong>{{ voice.LocalName }}</strong> ({{ voice.ShortName }})</div>
              <div class="text-small text-secondary">{{ voice.LocaleName }}</div>
            </div>
            <div class="actor-actions">
              <!-- Mock preview play -->
              <button class="btn-icon" title="Play sample" @click="playSample(voice.ShortName)">▶</button>
              <button class="btn-icon add-btn" title="Add to generation list" @click="addTask(voice.ShortName)">+</button>
            </div>
          </div>
        </div>
      </section>
    </main>


  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { Copy as CopyIcon, ArrowRight, ChevronUp, ChevronDown, Download as DownloadIcon } from 'lucide-vue-next'
import { useTTS, type TTSRequest, type TTSResult } from '~/composables/useTTS'
import CustomSelect from '~/components/CustomSelect.vue'
import { useI18n } from 'vue-i18n'

const { t, locale } = useI18n()
const { isGenerating, generateAudio } = useTTS()

// -- Translation State --
const translationSource = ref('')
const translationTarget = ref('')
const targetLang = ref('en')

const languageOptions = ref<{code: string, label: string}[]>([])

const mappedLanguageOptions = computed(() => {
  return languageOptions.value.map(l => ({ value: l.code, label: l.label }))
})

let translateTimeout: any = null
const handleTranslate = () => {
  if (!translationSource.value) {
    translationTarget.value = ''
    return
  }
  
  clearTimeout(translateTimeout)
  translateTimeout = setTimeout(async () => {
    try {
      translationTarget.value = 'Translating...'
      const res: any = await $fetch('/api/translate', {
        method: 'POST',
        body: {
          text: translationSource.value,
          targetLang: targetLang.value
        }
      })
      translationTarget.value = res.translatedText
    } catch (e: any) {
      translationTarget.value = `Error: ${e.message}`
    }
  }, 500)
}

const copyTranslated = () => {
  navigator.clipboard.writeText(translationTarget.value)
}

const setTranslatedToTTS = () => {
  ttsInput.value = translationTarget.value
}


// -- Voice Generation State --
const stylesList = [
  { id: 'general', name: '通用 (General)' },
  { id: 'assistant', name: '助手 (Assistant)' },
  { id: 'chat', name: '聊天 (Chat)' },
  { id: 'customerservice', name: '客服 (Customer Service)' },
  { id: 'newscast', name: '新闻 (Newscast)' },
  { id: 'affectionate', name: '亲切 (Affectionate)' },
  { id: 'calm', name: '平静 (Calm)' },
  { id: 'cheerful', name: '欢快 (Cheerful)' },
  { id: 'gentle', name: '温和 (Gentle)' },
  { id: 'lyrical', name: '抒情 (Lyrical)' },
  { id: 'serious', name: '严肃 (Serious)' }
]

const mappedStylesList = stylesList.map(s => ({ value: s.id, label: s.name }))

const currentDefaultText = ref(t('tts.defaultText'))
const ttsInput = ref(currentDefaultText.value)
const tasks = ref<TTSResult[]>([])

// When language changes, update the default text if the user hasn't changed it
watch(locale, () => {
  const newDefault = t('tts.defaultText')
  if (ttsInput.value === currentDefaultText.value) {
    ttsInput.value = newDefault
  }
  currentDefaultText.value = newDefault
})

// Reset tasks if input text changes
watch(ttsInput, () => {
  tasks.value.forEach(t => {
    if (t.status === 'success' || t.status === 'error') {
      t.status = 'pending'
      t.audioUrl = undefined
      t.error = undefined
    }
  })
})

const addTask = (voiceName: string) => {
  tasks.value.push({
    id: Date.now().toString() + Math.random().toString(),
    request: {
      input: '', // gets filled at generation time
      voice: voiceName,
      speed: '1.0',
      pitch: '0',
      style: 'general'
    },
    status: 'pending',
    isExpanded: false
  })
}

const removeTask = (index: number) => {
  tasks.value.splice(index, 1)
}

const generateAll = async () => {
  if (!ttsInput.value || tasks.value.length === 0) return
  
  // Update inputs
  tasks.value.forEach(t => {
    if (t.status === 'pending' || t.status === 'error') {
      t.request.input = ttsInput.value
    }
  })

  // We can process sequentially to not overload backend
  for (const task of tasks.value) {
    if (task.status === 'pending' || task.status === 'error') {
      task.status = 'generating'
      task.error = ''
      try {
        const audioBlob = await generateAudio(task.request)
        task.audioUrl = URL.createObjectURL(audioBlob)
        task.status = 'success'
      } catch (err: any) {
        task.error = err.message
        task.status = 'error'
      }
    }
  }
}


// -- Voice Actors State --
const voices = ref<any[]>([])
const actorLangFilter = ref('Chinese')
const actorGenderFilter = ref('')
const currentAudio = ref<HTMLAudioElement | null>(null)

onMounted(async () => {
  try {
    const res = await fetch('/voices.json')
    if (res.ok) {
      voices.value = await res.json()
    }
  } catch (e) {
    console.error("Failed to load voices", e)
  }

  try {
    const langRes = await fetch('/api/languages')
    if (langRes.ok) {
      languageOptions.value = await langRes.json()
    }
  } catch (e) {
    console.error("Failed to load translate languages", e)
  }
})

const groupedVoices = computed(() => {
  const groups: Record<string, any[]> = {}
  voices.value.forEach(v => {
    const macroLang = v.LocaleName ? v.LocaleName.split(' (')[0] : 'Unknown'
    if (!groups[macroLang]) groups[macroLang] = []
    groups[macroLang].push(v)
  })
  return groups
})

const uniqueVoiceLangs = computed(() => {
  return Object.keys(groupedVoices.value).sort()
})

const mappedActorLangs = computed(() => {
  return uniqueVoiceLangs.value.map(l => ({ value: l, label: l }))
})

const filteredVoices = computed(() => {
  let list = voices.value
  if (actorLangFilter.value) {
    list = groupedVoices.value[actorLangFilter.value] || []
  }
  if (actorGenderFilter.value) {
    list = list.filter(v => v.Gender === actorGenderFilter.value)
  }
  return list
})

const playSample = (shortName: string) => {
  if (currentAudio.value) {
    currentAudio.value.pause()
  }
  currentAudio.value = new Audio(`/previews/${shortName}.mp3`)
  currentAudio.value.play().catch(e => console.error("Preview play failed:", e))
}
</script>

<style scoped>
.panel-title {
  margin-top: 0;
  margin-bottom: 1.5rem;
  font-size: 1.25rem;
  color: var(--primary-color);
}

.box {
  margin-bottom: 1.5rem;
}

.box label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
}

.box-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.box-header label {
  white-space: nowrap;
  margin-bottom: 0;
}

.box-actions {
  display: flex;
  gap: 0.5rem;
  align-items: center;
}

.action-btn {
  padding: 0.4rem 0.8rem;
  font-size: 0.85rem;
  border-radius: 999px; /* Pill shape */
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  text-decoration: none;
}

.btn-icon-small {
  width: 14px;
  height: 14px;
}

.small-select {
  padding: 0.25rem 1.5rem 0.25rem 0.5rem;
  font-size: 0.875rem;
  width: auto;
}

.global-settings {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
  margin-top: 1rem;
  padding: 1rem;
  background-color: var(--bg-color);
  border-radius: var(--radius-md);
}

.setting-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.task-actions {
  margin-top: 1.5rem;
  text-align: center;
}

.generate-btn {
  width: 100%;
  padding: 0.75rem;
  font-size: 1.1rem;
}

.tts-tasks {
  margin-top: 2rem;
  border-top: 1px solid var(--border-color);
  padding-top: 1rem;
}

.tasks-list-container {
  max-height: 400px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding-right: 0.5rem;
}

/* Custom scrollbar for tasks list */
.tasks-list-container::-webkit-scrollbar {
  width: 6px;
}
.tasks-list-container::-webkit-scrollbar-track {
  background: transparent;
}
.tasks-list-container::-webkit-scrollbar-thumb {
  background-color: var(--border-color);
  border-radius: 3px;
}

.task-item {
  background-color: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 1rem;
}

.task-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.task-settings {
  margin-top: 1rem;
}

.task-result {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-top: 1rem;
}

.audio-player {
  flex: 1;
  height: 2.5rem;
}

.task-error {
  color: var(--danger-color);
  font-size: 0.85rem;
  margin-top: 0.5rem;
}

.task-header-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.task-status {
  font-size: 0.85rem;
  font-weight: 500;
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
  background-color: rgba(0,0,0,0.05);
}
.task-status.pending { color: var(--text-secondary); }
.task-status.generating { color: var(--primary-color); background-color: rgba(79, 70, 229, 0.1); }
.task-status.success { color: var(--success-color); background-color: rgba(16, 185, 129, 0.1); }
.task-status.error { color: var(--danger-color); background-color: rgba(239, 68, 68, 0.1); }

.hover-btn {
  background: none;
  border: none;
  color: var(--text-secondary);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  padding: 2px;
}
.hover-btn:hover {
  background-color: rgba(0,0,0,0.05);
  color: var(--text-primary);
}

.btn-remove {
  background: none;
  border: none;
  color: var(--danger-color);
  cursor: pointer;
  font-size: 1.2rem;
}

.filters {
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
  align-items: center;
  flex-wrap: wrap;
}

.gender-toggle {
  display: flex;
  background-color: var(--bg-color);
  border-radius: var(--radius-md);
  padding: 0.25rem;
  flex-shrink: 0;
}

.gender-toggle .btn {
  flex: 1;
  padding: 0.5rem 1rem;
  border-radius: var(--radius-md);
  color: var(--text-secondary);
  white-space: nowrap;
}

.gender-toggle .btn.active {
  background-color: var(--panel-bg);
  color: var(--primary-color);
  box-shadow: var(--shadow-sm);
}

.actor-list {
  max-height: 600px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.actor-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem;
  background-color: var(--bg-color);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
}

.actor-info {
  font-size: 0.9rem;
}

.actor-actions {
  display: flex;
  gap: 0.5rem;
}

.btn-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  border: 1px solid var(--border-color);
  background-color: var(--panel-bg);
  cursor: pointer;
  color: var(--text-primary);
}

.btn-icon:hover {
  background-color: var(--border-color);
}

.btn-icon.add-btn {
  background-color: var(--primary-color);
  color: white;
  border-color: var(--primary-color);
}
.btn-icon.add-btn:hover {
  background-color: var(--primary-hover);
}

.empty-state {
  text-align: center;
  padding: 2rem;
  color: var(--text-secondary);
}

.text-small {
  font-size: 0.8rem;
}

.text-secondary {
  color: var(--text-secondary);
}

.footer {
  margin-top: 2rem;
  margin-bottom: 2rem;
}

.footer-content {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.instructions pre {
  background-color: #1e1e1e;
  color: #d4d4d4;
  padding: 1rem;
  border-radius: var(--radius-md);
  overflow-x: auto;
  font-family: monospace;
}

</style>
