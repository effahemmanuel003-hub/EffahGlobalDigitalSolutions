import { Router } from 'express';
import { prisma } from '../lib/prisma.js';
import { requireAuth } from '../middleware/requireAuth.js';

const router = Router();

function serialize(p) {
  return { ...p, screens: JSON.parse(p.screens || '[]') };
}

// Public — used by the landing page.
router.get('/', async (_req, res) => {
  const items = await prisma.project.findMany({
    orderBy: [{ order: 'asc' }, { createdAt: 'desc' }],
  });
  res.json({ items: items.map(serialize) });
});

router.post('/', requireAuth, async (req, res) => {
  const { slug, title, type, status, description, preview, previewClass, screens, order } =
    req.body || {};
  const project = await prisma.project.create({
    data: {
      slug,
      title,
      type,
      status,
      description,
      preview,
      previewClass,
      screens: JSON.stringify(screens || []),
      order: order || 0,
    },
  });
  res.status(201).json({ project: serialize(project) });
});

router.put('/:id', requireAuth, async (req, res) => {
  const { slug, title, type, status, description, preview, previewClass, screens, order } =
    req.body || {};
  const data = {};
  if (slug !== undefined) data.slug = slug;
  if (title !== undefined) data.title = title;
  if (type !== undefined) data.type = type;
  if (status !== undefined) data.status = status;
  if (description !== undefined) data.description = description;
  if (preview !== undefined) data.preview = preview;
  if (previewClass !== undefined) data.previewClass = previewClass;
  if (screens !== undefined) data.screens = JSON.stringify(screens);
  if (order !== undefined) data.order = order;
  const project = await prisma.project.update({ where: { id: req.params.id }, data });
  res.json({ project: serialize(project) });
});

router.delete('/:id', requireAuth, async (req, res) => {
  await prisma.project.delete({ where: { id: req.params.id } });
  res.json({ ok: true });
});

export default router;
