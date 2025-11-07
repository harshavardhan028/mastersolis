import mongoose from 'mongoose';

const contactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  message: {
    type: String,
    required: true,
  },
  aiReply: String,
  status: {
    type: String,
    enum: ['new', 'responded', 'archived'],
    default: 'new',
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
  aiError: {
    type: String,
    default: null,
  },
}, { timestamps: true });

export const Contact = mongoose.model('Contact', contactSchema);
