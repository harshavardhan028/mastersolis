import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema({
  jobId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Job',
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  resumePath: String,
  extracted: {
    skills: [String],
    edu: String,
    expYears: Number,
  },
  score: {
    type: Number,
    default: 0,
  },
  status: {
    type: String,
    enum: ['new', 'reviewing', 'shortlisted', 'rejected'],
    default: 'new',
  },
  aiError: {
    type: String,
    default: null,
  },
  emailSent: {
    type: Boolean,
    default: false,
  },
  emailPreviewUrl: {
    type: String,
    default: null,
  },
  emailTemplateUsed: {
    type: String,
    default: null,
  },
  emailError: {
    type: String,
    default: null,
  },
}, { timestamps: true });

export const Application = mongoose.model('Application', applicationSchema);
