import express from 'express';
import { getSummary, getSummaryForUserID } from '../controllers/summaryController';
const router = express.Router();

// REMINDER : {} defines a optional express.js parameter
router.get('/summary/:userId/sessions/{:startTime}/{:endTime}', getSummaryForUserID);     
router.get('/summary', getSummary);         

export default router;