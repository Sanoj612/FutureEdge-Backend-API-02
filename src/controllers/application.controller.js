import { Application, Job } from '../models/index.js';

export const applyToJob = async (req, res) => {
  try {
    const { jobId } = req.body;
    const job = await Job.findByPk(jobId);
    if (!job) return res.status(404).json({ message: 'Job not found' });
    const existing = await Application.findOne({ where: { userId: req.user.id, jobId } });
    if (existing) return res.status(409).json({ message: 'Already applied' });
    const application = await Application.create({ userId: req.user.id, jobId, status: 'Applied' });
    res.status(201).json(application);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to apply' });
  }
};

export const listMyApplications = async (req, res) => {
  const items = await Application.findAll({ where: { userId: req.user.id }, order: [['createdAt', 'DESC']] });
  res.json(items);
};

export const updateStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body; // Shortlisted, Rejected, Hired
  const application = await Application.findByPk(id);
  if (!application) return res.status(404).json({ message: 'Not found' });
  const job = await Job.findByPk(application.jobId);
  if (!job || job.employerId !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
  application.status = status;
  await application.save();
  res.json(application);
};

