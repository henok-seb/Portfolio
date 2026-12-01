import { Router } from 'express';
import { fetchGitHub } from '../controllers/githubController.js';

const router = Router();
router.get('/', fetchGitHub);

export default router;
