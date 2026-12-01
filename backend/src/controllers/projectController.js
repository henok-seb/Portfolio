import { isDBConnected } from '../config/db.js';
import { Project } from '../models/Project.js';
import { SEED_PROJECTS } from '../seed/seedProjects.js';

export async function listProjects(req, res) {
  try {
    if (!isDBConnected()) {
      return res.json({
        projects: SEED_PROJECTS,
        source: 'fallback',
      });
    }

    let projects = await Project.find().sort({ order: 1, createdAt: -1 }).lean();

    if (projects.length === 0) {
      await Project.insertMany(SEED_PROJECTS);
      projects = await Project.find().sort({ order: 1, createdAt: -1 }).lean();
    }

    return res.json({
      projects,
      source: 'api',
    });
  } catch (err) {
    console.error('[projects] Error listing projects:', err);
    return res.status(500).json({ message: 'Failed to load projects.' });
  }
}
