import mongoose from 'mongoose';

const postSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  tags: [String],
  aiSummary: String,
  seo: {
    title: String,
    description: String,
  },
  publishedAt: {
    type: Date,
    default: Date.now,
  },
}, { timestamps: true });

export const Post = mongoose.model('Post', postSchema);
