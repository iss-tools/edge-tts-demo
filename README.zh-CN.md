# 🎙️ VoiceCraft - AI驱动的语音处理平台

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fiss-tools%2Fedge-tts-demo)
[![Deploy to Cloudflare Pages](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https%3A%2F%2Fgithub.com%2Fiss-tools%2Fedge-tts-demo)

**[English](README.md)** | **[简体中文](README.zh-CN.md)**

一个功能强大的AI语音处理平台，集成了文字转语音(TTS)功能。基于Microsoft Edge TTS，支持数十种语音选项，为用户提供完整的语音处理解决方案。

> 直接使用: https://tts.pptboard.com

## ✨ 特性

- 🗣️ **文字转语音(TTS)** - 基于Microsoft Edge TTS，支持20+种中文语音以及数十种外语
- 🌍 **多语言支持** - 完美支持16种界面语言
- ⚡ **秒速生成** - 快速生成高质量语音文件和转录文本
- 🆓 **完全免费** - 无需注册，无使用限制
- 📱 **响应式设计** - 完美适配桌面端和移动端，支持暗黑模式
- 🎛️ **丰富参数** - 支持语速、音调、语音风格等多种调节
- 📥 **支持下载** - 生成的音频可直接下载为 MP3 格式
- 🔗 **API 兼容** - 兼容 OpenAI TTS API 格式

## 🚀 一键部署

你可以通过以下按钮一键部署该项目的**前端 UI**：

### 部署到 Vercel
项目根目录已经包含了 `vercel.json` 配置。点击上方 Vercel 按钮即可一键部署，Vercel 会自动识别并构建 Nuxt 项目，以及 Serverless API（如果可用）。

### 部署到 Cloudflare Pages
项目根目录已经包含了 `wrangler.toml` 配置。点击上方 Cloudflare 按钮即可将前端通过 Cloudflare Pages 进行全球边缘部署。

---

## 🎯 快速开始 (本地开发)

### 环境要求
- Node.js (v18+)
- pnpm (v8+)

### 安装与运行
```bash
# 克隆仓库
git clone https://github.com/iss-tools/edge-tts-demo.git
cd edge-tts-demo

# 安装依赖
pnpm install

# 启动开发服务器 (同时启动 Nuxt 和 Express 后端)
pnpm dev
```
- 前端页面: `http://localhost:3001`
- 后端 API: `http://localhost:3000`

## 🔌 API 调用

项目后端提供了一个完全兼容 OpenAI 格式的文字转语音接口 `/v1/audio/speech`。

```bash
# cURL 调用示例
curl -X POST "http://localhost:3000/v1/audio/speech" \
  -H "Content-Type: application/json" \
  -d '{
    "input": "你好，这是一个测试",
    "voice": "zh-CN-XiaoxiaoNeural",
    "speed": 1.0,
    "pitch": "0"
  }' \
  --output speech.mp3
```

## 🤝 贡献
欢迎提交 Issue 和 Pull Request！

## 📄 许可证
MIT License

