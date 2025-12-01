import fs from 'fs';
import pdf from 'pdf-parse';

export async function extractTextFromFile(filePath) {
  const data = fs.readFileSync(filePath);
  // try pdf parse, if fails, return utf-8 text
  try {
    const parsed = await pdf(data);
    if (parsed.text && parsed.text.trim().length > 0) return parsed.text;
  } catch {
    // ignore
  }
  try {
    return data.toString('utf-8');
  } catch {
    return '';
  }
}

