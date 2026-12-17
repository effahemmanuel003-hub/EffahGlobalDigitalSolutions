// Default content for Effah Global Digital Solutions.
// These act as the initial render values and fallbacks before the
// backend (Prisma + Supabase) content is fetched by the admin.

export const BUSINESS = {
  brandName: 'Effah Global',
  brandTagline: 'Digital Solutions',
  fullName: 'Emmanuel Effah Sakyi',
  dba: 'Effah Global Digital Solutions',
  address: 'Tafo, Kintampo',
  location: 'Ghana',
  phone: '0543925834',
  whatsapp: '233535655021',
  whatsappDisplay: '+233 53 565 5021',
  email: 'effahemmanuel003@gmail.com',
  topbarMessage: 'Building better businesses through technology. Let’s grow together.',
  topbarRight: 'Digital solutions for modern businesses',
};

export const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About Us' },
  { href: '#process', label: 'Our Process' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#contact', label: 'Contact' },
];

export const VALUES = [
  { symbol: '✦', title: 'Creative Thinking', description: 'Ideas with purpose' },
  { symbol: '⌘', title: 'Smart Technology', description: 'Practical digital tools' },
  { symbol: '◇', title: 'Client Focus', description: 'Solutions for real needs' },
  { symbol: '↗', title: 'Continuous Growth', description: 'Built for the future' },
];

export const SERVICES = [
  {
    icon: '⌘',
    title: 'Website Design & Development',
    description:
      'Professional, responsive websites that introduce your business to the world, showcase your services, and help potential customers reach you.',
    linkText: 'Discuss Your Website',
  },
  {
    icon: '▦',
    title: 'POS & Inventory Systems',
    description:
      'Business software for recording sales, managing stock, monitoring inventory, preparing reports, and organizing everyday shop operations.',
    linkText: 'Explore Business Systems',
  },
  {
    icon: '◇',
    title: 'Business Automation',
    description:
      'Reduce repetitive work and organize business processes through practical software tools designed around your workflow.',
    linkText: 'Improve Your Workflow',
  },
  {
    icon: '◎',
    title: 'E-Commerce Solutions',
    description:
      'Establish an online storefront where customers can discover your products, explore your offerings, and connect with your business.',
    linkText: 'Discuss Online Selling',
  },
  {
    icon: '✧',
    title: 'Digital Branding & Marketing',
    description:
      'Strengthen your digital identity with a consistent online presence, professional presentation, and engaging promotional content.',
    linkText: 'Build Your Brand',
  },
  {
    icon: '⌁',
    title: 'Custom Digital Solutions',
    description:
      'Have a business challenge that needs a different approach? Let’s discuss a suitable website, application, or software solution.',
    linkText: 'Tell Us Your Idea',
  },
];

export const SERVICE_OPTIONS = [
  'Website Design & Development',
  'POS & Inventory System',
  'Business Automation',
  'E-Commerce Website',
  'Digital Branding & Marketing',
  'Custom Digital Solution',
  'Other Inquiry',
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Discover',
    description:
      'We listen to your ideas, understand your challenges, and identify what your business needs.',
  },
  {
    number: '02',
    title: 'Plan & Design',
    description:
      'We organize the requirements and develop a suitable design and implementation plan.',
  },
  {
    number: '03',
    title: 'Build & Test',
    description: 'We develop the solution, check its functionality, and refine the experience.',
  },
  {
    number: '04',
    title: 'Deliver & Improve',
    description:
      'We prepare the finished solution and discuss appropriate future improvements and support.',
  },
];

export const PROJECTS = [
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
    linkText: 'Discuss a Similar Project',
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
    linkText: 'Discuss a Business System',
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
    linkText: 'Plan Your Business Website',
  },
];

export function buildWhatsAppUrl(number, message) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

