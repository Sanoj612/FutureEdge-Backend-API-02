import { fn, col, literal } from 'sequelize';
import { User, Job, Application, Course, ParsedProfile } from '../models/index.js';

export const listUsers = async (req, res) => {
  const { role } = req.query;
  const where = {};
  if (role) where.role = role;
  const users = await User.findAll({ where, attributes: ['id', 'name', 'email', 'role', 'status'] });
  res.json(users);
};

export const listJobs = async (req, res) => {
  const items = await Job.findAll();
  res.json(items);
};

export const listApplications = async (req, res) => {
  const items = await Application.findAll();
  res.json(items);
};

export const listCourses = async (req, res) => {
  const items = await Course.findAll();
  res.json(items);
};

export const setUserStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body; // active|blocked
  const user = await User.findByPk(id);
  if (!user) return res.status(404).json({ message: 'Not found' });
  user.status = status;
  await user.save();
  res.json({ id: user.id, status: user.status });
};

export const removeJob = async (req, res) => {
  const job = await Job.findByPk(req.params.id);
  if (!job) return res.status(404).json({ message: 'Not found' });
  await job.destroy();
  res.json({ message: 'Removed' });
};

export const analytics = async (req, res) => {
  const totalByRole = await User.findAll({
    attributes: ['role', [fn('COUNT', col('role')), 'count']],
    group: ['role']
  });
  const totalJobs = await Job.count();
  const totalApplications = await Application.count();
  // Popular skills from ParsedProfile.skills JSON array
  const parsed = await ParsedProfile.findAll({ attributes: ['skills'] });
  const freq = {};
  parsed.forEach((p) => {
    (p.skills || []).forEach((s) => {
      const key = String(s).toLowerCase().trim();
      if (!key) return;
      freq[key] = (freq[key] || 0) + 1;
    });
  });
  const popularSkills = Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 20)
    .map(([skill, count]) => ({ skill, count }));

  res.json({ totalByRole, totalJobs, totalApplications, popularSkills });
};

