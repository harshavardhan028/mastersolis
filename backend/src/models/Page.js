import mongoose from 'mongoose';

const blockSchema = new mongoose.Schema({
  type: String,
  content: mongoose.Schema.Types.Mixed,
  order: Number,
  aiMeta: mongoose.Schema.Types.Mixed,
}, { _id: true });

const pageSchema = new mongoose.Schema({
  slug: {
    type: String,
    required: true,
    unique: true,
  },
  title: {
    type: String,
    required: true,
  },
  blocks: [blockSchema],
}, { timestamps: true });

export const Page = mongoose.model('Page', pageSchema);
