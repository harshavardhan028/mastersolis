import mongoose from 'mongoose';

const testimonialSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    required: true,
  },
  text: {
    type: String,
    required: true,
  },
  source: String,
}, { timestamps: true });

export const Testimonial = mongoose.model('Testimonial', testimonialSchema);
