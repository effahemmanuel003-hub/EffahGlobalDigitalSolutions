import { Router } from 'express';
import { prisma } from '../lib/prisma.js';
import { requireAuth } from '../middleware/requireAuth.js';

const router = Router();

// Public — business info used by the landing page and receipt generator.
router.get('/', async (_req, res) => {
  const row = await prisma.setting.findUnique({ where: { key: 'business' } });
  res.json(row ? JSON.parse(row.value) : {});
});

router.put('/', requireAuth, async (req, res) => {
  const value = JSON.stringify(req.body || {});
  await prisma.setting.upsert({
    where: { key: 'business' },
    update: { value },
    create: { key: 'business', value },
  });
  res.json({ ok: true });
});

export default router;
