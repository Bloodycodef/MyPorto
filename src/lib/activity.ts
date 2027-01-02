import fs from 'node:fs';
import path from 'node:path';
import type { ActivityItem } from '@/components/public/activity-gallery';

const STARTER_ACTIVITIES: ActivityItem[] = [
  {
    id: 'sample-erp-deploy',
    title: 'Shipping ERP Nexus on Docker VPS',
    category: 'Deployment',
    date: '2026-12-31',
    caption: 'Containerized React frontend, API backend, MySQL 8, and Nginx reverse proxy running on Ubuntu VPS.',
    image: '/images/erp-nexus/01-erp-dashboard.jpg',
    isSample: true,
  },
  {
    id: 'sample-ai-flow',
    title: 'Designing WhatsApp to POS AI Workflows',
    category: 'Automation',
    date: '2026-12-26',
    caption: 'Prototyping automated order parsing with AI agents so incoming chat orders sync cleanly to POS tickets.',
    image: '/images/ai-order-automation/01-workflow-overview.jpg',
    isSample: true,
  },
  {
    id: 'sample-flutter-pos',
    title: 'Building Flutter Restaurant POS Interfaces',
    category: 'Development',
    date: '2026-12-20',
    caption: 'Iterating on fast table-order entry, kitchen status tracking, and offline-first mobile workflows.',
    image: '/images/redpos-mobile/01-redpos-overview.jpg',
    isSample: true,
  },
  {
    id: 'sample-workspace',
    title: 'Late-night Fullstack Engineering Setup',
    category: 'Daily',
    date: '2026-12-15',
    caption: 'Day-to-day coding environment in Karangasem, Bali for Next.js, TypeScript, and automation scripts.',
    image: '/images/workspace-editorial.jpg',
    isSample: true,
  },
  {
    id: 'sample-architecture',
    title: 'Connecting Web, Mobile & AI Systems',
    category: 'Development',
    date: '2026-12-10',
    caption: 'Mapping API boundaries between web dashboards, Flutter mobile clients, and automated reporting jobs.',
    image: '/images/services-architecture.jpg',
    isSample: true,
  },
];

export function getInitialActivities(): ActivityItem[] {
  const dir = path.join(process.cwd(), 'public', 'images', 'activity');
  if (!fs.existsSync(dir)) return STARTER_ACTIVITIES;

  const folderItems: ActivityItem[] = fs
    .readdirSync(dir)
    .filter((file) => /\.(jpe?g|png|webp)$/i.test(file))
    .sort()
    .reverse()
    .map((file) => {
      const cleanName = file
        .replace(/\.[^.]+$/, '')
        .replace(/^\d+[-_]?/, '')
        .replace(/[-_]+/g, ' ');
      return {
        id: `file-${file}`,
        title: cleanName ? cleanName[0].toUpperCase() + cleanName.slice(1) : 'Activity photo',
        category: 'Daily' as const,
        date: '2026',
        caption: 'Activity snapshot from public/images/activity/.',
        image: `/images/activity/${file}`,
      };
    });

  return [...folderItems, ...STARTER_ACTIVITIES];
}
