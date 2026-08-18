export async function handleAudioTranscription(file: Express.Multer.File, token: string) {
    const formData = new FormData();
    const blob = new Blob([file.buffer], { type: file.mimetype });
    
    // @ts-ignore
    formData.append('file', blob, file.originalname);
    formData.append('model', 'FunAudioLLM/SenseVoiceSmall');

    const apiResponse = await fetch('https://api.siliconflow.cn/v1/audio/transcriptions', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${token}`
        },
        body: formData
    });

    if (!apiResponse.ok) {
        const errorText = await apiResponse.text();
        console.error('硅基流动API错误:', apiResponse.status, errorText);
        
        let errorMessage = '语音转录服务暂时不可用';
        
        if (apiResponse.status === 401) {
            errorMessage = 'API Token无效，请检查您的配置';
        } else if (apiResponse.status === 429) {
            errorMessage = '请求过于频繁，请稍后再试';
        } else if (apiResponse.status === 413) {
            errorMessage = '音频文件太大，请选择较小的文件';
        }

        const error: any = new Error(errorMessage);
        error.status = apiResponse.status;
        throw error;
    }

    return await apiResponse.json();
}
