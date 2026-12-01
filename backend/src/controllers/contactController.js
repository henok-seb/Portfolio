import { isDBConnected } from '../config/db.js';
import { Message } from '../models/Message.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function createContactMessage(req, res) {
  try {
    const { name = '', email = '', message = '', company = '' } = req.body || {};

    // Honeypot check: silently accept bot submissions without storing them
    if (typeof company === 'string' && company.trim().length > 0) {
      return res.status(200).json({
        ok: true,
        message: 'Thanks! Your message has been received.',
      });
    }

    const cleanName = String(name).trim();
    const cleanEmail = String(email).trim().toLowerCase();
    const cleanMessage = String(message).trim();

    if (cleanName.length < 2 || cleanName.length > 100) {
      return res.status(400).json({
        message: 'Please provide your name (2 to 100 characters).',
      });
    }

    if (!EMAIL_REGEX.test(cleanEmail) || cleanEmail.length > 160) {
      return res.status(400).json({
        message: 'Please provide a valid email address.',
      });
    }

    if (cleanMessage.length < 10 || cleanMessage.length > 2000) {
      return res.status(400).json({
        message: 'Please write a message between 10 and 2000 characters.',
      });
    }

    if (!isDBConnected()) {
      return res.status(503).json({
        message:
          'Database is currently offline. Please email henoksebratu4@gmail.com directly.',
      });
    }

    const saved = await Message.create({
      name: cleanName,
      email: cleanEmail,
      message: cleanMessage,
      userAgent: String(req.get('user-agent') || '').slice(0, 300),
    });

    return res.status(201).json({
      ok: true,
      id: saved._id,
      message: 'Thanks! Your message has been saved and Henok will reply soon.',
    });
  } catch (err) {
    console.error('[contact] Error saving message:', err);
    return res.status(500).json({
      message: 'Unable to save your message right now. Please try again later.',
    });
  }
}
