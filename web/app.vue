<script setup>
import { useI18n } from 'vue-i18n'
import { useSeoMeta } from '#imports'

const { t } = useI18n()

useSeoMeta({
  title: () => t('seo.metaTitle'),
  description: () => t('seo.metaDesc'),
  keywords: () => t('seo.metaKeywords')
})
</script>

<template>
  <div class="app-root">
    <NuxtPage />

    <!-- SEO & Info Footer -->
    <footer class="seo-footer">
      <div class="narrow-container">
        <template v-if="$route.path === '/'">
          
          <!-- API Documentation Section -->
          <div class="api-section panel">
            <h2>{{ $t('seo.apiTitle') }}</h2>
            <p>{{ $t('seo.apiDesc') }}</p>
            
            <div class="api-code-block">
              <div class="code-header">cURL Example</div>
              <pre><code>curl -X POST http://localhost:3000/v1/audio/speech \
  -H "Content-Type: application/json" \
  -d '{
    "model": "tts-1",
    "input": "你好，这是一段通过 API 生成的语音。",
    "voice": "zh-CN-XiaoxiaoNeural"
  }' \
  --output speech.mp3</code></pre>
            </div>
          </div>

          <div class="seo-content-margin"/>
          <h2>{{ $t('seo.title') }}</h2>
          <p>{{ $t('seo.desc1') }}</p>

        <div class="features-section">
          <h3>{{ $t('seo.featuresTitle') }}</h3>
          <ul>
            <li>{{ $t('seo.feature1') }}</li>
            <li>{{ $t('seo.feature2') }}</li>
            <li>{{ $t('seo.feature3') }}</li>
            <li>{{ $t('seo.feature4') }}</li>
            <li>{{ $t('seo.feature5') }}</li>
            <li>{{ $t('seo.feature6') }}</li>
            <li>{{ $t('seo.feature7') }}</li>
          </ul>
        </div>

        <div class="how-to-section">
          <h3>{{ $t('seo.howToTitle') }}</h3>
          <ol>
            <li><strong>{{ $t('seo.howTo1') }}</strong> {{ $t('seo.howTo1Desc') }}</li>
            <li><strong>{{ $t('seo.howTo2') }}</strong> {{ $t('seo.howTo2Desc') }}</li>
            <li><strong>{{ $t('seo.howTo3') }}</strong> {{ $t('seo.howTo3Desc') }}</li>
            <li><strong>{{ $t('seo.howTo4') }}</strong> {{ $t('seo.howTo4Desc') }}</li>
            <li><strong>{{ $t('seo.howTo5') }}</strong> {{ $t('seo.howTo5Desc') }}</li>
          </ol>
          <p>{{ $t('seo.desc2') }}</p>
        </div>

        <div class="faq-section">
          <h3>{{ $t('seo.faqTitle') }}</h3>
          
          <div class="faq-item">
            <h4>{{ $t('seo.faq1Q') }}</h4>
            <p>{{ $t('seo.faq1A') }}</p>
          </div>

          <div class="faq-item">
            <h4>{{ $t('seo.faq2Q') }}</h4>
            <p>{{ $t('seo.faq2A') }}</p>
          </div>

          <div class="faq-item">
            <h4>{{ $t('seo.faq3Q') }}</h4>
            <p>{{ $t('seo.faq3A') }}</p>
          </div>

          <div class="faq-item">
            <h4>{{ $t('seo.faq4Q') }}</h4>
            <p>{{ $t('seo.faq4A') }}</p>
          </div>

          <div class="faq-item">
            <h4>{{ $t('seo.faq5Q') }}</h4>
            <p>{{ $t('seo.faq5A') }}</p>
          </div>

          <div class="faq-item">
            <h4>{{ $t('seo.faq6Q') }}</h4>
            <p>{{ $t('seo.faq6A') }}</p>
          </div>

          <div class="faq-item">
            <h4>{{ $t('seo.faq7Q') }}</h4>
            <p>{{ $t('seo.faq7A') }}</p>
          </div>

          <div class="faq-item">
            <h4>{{ $t('seo.faq8Q') }}</h4>
            <p>{{ $t('seo.faq8A') }}</p>
          </div>
        </div>
        </template>
        
        <!-- Footer Links -->
        <div class="footer-links">
           <span>&copy; 2026 Edge-TTS Demo</span>
           <a href="/sitemap.xml" target="_blank">Sitemap</a>
           <NuxtLink to="/privacy">Privacy</NuxtLink>
           <a href="https://github.com/iss-tools/edge-tts-demo" target="_blank" rel="noopener noreferrer">GitHub</a>
         </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.api-section {
  margin-bottom: 3rem;
  padding: 2rem;
  background-color: var(--panel-bg);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
}

.api-section h2 {
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
}

.api-code-block {
  background-color: #1e1e1e;
  border-radius: var(--radius-md);
  overflow: hidden;
  margin-top: 1.5rem;
}

.code-header {
  background-color: #2d2d2d;
  color: #a3a3a3;
  padding: 0.5rem 1rem;
  font-size: 0.85rem;
  font-family: monospace;
}

.api-code-block pre {
  margin: 0;
  padding: 1rem;
  overflow-x: auto;
}

.api-code-block code {
  color: #d4d4d4;
  font-family: 'Courier New', Courier, monospace;
  font-size: 0.9rem;
  line-height: 1.5;
}

.seo-content-margin {
  height: 2rem;
}

.seo-footer {
  padding: 3rem 1.5rem;
  background-color: rgba(0, 0, 0, 0.03);
  border-top: 1px solid var(--border-color);
  color: var(--text-secondary);
}

html.dark .seo-footer {
  background-color: rgba(255, 255, 255, 0.02);
}

.seo-footer h2 {
  font-size: 1.8rem;
  color: var(--text-primary);
  margin-bottom: 1rem;
}

.seo-footer h3 {
  font-size: 1.4rem;
  color: var(--text-primary);
  margin-top: 2rem;
  margin-bottom: 1rem;
}

.seo-footer h4 {
  font-size: 1.1rem;
  color: var(--text-primary);
  margin-top: 1.5rem;
  margin-bottom: 0.5rem;
}

.seo-footer p {
  line-height: 1.6;
  margin-bottom: 1rem;
}

.features-section ul,
.how-to-section ol {
  padding-left: 1.5rem;
  margin-bottom: 1.5rem;
  line-height: 1.6;
}

.features-section li,
.how-to-section li {
  margin-bottom: 0.5rem;
}

.faq-item {
  margin-bottom: 0.5rem;
}

.footer-links {
  display: flex;
  justify-content: center;
  gap: 1.5rem;
  margin-top: 3rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--border-color);
  color: var(--text-secondary);
  font-size: 0.9rem;
}

.footer-links a {
  color: var(--text-secondary);
  text-decoration: none;
}

.footer-links a:hover {
  color: var(--primary-color);
}
</style>
