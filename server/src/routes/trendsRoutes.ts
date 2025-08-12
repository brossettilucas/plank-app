import express from 'express';
import { getTopTrends, getTrendsTest } from '../controllers/trendsController';
const router = express.Router();

router.get('/action_trends/{:start_time}/{:end_time}', getTopTrends);
router.get('/action_trends/test', getTrendsTest);         

export default router;