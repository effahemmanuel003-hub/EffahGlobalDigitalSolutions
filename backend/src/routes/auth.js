import { Router } from 'express';
import { prisma } from '../lib/prisma.js';
import { verifyPassword, signToken } from '../lib/auth.js';
import { requireAuth } from '../middleware/requireAuth.js';

const router = Router();

function toPublic(u) {
  return { id: u.id, name: u.name, username: u.username, role: u.role };
}

router.post('/login', async (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password required' });
  }
  const uname = String(username).trim().toLowerCase();
  const user = await prisma.user.findUnique({ where: { username: uname } });
  if (!user || !verifyPassword(password, user.password)) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  res.json({ token: signToken(user), user: toPublic(user) });
});

router.get('/me', requireAuth, async (req, res) => {
  const user = await prisma.user.findUnique({ where: { id: req.user.id } });
  if (!user) return res.status(401).json({ error: 'User not found' });
  res.json({ user: toPublic(user) });
});

export default router;
