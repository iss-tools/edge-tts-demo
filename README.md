# 🎙️ VoiceCraft - AI-Powered Voice Processing Platform

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fiss-tools%2Fedge-tts-demo)
[![Deploy to Cloudflare Pages](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https%3A%2F%2Fgithub.com%2Fiss-tools%2Fedge-tts-demo)

**[English](README.md)** | **[简体中文](README.zh-CN.md)**

A powerful AI voice processing platform that integrates Text-to-Speech (TTS) functionality. Based on Microsoft Edge TTS, it supports dozens of voice options, providing users with a complete voice processing solution.

> Live Demo: https://tts.pptboard.com

## ✨ Features

- 🗣️ **Text-to-Speech (TTS)** - Powered by Microsoft Edge TTS, supporting 20+ Chinese voices and dozens of foreign languages.
- 🌍 **Multi-language Support** - Fully supports 16 UI languages.
- ⚡ **Instant Generation** - Generates high-quality audio files instantly.
- 🆓 **Completely Free** - No registration required, no usage limits.
- 📱 **Responsive Design** - Perfectly adapts to desktop and mobile devices, with full dark mode support.
- 🎛️ **Rich Parameters** - Adjust speech rate, pitch, and voice styles easily.
- 📥 **Downloadable Audio** - Generated audio can be directly downloaded in MP3 format.
- 🔗 **API Compatibility** - Fully compatible with the OpenAI TTS API format.

## 🚀 One-Click Deployment

You can quickly deploy the **frontend UI** of this project using the buttons below:

### Deploy to Vercel
The repository includes a `vercel.json` configuration file. Simply click the Vercel button above to deploy. Vercel will automatically detect and build the Nuxt project, as well as the Serverless API (if available).

### Deploy to Cloudflare Pages
The repository includes a `wrangler.toml` configuration file. Click the Cloudflare button above to deploy the frontend globally via Cloudflare Pages.

---

## 🎯 Quick Start (Local Development)

### Requirements
- Node.js (v18+)
- pnpm (v8+)

### Installation & Run
```bash
# Clone the repository
git clone https://github.com/iss-tools/edge-tts-demo.git
cd edge-tts-demo

# Install dependencies
pnpm install

# Start the development server (runs both Nuxt frontend and Express backend)
pnpm dev
```
- Frontend UI: `http://localhost:3001`
- Backend API: `http://localhost:3000`

## 🔌 API Usage

The backend provides a fully OpenAI-compatible Text-to-Speech endpoint at `/v1/audio/speech`.

```bash
# cURL Example
curl -X POST "http://localhost:3000/v1/audio/speech" \
  -H "Content-Type: application/json" \
  -d '{
    "input": "Hello, this is a test",
    "voice": "en-US-AriaNeural",
    "speed": 1.0,
    "pitch": "0"
  }' \
  --output speech.mp3
```

## 🤝 Contributing
Issues and Pull Requests are always welcome!

## 📄 License
MIT License
