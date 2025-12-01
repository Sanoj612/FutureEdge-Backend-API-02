import { User, ParsedProfile, Job } from '../models/index.js';
import { extractTextFromFile } from '../services/resumeParser.js';
import { extractProfileFromText, scoreJobRelevance } from '../services/aiService.js';

export const parseResume = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
    const path = req.file.path;
    const text = await extractTextFromFile(path);
    const { skills, jobTitles, experienceYears } = await extractProfileFromText(text);
    const [parsed] = await ParsedProfile.findOrCreate({ where: { userId: req.user.id }, defaults: { userId: req.user.id } });
    parsed.skills = skills;
    parsed.jobTitles = jobTitles;
    parsed.experienceYears = experienceYears;
    await parsed.save();
    res.json({ message: 'Parsed', parsedProfile: parsed });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to parse resume' });
  }
};

export const recommendJobs = async (req, res) => {
  try {
    const parsed = await ParsedProfile.findOne({ where: { userId: req.user.id } });
    if (!parsed) return res.status(404).json({ message: 'No parsed profile found' });
    const jobs = await Job.findAll();
    const scored = jobs.map((j) => ({ job: j, score: scoreJobRelevance(j, parsed.skills, parsed.experienceYears) }));
    scored.sort((a, b) => b.score - a.score);
    res.json(scored.slice(0, 50).map((x) => x.job));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to recommend jobs' });
  }
};

