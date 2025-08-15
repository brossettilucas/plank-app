import express from 'express';
import { getTopTrends } from '../controllers/trendsController';
const router = express.Router();

router.get('/action_trends/{:start_time}/{:end_time}', getTopTrends);

export default router;