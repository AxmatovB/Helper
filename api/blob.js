// Brauzerga Blob'ga to'g'ridan-to'g'ri yuklash uchun qisqa muddatli ruxsat beradi.
import { handleUpload } from '@vercel/blob/client';

const MAX = 50 * 1024 * 1024;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Faqat POST' });
  }
  try {
    const json = await handleUpload({
      body: req.body,
      request: req,
      onBeforeGenerateToken: async (pathname) => {
        // Faqat sayt ishlatadigan papkaga ruxsat
        if (!String(pathname).startsWith('uploads/')) throw new Error('Noto\'g\'ri yo\'l');
        return { maximumSizeInBytes: MAX, addRandomSuffix: true };
      },
      onUploadCompleted: async () => {},
    });
    res.status(200).json(json);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
}
