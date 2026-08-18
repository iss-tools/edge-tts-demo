import fs from 'fs';
import path from 'path';
import { getVoice } from './edge-tts.js';

const VOICES_FILE = path.join(process.cwd(), '../web/src/assets/voices.json');
const OUTPUT_DIR = path.join(process.cwd(), '../web/public/previews');

async function main() {
    if (!fs.existsSync(OUTPUT_DIR)) {
        fs.mkdirSync(OUTPUT_DIR, { recursive: true });
    }

    const voices = JSON.parse(fs.readFileSync(VOICES_FILE, 'utf-8'));
    console.log(`Loaded ${voices.length} voices.`);

    // To prevent rate limiting, we will run concurrency = 3
    const CONCURRENCY = 3;
    let index = 0;

    async function worker() {
        while (index < voices.length) {
            const i = index++;
            const voice = voices[i];
            const shortName = voice.ShortName;
            const filePath = path.join(OUTPUT_DIR, `${shortName}.mp3`);

            if (fs.existsSync(filePath)) {
                console.log(`[${i + 1}/${voices.length}] Skipping ${shortName}, already exists.`);
                continue;
            }

            try {
                // Determine appropriate preview text based on locale
                let text = "Hello, I am " + (voice.FriendlyName.split(' ')[1] || "your assistant");
                if (voice.Locale.startsWith('zh-')) {
                    text = "你好，我是" + (voice.FriendlyName.split(' ')[1] || "智能语音助手");
                } else if (voice.Locale.startsWith('ja-')) {
                    text = "こんにちは、私は" + (voice.FriendlyName.split(' ')[1] || "アシスタント") + "です";
                } else if (voice.Locale.startsWith('ko-')) {
                    text = "안녕하세요, 저는 " + (voice.FriendlyName.split(' ')[1] || "어시스턴트") + "입니다";
                }

                console.log(`[${i + 1}/${voices.length}] Generating ${shortName}...`);
                const audioBuffer = await getVoice(text, shortName);
                fs.writeFileSync(filePath, audioBuffer);
                
                // Small delay to prevent strict rate limit trigger
                await new Promise(r => setTimeout(r, 300));
            } catch (err: any) {
                console.error(`[${i + 1}/${voices.length}] Error generating ${shortName}: ${err.message}`);
            }
        }
    }

    const workers = [];
    for (let i = 0; i < CONCURRENCY; i++) {
        workers.push(worker());
    }

    await Promise.all(workers);
    console.log('Finished generating previews.');
}

main().catch(console.error);
