import express from 'express';
import cors from 'cors';
import multer from 'multer';
import dotenv from 'dotenv';
import { getVoice } from './edge-tts.js';
import { handleAudioTranscription } from './stt.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// Enable CORS
app.use(cors());

// Parse JSON bodies
app.use(express.json());

// Setup Multer for file uploads (max 10MB)
const upload = multer({
    limits: {
        fileSize: 10 * 1024 * 1024
    }
});

app.post('/v1/audio/speech', upload.single('file'), async (req, res) => {
    try {
        let input, voice, speed, pitch, volume, style;

        if (req.file) {
            // Upload from file
            input = req.file.buffer.toString('utf-8');
            voice = req.body.voice || 'zh-CN-XiaoxiaoNeural';
            speed = req.body.speed || '1.0';
            volume = req.body.volume || '0';
            pitch = req.body.pitch || '0';
            style = req.body.style || 'general';

            if (req.file.size > 500 * 1024) {
                return res.status(400).json({ error: { message: "文件大小超过限制（最大500KB）" } });
            }
            if (input.length > 10000) {
                return res.status(400).json({ error: { message: "文本内容过长（最大10000字符）" } });
            }
        } else {
            // JSON body
            ({ input, voice = 'zh-CN-XiaoxiaoNeural', speed = '1.0', volume = '0', pitch = '0', style = 'general' } = req.body);
        }

        if (!input || !input.trim()) {
            return res.status(400).json({ error: { message: "文本内容为空" } });
        }

        const rate = parseInt(String((parseFloat(speed) - 1.0) * 100));
        const numVolume = parseInt(String(parseFloat(volume) * 100));
        const numPitch = parseInt(pitch);

        const audioBuffer = await getVoice(
            input,
            voice,
            rate >= 0 ? `+${rate}%` : `${rate}%`,
            numPitch >= 0 ? `+${numPitch}Hz` : `${numPitch}Hz`,
            numVolume >= 0 ? `+${numVolume}%` : `${numVolume}%`,
            style,
            "audio-24khz-48kbitrate-mono-mp3"
        );

        res.set({
            'Content-Type': 'audio/mpeg',
            'Content-Length': audioBuffer.length
        });
        res.send(audioBuffer);

    } catch (error: any) {
        console.error("Error:", error);
        res.status(500).json({
            error: {
                message: error.message || String(error),
                type: "api_error",
                code: "edge_tts_error"
            }
        });
    }
});

app.post('/v1/audio/transcriptions', upload.single('file'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: { message: "未找到音频文件" } });
        }

        const allowedTypes = [
            'audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/m4a', 'audio/flac', 'audio/aac',
            'audio/ogg', 'audio/webm', 'audio/amr', 'audio/3gpp', 'application/octet-stream'
        ];
        
        const isValidType = allowedTypes.some(type => 
            req.file!.mimetype.includes(type) || 
            req.file!.originalname.toLowerCase().match(/\.(mp3|wav|m4a|flac|aac|ogg|webm|amr|3gp)$/i)
        );

        if (!isValidType) {
            return res.status(400).json({ error: { message: "不支持的音频文件格式" } });
        }

        const token = req.body.token || process.env.SILICONFLOW_API_KEY || 'sk-wtldsvuprmwltxpbspbmawtolbacghzawnjhtlzlnujjkfhh';
        
        const transcriptionResult = await handleAudioTranscription(req.file, token);
        res.json(transcriptionResult);

    } catch (error: any) {
        console.error("Audio transcription error:", error);
        const status = error.status || 500;
        res.status(status).json({
            error: {
                message: error.message || String(error),
                type: "api_error",
                code: "transcription_error"
            }
        });
    }
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});
