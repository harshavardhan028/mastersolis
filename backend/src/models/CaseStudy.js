import mongoose from 'mongoose';

const caseStudySchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  body: {
    type: String,
    required: true,
  },
  assets: [String],
  aiSummary: String,
}, { timestamps: true });

export const CaseStudy = mongoose.model('CaseStudy', caseStudySchema);
