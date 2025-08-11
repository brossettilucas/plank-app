import express from 'express';
import { getLogsCount, getLogsLength } from '../controllers/logController';
const router = express.Router();

router.get('/logs/count', getLogsCount);         
router.get('/logs/:length', getLogsLength);     

export default router;
