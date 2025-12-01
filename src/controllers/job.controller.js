
import { Op } from 'sequelize';
import { Job, Application, User } from '../models/index.js';

export const listJobs = async (req, res) => {
  try {
    const { q, location, jobType, experienceLevel, skills, salaryMin, salaryMax, page = 1, pageSize = 10 } = req.query;
    const where = {};
    if (q) where.title = { [Op.like]: `%${q}%` };
    if (location) where.location = { [Op.like]: `%${location}%` };
    if (jobType) where.jobType = jobType;
    if (experienceLevel) where.experienceLevel = experienceLevel;
    if (salaryMin || salaryMax) {
      where[Op.and] = [];
      if (salaryMin) where[Op.and].push({ salaryMax: { [Op.gte]: Number(salaryMin) } });
      if (salaryMax) where[Op.and].push({ salaryMin: { [Op.lte]: Number(salaryMax) } });
    }
    // skills filter: job.requiredSkills contains all provided skills
    let parsedSkills = [];
    if (skills) {
      parsedSkills = (Array.isArray(skills) ? skills : String(skills).split(',')).map((s) => s.trim().toLowerCase()).filter(Boolean);
    }
    const offset = (Number(page) - 1) * Number(pageSize);
    const { rows, count } = await Job.findAndCountAll({ where, limit: Number(pageSize), offset, order: [['createdAt', 'DESC']] });

    const filtered = parsedSkills.length
      ? rows.filter((j) => Array.isArray(j.requiredSkills) && parsedSkills.every((s) => j.requiredSkills.map((x) => String(x).toLowerCase()).includes(s)))
      : rows;

    res.json({ items: filtered, total: count });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to list jobs' });
  }
};

export const getJob = async (req, res) => {
  const job = await Job.findByPk(req.params.id, { include: [{ model: User, as: 'employer', attributes: ['id', 'name'] }] });
  if (!job) return res.status(404).json({ message: 'Not found' });
  job.views += 1;
  await job.save();
  res.json(job);
};

export const createJob = async (req, res) => {
  try {
    const employerId = req.user.id;
    const payload = req.body;
    const requiredSkills = payload.requiredSkills ? payload.requiredSkills : [];
    const job = await Job.create({ ...payload, requiredSkills, employerId });
    res.status(201).json(job);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to create job' });
  }
};

export const updateJob = async (req, res) => {
  const job = await Job.findByPk(req.params.id);
  if (!job) return res.status(404).json({ message: 'Not found' });
  if (job.employerId !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
  const payload = req.body;
  if (payload.requiredSkills && typeof payload.requiredSkills === 'string') {
    payload.requiredSkills = payload.requiredSkills.split(',').map((s) => s.trim());
  }
  await job.update(payload);
  res.json(job);
};

export const deleteJob = async (req, res) => {
  const job = await Job.findByPk(req.params.id);
  if (!job) return res.status(404).json({ message: 'Not found' });
  if (job.employerId !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
  await job.destroy();
  res.json({ message: 'Deleted' });
};

export const listMyJobs = async (req, res) => {
  const items = await Job.findAll({ where: { employerId: req.user.id }, order: [['createdAt', 'DESC']] });
  res.json(items);
};

export const listApplicationsForJob = async (req, res) => {
  const job = await Job.findByPk(req.params.id);
  if (!job) return res.status(404).json({ message: 'Not found' });
  if (job.employerId !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
  const applications = await Application.findAll({ where: { jobId: job.id }, include: [{ model: User, as: 'applicant', attributes: ['id', 'name', 'email', 'resumePath', 'profile'] }] });
  res.json(applications);
};

