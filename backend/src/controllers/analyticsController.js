import { AnalyticsEvent } from '../models/AnalyticsEvent.js';

export const trackEvent = async (req, res, next) => {
  try {
    const { type, path, payload } = req.body;

    if (!type) {
      return res.status(400).json({ error: 'Event type is required' });
    }

    const event = new AnalyticsEvent({
      type,
      path,
      payload,
    });

    await event.save();

    res.status(201).json({ message: 'Event tracked' });
  } catch (error) {
    next(error);
  }
};
