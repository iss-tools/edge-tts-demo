<template>
  <div class="narrow-container page-content">
    <Header />
    <main class="panel content-panel">
      <h1>Privacy Policy</h1>
      <p>Last updated: August 2026</p>
      
      <section>
        <h2>1. Introduction</h2>
        <p>Welcome to Edge-TTS Demo. This Privacy Policy explains how we collect, use, and protect your information when you use our text-to-speech service.</p>
      </section>

      <section>
        <h2>2. Information We Collect</h2>
        <p>We do not collect or store any personal data. This is a demonstration project. The text you submit for text-to-speech conversion is processed in real-time and is not stored on our servers after the audio is generated.</p>
      </section>

      <section>
        <h2>3. Third-Party Services</h2>
        <p>This service interacts with third-party text-to-speech APIs (e.g., Microsoft Edge TTS) to generate the audio. By using this service, your text data is temporarily sent to these providers solely for the purpose of audio generation.</p>
      </section>

      <section>
        <h2>4. Cookies</h2>
        <p>We may use local storage or cookies solely to remember your UI preferences (like Dark/Light mode or language selection). We do not use tracking or advertising cookies.</p>
      </section>

      <section>
        <h2>5. Changes to this Policy</h2>
        <p>We may update our Privacy Policy from time to time. Any changes will be posted on this page.</p>
      </section>
      
      <div class="back-link">
        <NuxtLink to="/" class="btn btn-primary">Back to Home</NuxtLink>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import Header from '~/components/Header.vue'
</script>

<style scoped>
.page-content {
  padding-top: 2rem;
  padding-bottom: 4rem;
}

.content-panel {
  padding: 3rem;
  margin-top: 2rem;
  min-height: 100vh;
  color: var(--text-primary);
}

h1 {
  font-size: 2rem;
  margin-bottom: 0.5rem;
}

h2 {
  font-size: 1.3rem;
  margin-top: 2rem;
  margin-bottom: 1rem;
  color: var(--text-primary);
}

p {
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 1rem;
}

.back-link {
  margin-top: 3rem;
  padding-top: 2rem;
  border-top: 1px solid var(--border-color);
}
</style>
