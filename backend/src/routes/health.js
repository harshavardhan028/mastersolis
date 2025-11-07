import express from 'express';
import mongoose from 'mongoose';
import { config } from '../config/env.js';
import nodemailer from 'nodemailer';
import { getAIStatus, validateGeminiAPI } from '../utils/aiText.js';

const router = express.Router();

/**
 * Comprehensive health check endpoint
 * GET /api/health
 * Returns: { status, services: { mongodb, smtp, ai }, details }
 */
router.get('/', async (req, res) => {
  const health = {
    status: 'ok',
    timestamp: new Date().toISOString(),
    services: {
      mongodb: { status: 'unknown', message: '' },
      smtp: { status: 'unknown', message: '' },
      ai: { status: 'unknown', message: '', details: {} },
    },
  };

  // Check MongoDB
  try {
    if (mongoose.connection.readyState === 1) {
      health.services.mongodb.status = 'ok';
      health.services.mongodb.message = 'Connected';
    } else {
      health.services.mongodb.status = 'fail';
      health.services.mongodb.message = 'Disconnected';
      health.status = 'degraded';
    }
  } catch (error) {
    health.services.mongodb.status = 'error';
    health.services.mongodb.message = error.message;
    health.status = 'degraded';
  }

  // Check SMTP
  try {
    const transporter = nodemailer.createTransport({
      host: config.smtp.host,
      port: config.smtp.port,
      auth: {
        user: config.smtp.user,
        pass: config.smtp.pass,
      },
    });
    await transporter.verify();
    health.services.smtp.status = 'ok';
    health.services.smtp.message = 'SMTP server verified';
  } catch (error) {
    health.services.smtp.status = 'fail';
    health.services.smtp.message = `SMTP error: ${error.message}`;
    health.status = 'degraded';
  }

  // Check AI service with actual Google Gemini API call
  try {
    const aiStatus = getAIStatus();
    
    if (aiStatus.working === true) {
      health.services.ai.status = 'ok';
      health.services.ai.message = 'Google Gemini API verified and working';
    } else if (aiStatus.working === false) {
      health.services.ai.status = 'fail';
      health.services.ai.message = `Google Gemini API error: ${aiStatus.lastError}`;
      health.services.ai.details = {
        code: aiStatus.lastError,
        hint: aiStatus.lastError === 'GOOGLE_403' 
          ? 'Ensure your API key has Generative Language API enabled at https://console.cloud.google.com/apis/'
          : aiStatus.lastError === 'GOOGLE_401'
          ? 'Verify your GOOGLE_API_KEY is correct at https://makersuite.google.com/app/apikey'
          : 'Check your GOOGLE_API_KEY and GOOGLE_MODEL configuration',
      };
      health.status = 'degraded';
    } else {
      // Not yet validated - try now
      const validation = await validateGeminiAPI();
      if (validation.ok) {
        health.services.ai.status = 'ok';
        health.services.ai.message = 'Google Gemini API validated successfully';
      } else {
        health.services.ai.status = 'fail';
        health.services.ai.message = validation.message;
        health.services.ai.details = {
          code: validation.code,
          hint: validation.hint,
        };
        health.status = 'degraded';
      }
    }
  } catch (error) {
    health.services.ai.status = 'error';
    health.services.ai.message = `AI validation error: ${error.message}`;
    health.status = 'degraded';
  }

  res.status(health.status === 'ok' ? 200 : 503).json(health);
});

export default router;
