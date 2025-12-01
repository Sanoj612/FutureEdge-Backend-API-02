import OpenAI from 'openai';

let client = null;
export function getOpenAI() {
  if (!client) client = new OpenAI({ apiKey: process.env.GEMINI_API_KEY }); // Use GEMINI_API_KEY
  return client;
}

export async function extractProfileFromText(text) {
  const prompt = `Extract from the resume the following fields as JSON with keys skills (array of strings), experienceYears (integer), jobTitles (array of strings).
Resume:\n"""
${text.slice(0, 6000)}
"""`;
  try {
    const openai = getOpenAI();
    const resp = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: 'You extract structured data as strict JSON only.' },
        { role: 'user', content: prompt }
      ],
      temperature: 0
    });
    const content = resp.choices?.[0]?.message?.content || '{}';
    let data;
    try { data = JSON.parse(content); } catch { data = {}; }
    const skills = Array.isArray(data.skills) ? data.skills : [];
    const jobTitles = Array.isArray(data.jobTitles) ? data.jobTitles : [];
    const experienceYears = Number.isFinite(Number(data.experienceYears)) ? Number(data.experienceYears) : null;
    return { skills, jobTitles, experienceYears };
  } catch (err) {
    console.error('OpenAI error', err.message);
    return { skills: [], jobTitles: [], experienceYears: null };
  }
}

export function scoreJobRelevance(job, skills, experienceYears) {
  // SAFE parsing of job.requiredSkills
  let jobSkills = [];
  if (Array.isArray(job.requiredSkills)) jobSkills = job.requiredSkills.map(s => String(s).toLowerCase());
  else if (typeof job.requiredSkills === 'string') {
    try {
      const parsed = JSON.parse(job.requiredSkills);
      jobSkills = Array.isArray(parsed) ? parsed.map(s => String(s).toLowerCase()) : job.requiredSkills.split(',').map(s => s.trim().toLowerCase());
    } catch {
      jobSkills = job.requiredSkills.split(',').map(s => s.trim().toLowerCase());
    }
  }

  // SAFE parsing of seeker skills
  const seeker = Array.isArray(skills)
    ? skills.map(s => String(s).toLowerCase())
    : typeof skills === 'string'
      ? skills.split(',').map(s => s.trim().toLowerCase())
      : [];

  const overlap = seeker.filter(s => jobSkills.includes(s)).length;

  let expScore = 0;
  if (experienceYears != null) {
    const lvl = String(job.experienceLevel || '').toLowerCase();
    if (lvl.includes('senior')) expScore = experienceYears >= 5 ? 2 : -1;
    else if (lvl.includes('mid')) expScore = experienceYears >= 2 ? 1 : 0;
    else expScore = 0.5; // entry/unknown
  }

  return overlap * 2 + expScore + (job.views ? Math.min(job.views / 100, 1) : 0);
}
