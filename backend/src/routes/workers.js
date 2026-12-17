import { Router } from 'express';
import { prisma } from '../lib/prisma.js';
import { hashPassword } from '../lib/auth.js';
import { requireAuth, requireAdmin } from '../middleware/requireAuth.js';

const router = Router();

function toPublic(u) {
  return { id: u.id, name: u.name, username: u.username, role: u.role };
}

router.get('/', requireAuth, async (_req, res) => {
  const items = await prisma.user.findMany({ orderBy: { createdAt: 'asc' } });
  res.json({ items: items.map(toPublic) });
});

router.post('/', requireAuth, requireAdmin, async (req, res) => {
  const { name, username, password, role } = req.body || {};
  if (!name || !username || !password) {
    return res.status(400).json({ error: 'Name, username and password required' });
  }
  const user = await prisma.user.create({
    data: { name, username, password: hashPassword(password), role: role || 'worker' },
  });
  res.status(201).json({ user: toPublic(user) });
});

router.put('/:id', requireAuth, requireAdmin, async (req, res) => {
  const { name, username, password, role } = req.body || {};
  const data = {};
  if (name !== undefined) data.name = name;
  if (username !== undefined) data.username = username;
  if (password) data.password = hashPassword(password);
  if (role !== undefined) data.role = role;
  const user = await prisma.user.update({ where: { id: req.params.id }, data });
  res.json({ user: toPublic(user) });
});

router.delete('/:id', requireAuth, requireAdmin, async (req, res) => {
  await prisma.user.delete({ where: { id: req.params.id } });
  res.json({ ok: true });
});

export default router;
