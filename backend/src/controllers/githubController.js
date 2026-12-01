import { getGitHubActivity } from '../services/githubService.js';

export async function fetchGitHub(req, res) {
  try {
    const activity = await getGitHubActivity();
    return res.json(activity);
  } catch (err) {
    const status = err.statusCode || 500;
    return res.status(status).json({
      message: err.message || 'Failed to retrieve GitHub activity.',
    });
  }
}
