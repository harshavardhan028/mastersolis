import mongoose from 'mongoose';

const analyticsEventSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['page_view', 'apply', 'contact'],
    required: true,
  },
  path: String,
  payload: mongoose.Schema.Types.Mixed,
  ts: {
    type: Date,
    default: Date.now,
  },
}, { timestamps: false });

export const AnalyticsEvent = mongoose.model('AnalyticsEvent', analyticsEventSchema);
