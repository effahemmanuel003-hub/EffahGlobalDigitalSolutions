import { Router } from 'express';
import { prisma } from '../lib/prisma.js';
import { requireAuth } from '../middleware/requireAuth.js';

const router = Router();

router.get('/', requireAuth, async (_req, res) => {
  const items = await prisma.document.findMany({ orderBy: { createdAt: 'desc' } });
  res.json({ items: items.map((d) => ({ ...d, data: JSON.parse(d.data || '{}') })) });
});

router.post('/', requireAuth, async (req, res) => {
  const { kind, number, data } = req.body || {};
  const doc = await prisma.document.create({
    data: { kind, number, data: JSON.stringify(data || {}) },
  });
  res.status(201).json({ document: { ...doc, data: JSON.parse(doc.data) } });
});

router.delete('/:id', requireAuth, async (req, res) => {
  await prisma.document.delete({ where: { id: req.params.id } });
  res.json({ ok: true });
});

export default router;
