import { defineEventHandler, readMultipartFormData, createError } from 'h3';
import { handleAudioTranscription } from '../../../utils/stt';

export default defineEventHandler(async (event) => {
    try {
        const formData = await readMultipartFormData(event);
        if (!formData) {
            throw createError({ statusCode: 400, message: "Invalid form data" });
        }
        
        const filePart = formData.find(p => p.name === 'file');
        const tokenPart = formData.find(p => p.name === 'token');
        
        if (!filePart || !filePart.data) {
            throw createError({ statusCode: 400, message: "未找到音频文件" });
        }
        
        // Mocking the Express Multer file object for handleAudioTranscription
        const reqFile = {
            buffer: filePart.data,
            originalname: filePart.filename || 'audio.mp3',
            mimetype: filePart.type || 'audio/mpeg'
        };

        const allowedTypes = [
            'audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/m4a', 'audio/flac', 'audio/aac',
            'audio/ogg', 'audio/webm', 'audio/amr', 'audio/3gpp', 'application/octet-stream'
        ];
        
        const isValidType = allowedTypes.some(type => 
            reqFile.mimetype.includes(type) || 
            reqFile.originalname.toLowerCase().match(/\.(mp3|wav|m4a|flac|aac|ogg|webm|amr|3gp)$/i)
        );

        if (!isValidType) {
            throw createError({ statusCode: 400, message: "不支持的音频文件格式" });
        }

        const token = (tokenPart ? tokenPart.data.toString() : null) || process.env.SILICONFLOW_API_KEY || 'sk-wtldsvuprmwltxpbspbmawtolbacghzawnjhtlzlnujjkfhh';
        
        const transcriptionResult = await handleAudioTranscription(reqFile, token);
        return transcriptionResult;

    } catch (error: any) {
        console.error("Audio transcription error:", error);
        
        // Return OpenAI-compatible error format
        const status = error.status || 500;
        event.node.res.statusCode = status;
        
        return {
            error: {
                message: error.message || String(error),
                type: "api_error",
                code: "transcription_error"
            }
        };
    }
});
