import { ref } from 'vue'

export interface TTSRequest {
  input: string;
  voice?: string;
  speed?: string;
  volume?: string;
  pitch?: string;
  style?: string;
}

export interface TTSResult {
  id: string;
  request: TTSRequest;
  status: 'pending' | 'generating' | 'success' | 'error';
  audioUrl?: string;
  error?: string;
  isExpanded?: boolean;
}

export function useTTS() {
  const isGenerating = ref(false)

  const generateAudio = async (request: TTSRequest): Promise<Blob> => {
    // The backend endpoint is at /v1/audio/speech
    // We assume backend runs on localhost:3000 by default (as per Express server)
    // Use relative path so it works in production and dynamically resolves to the correct host/port
    const baseUrl = '';
    
    const response = await fetch(`${baseUrl}/v1/audio/speech`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        input: request.input,
        voice: request.voice || 'zh-CN-XiaoxiaoNeural',
        speed: request.speed || '1.0',
        volume: request.volume || '0',
        pitch: request.pitch || '0',
        style: request.style || 'general'
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw new Error(errorData?.error?.message || `HTTP Error ${response.status}`);
    }

    return await response.blob();
  }

  return {
    isGenerating,
    generateAudio
  }
}
