import { Router } from 'express';
import { prisma } from '../lib/prisma.js';
import { requireAuth } from '../middleware/requireAuth.js';
import { sendEmail } from '../lib/email.js';
import { sendWhatsApp } from '../lib/whatsapp.js';

const router = Router();

// Public — create an inquiry from the contact form.
router.post('/', async (req, res) => {
  const { name, phone, email, service, message } = req.body || {};
  if (!name || !phone || !message) {
    return res.status(400).json({ error: 'Name, phone and message are required' });
  }
  const created = await prisma.message.create({
    data: { name, phone, email, service, message },
  });

  try {
    const row = await prisma.setting.findUnique({ where: { key: 'business' } });
    const biz = row ? JSON.parse(row.value) : {};
    const notifyEmail =
      biz.notifyEmail || process.env.NOTIFY_EMAIL || 'effahemmanuel003@gmail.com';
    const text = `New inquiry from ${name} (${phone})\nService: ${service || 'N/A'}\n\n${message}`;
    await sendEmail({ to: notifyEmail, subject: 'New inquiry — Effah Global', text });
    await sendWhatsApp(biz.whatsapp || '', text);
  } catch (err) {
    console.error('Notification error', err);
  }

  res.status(201).json({ message: created });
});

router.get('/', requireAuth, async (_req, res) => {
  const items = await prisma.message.findMany({ orderBy: { createdAt: 'desc' } });
  res.json({ items });
});

router.put('/:id', requireAuth, async (req, res) => {
  const { status } = req.body || {};
  const message = await prisma.message.update({
    where: { id: req.params.id },
    data: { status },
  });
  res.json({ message });
});

router.delete('/:id', requireAuth, async (req, res) => {
  await prisma.message.delete({ where: { id: req.params.id } });
  res.json({ ok: true });
});

export default router;
