import { sequelize } from '../setup/db.js';
import { User } from './User.js';
import { ParsedProfile } from './ParsedProfile.js';
import { Job } from './Job.js';
import { Application } from './Application.js';
import { Course } from './Course.js';
import { Enrollment } from './Enrollment.js';
import { MentorshipSlot } from './MentorshipSlot.js';

// Associations
User.hasOne(ParsedProfile, { foreignKey: 'userId', as: 'parsedProfile', onDelete: 'CASCADE' });
ParsedProfile.belongsTo(User, { foreignKey: 'userId' });

User.hasMany(Job, { foreignKey: 'employerId', as: 'jobs' });
Job.belongsTo(User, { foreignKey: 'employerId', as: 'employer' });

User.hasMany(Application, { foreignKey: 'userId', as: 'applications' });
Application.belongsTo(User, { foreignKey: 'userId', as: 'applicant' });
Job.hasMany(Application, { foreignKey: 'jobId', as: 'applications' });
Application.belongsTo(Job, { foreignKey: 'jobId', as: 'job' });

User.hasMany(Course, { foreignKey: 'trainerId', as: 'courses' });
Course.belongsTo(User, { foreignKey: 'trainerId', as: 'trainer' });

User.belongsToMany(Course, { through: Enrollment, foreignKey: 'userId', otherKey: 'courseId', as: 'enrolledCourses' });
Course.belongsToMany(User, { through: Enrollment, foreignKey: 'courseId', otherKey: 'userId', as: 'students' });

User.hasMany(MentorshipSlot, { foreignKey: 'trainerId', as: 'mentorshipSlots' });
MentorshipSlot.belongsTo(User, { foreignKey: 'trainerId', as: 'trainer' });

export {
  sequelize,
  User,
  ParsedProfile,
  Job,
  Application,
  Course,
  Enrollment,
  MentorshipSlot
};

