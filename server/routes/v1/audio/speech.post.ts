import { defineEventHandler, readMultipartFormData, readBody, setResponseHeader, getRequestHeader, createError } from 'h3';
import { getVoice } from '../../../utils/edge-tts';

export default defineEventHandler(async (event) => {
    try {
        let input, voice, speed, pitch, volume, style;

        const contentType = getRequestHeader(event, 'content-type') || '';
        
        if (contentType.includes('multipart/form-data')) {
            const formData = await readMultipartFormData(event);
            if (!formData) {
                throw createError({ statusCode: 400, message: "Invalid form data" });
            }
            
            const filePart = formData.find(p => p.name === 'file');
            const voicePart = formData.find(p => p.name === 'voice');
            const speedPart = formData.find(p => p.name === 'speed');
            const volumePart = formData.find(p => p.name === 'volume');
            const pitchPart = formData.find(p => p.name === 'pitch');
            const stylePart = formData.find(p => p.name === 'style');

            if (filePart) {
                input = filePart.data.toString('utf-8');
                if (filePart.data.length > 500 * 1024) {
                    throw createError({ statusCode: 400, message: "文件大小超过限制（最大500KB）" });
                }
            } else {
                const inputPart = formData.find(p => p.name === 'input');
                if (inputPart) input = inputPart.data.toString('utf-8');
            }
            
            voice = voicePart ? voicePart.data.toString() : 'zh-CN-XiaoxiaoNeural';
            speed = speedPart ? speedPart.data.toString() : '1.0';
            volume = volumePart ? volumePart.data.toString() : '0';
            pitch = pitchPart ? pitchPart.data.toString() : '0';
            style = stylePart ? stylePart.data.toString() : 'general';

        } else {
            const body = await readBody(event);
            input = body.input;
            voice = body.voice || 'zh-CN-XiaoxiaoNeural';
            speed = body.speed || '1.0';
            volume = body.volume || '0';
            pitch = body.pitch || '0';
            style = body.style || 'general';
        }

        if (input && input.length > 10000) {
            throw createError({ statusCode: 400, message: "文本内容过长（最大10000字符）" });
        }

        if (!input || !input.trim()) {
            throw createError({ statusCode: 400, message: "文本内容为空" });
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

        setResponseHeader(event, 'Content-Type', 'audio/mpeg');
        setResponseHeader(event, 'Content-Length', audioBuffer.length.toString());
        
        return audioBuffer;

    } catch (error: any) {
        console.error("Error:", error);
        
        // Return OpenAI-compatible error format
        return {
            error: {
                message: error.message || String(error),
                type: "api_error",
                code: "edge_tts_error"
            }
        };
    }
});
