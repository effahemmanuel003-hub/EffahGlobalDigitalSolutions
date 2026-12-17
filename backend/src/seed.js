import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const BUSINESS = {
  brandName: 'Effah Global',
  brandTagline: 'Digital Solutions',
  fullName: 'Emmanuel Effah Sakyi',
  dba: 'Effah Global Digital Solutions',
  address: 'Tafo, Kintampo',
  location: 'Ghana',
  phone: '0543925834',
  whatsapp: '233535655021',
  email: 'effahemmanuel003@gmail.com',
  printerWidth: 80,
  defaultTax: 0,
  notifyEmail: 'effahemmanuel003@gmail.com',
  whatsappNotifyEnabled: true,
};

const PROJECTS = [
  {
    slug: 'prince-of-peace',
    title: 'Prince of Peace Executive Guest House',
    type: 'Website Project',
    status: 'live',
    description:
      'A hospitality website project showcasing guest-house information and accommodation through a professional online experience.',
    preview: 'images/portfolio/prince-of-peace/prince-homepage.png',
    previewClass: 'preview-blue',
    screens: [
      { label: 'Rooms', src: 'images/portfolio/prince-of-peace/prince-rooms.png' },
      { label: 'Room Details', src: 'images/portfolio/prince-of-peace/prince-room-details.png' },
      { label: 'Contact Page', src: 'images/portfolio/prince-of-peace/prince-contact.png' },
    ],
  },
  {
    slug: 'pos-inventory',
    title: 'POS & Inventory System',
    type: 'Offline Desktop Application',
    status: 'live',
    description:
      'An offline desktop business application designed to support inventory management, sales, customer records, receipts, and business reporting.',
    preview: 'images/portfolio/pos-inventory/inventory-dashboard.png',
    previewClass: 'preview-green',
    screens: [
      { label: 'POS Screen', src: 'images/portfolio/pos-inventory/inventory-pos.png' },
      { label: 'Reports', src: 'images/portfolio/pos-inventory/inventory-report.png' },
      { label: 'Client Records', src: 'images/portfolio/pos-inventory/inventory-client.png' },
    ],
  },
  {
    slug: 'tinas-collection',
    title: 'Tina’s Collection & GM PUB',
    type: 'In Development',
    status: 'progress',
    description:
      'A boutique and pub website project intended to present the business, its atmosphere, gallery, and location in a professional digital experience.',
    preview: 'images/portfolio/tinas-collection/tina-homepage.png',
    previewClass: 'preview-gold',
    screens: [
      { label: 'Boutique', src: 'images/portfolio/tinas-collection/tina-boutique.png' },
      { label: 'Pub', src: 'images/portfolio/tinas-collection/tina-pub.png' },
      { label: 'Gallery', src: 'images/portfolio/tinas-collection/tina-gallery.png' },
      { label: 'Location', src: 'images/portfolio/tinas-collection/tina-location.png' },
    ],
  },
];

async function main() {
  const adminPassword = process.env.ADMIN_PASSWORD || 'change-me-now';

  await prisma.user.upsert({
    where: { username: 'admin' },
    update: {},
    create: {
      name: 'Emmanuel Effah Sakyi',
      username: 'admin',
      password: bcrypt.hashSync(adminPassword, 10),
      role: 'admin',
    },
  });

  await prisma.setting.upsert({
    where: { key: 'business' },
    update: {},
    create: { key: 'business', value: JSON.stringify(BUSINESS) },
  });

  await prisma.setting.upsert({
    where: { key: 'content' },
    update: {},
    create: { key: 'content', value: JSON.stringify({ services: [], values: [], process: [] }) },
  });

  for (const p of PROJECTS) {
    const data = { ...p, screens: JSON.stringify(p.screens) };
    await prisma.project.upsert({
      where: { slug: p.slug },
      update: data,
      create: data,
    });
  }

  console.log('Seed complete.');
  console.log(`  Admin login -> username: admin / password: ${adminPassword}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
