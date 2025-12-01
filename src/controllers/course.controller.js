import { Course, Enrollment, MentorshipSlot } from '../models/index.js';

// Courses
export const listCourses = async (req, res) => {
  const items = await Course.findAll({ order: [['createdAt', 'DESC']] });
  res.json(items);
};

export const createCourse = async (req, res) => {
  try {
    const trainerId = req.user.id;
    const payload = req.body;
    const course = await Course.create({ ...payload, trainerId });
    res.status(201).json(course);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to create course' });
  }
};

export const updateCourse = async (req, res) => {
  const course = await Course.findByPk(req.params.id);
  if (!course) return res.status(404).json({ message: 'Not found' });
  if (course.trainerId !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
  await course.update(req.body);
  res.json(course);
};

export const deleteCourse = async (req, res) => {
  const course = await Course.findByPk(req.params.id);
  if (!course) return res.status(404).json({ message: 'Not found' });
  if (course.trainerId !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
  await course.destroy();
  res.json({ message: 'Deleted' });
};

// Enrollment
export const enroll = async (req, res) => {
  const courseId = req.params.id;
  const exists = await Enrollment.findOne({ where: { userId: req.user.id, courseId } });
  if (exists) return res.status(409).json({ message: 'Already enrolled' });
  const enr = await Enrollment.create({ userId: req.user.id, courseId });
  res.status(201).json(enr);
};

export const myEnrollments = async (req, res) => {
  const items = await Enrollment.findAll({ where: { userId: req.user.id } });
  res.json(items);
};

// Mentorship slots
export const listSlots = async (req, res) => {
  const items = await MentorshipSlot.findAll({ order: [['timeSlot', 'ASC']] });
  res.json(items);
};

export const createSlot = async (req, res) => {
  const trainerId = req.user.id;
  const { timeSlot } = req.body;
  const slot = await MentorshipSlot.create({ trainerId, timeSlot });
  res.status(201).json(slot);
};

export const bookSlot = async (req, res) => {
  const slot = await MentorshipSlot.findByPk(req.params.id);
  if (!slot) return res.status(404).json({ message: 'Not found' });
  if (slot.isBooked) return res.status(409).json({ message: 'Already booked' });
  slot.isBooked = true;
  slot.bookedByUserId = req.user.id;
  await slot.save();
  res.json(slot);
};

