import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { Project } from '../models/Project.js';

export const SEED_PROJECTS = [
  {
    slug: 'addis-transit-tracker',
    title: 'Addis Transit Tracker',
    category: 'Full Stack App',
    description:
      'Real-time local commuter route finder and fare estimator designed for everyday city navigation.',
    tech: ['React.js', 'Tailwind CSS', 'Node.js', 'MongoDB'],
    liveUrl: 'https://henok-seb.github.io/addis-transit-tracker',
    githubUrl: 'https://github.com/henok-seb/addis-transit-tracker',
    featured: true,
    order: 1,
  },
  {
    slug: 'gebeya-ledger',
    title: 'Gebeya Ledger',
    category: 'Business Tool',
    description:
      'Lightweight inventory and daily sales ledger built for neighborhood shops with instant receipt summaries.',
    tech: ['React.js', 'Node.js', 'SQLite', 'Tailwind CSS'],
    liveUrl: 'https://henok-seb.github.io/gebeya-ledger',
    githubUrl: 'https://github.com/henok-seb/gebeya-ledger',
    featured: true,
    order: 2,
  },
  {
    slug: 'bunapay-split',
    title: 'BunaPay Split',
    category: 'Utility Web App',
    description:
      'Clean group expense splitter and shared bill calculator with zero-friction settlement links.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'SQLite'],
    liveUrl: 'https://henok-seb.github.io/bunapay-split',
    githubUrl: 'https://github.com/henok-seb/bunapay-split',
    featured: true,
    order: 3,
  },
  {
    slug: 'quickform-inbox',
    title: 'QuickForm Inbox',
    category: 'Backend & API',
    description:
      'Self-hosted contact endpoint service featuring honeypot spam protection, rate limiting, and MongoDB persistence.',
    tech: ['Node.js', 'MongoDB', 'JavaScript', 'Tailwind CSS'],
    liveUrl: 'https://henok-seb.github.io/quickform-inbox',
    githubUrl: 'https://github.com/henok-seb/quickform-inbox',
    featured: true,
    order: 4,
  },
  {
    slug: 'devpulse-board',
    title: 'DevPulse Board',
    category: 'Productivity',
    description:
      'Keyboard-first task and sprint board with fast filtering, command shortcuts, and REST persistence.',
    tech: ['React.js', 'Tailwind CSS', 'Node.js', 'MongoDB'],
    liveUrl: 'https://henok-seb.github.io/devpulse-board',
    githubUrl: 'https://github.com/henok-seb/devpulse-board',
    featured: false,
    order: 5,
  },
];

async function runSeed() {
  const result = await connectDB();
  if (!result.connected) {
    console.error('[seed] Cannot seed projects without a MongoDB connection.');
    process.exit(1);
  }

  const ops = SEED_PROJECTS.map((project) => ({
    updateOne: {
      filter: { slug: project.slug },
      update: { $set: project },
      upsert: true,
    },
  }));

  const bulkResult = await Project.bulkWrite(ops);
  console.log(
    `[seed] Seeded ${SEED_PROJECTS.length} projects (upserted: ${bulkResult.upsertedCount}, modified: ${bulkResult.modifiedCount}).`
  );
  await mongoose.disconnect();
}

const isDirectRun =
  process.argv[1] && process.argv[1].endsWith('seedProjects.js');

if (isDirectRun) {
  runSeed().catch((err) => {
    console.error('[seed] Failed:', err);
    process.exit(1);
  });
}
