import translate from 'google-translate-api-x';

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event);
    const { text, targetLang = 'en' } = body;

    if (!text) {
      return { translatedText: '' };
    }

    const res = await translate(text, { to: targetLang });
    return { translatedText: res.text };
  } catch (error: any) {
    console.error('Translation error:', error);
    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Translation failed'
    });
  }
});
