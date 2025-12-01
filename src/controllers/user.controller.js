import { User, ParsedProfile } from '../models/index.js';

export const me = async (req, res) => {
  const user = await User.findByPk(req.user.id, { include: [{ model: ParsedProfile, as: 'parsedProfile' }] });
  res.json({ id: user.id, name: user.name, email: user.email, role: user.role, status: user.status, profile: user.profile, resumePath: user.resumePath, parsedProfile: user.parsedProfile });
};

export const updateProfile = async (req, res) => {
  try {
    const { profile } = req.body;
    const user = await User.findByPk(req.user.id);
    user.profile = profile;
    await user.save();
    res.json({ message: 'Profile updated', profile: user.profile });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to update profile' });
  }
};

export const uploadResume = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
    const user = await User.findByPk(req.user.id);
    user.resumePath = `/uploads/${req.file.filename}`;
    await user.save();
    res.json({ message: 'Resume uploaded', path: user.resumePath });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to upload resume' });
  }
};

