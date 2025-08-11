import express from 'express';
import { getTrendsTest } from '../controllers/trendsController';
const router = express.Router();

router.get('/action_trends', getTrendsTest);         

export default router;