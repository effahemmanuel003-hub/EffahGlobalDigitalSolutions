import { Router } from 'express';
import { prisma } from '../lib/prisma.js';
import { requireAuth } from '../middleware/requireAuth.js';

const router = Router();

// Public — services, values, process steps stored under the "content" key.
router.get('/', async (_req, res) => {
  const row = await prisma.setting.findUnique({ where: { key: 'content' } });
  res.json(row ? JSON.parse(row.value) : {});
});

router.put('/', requireAuth, async (req, res) => {
  const value = JSON.stringify(req.body || {});
  await prisma.setting.upsert({
    where: { key: 'content' },
    update: { value },
    create: { key: 'content', value },
  });
  res.json({ ok: true });
});

export default router;
