import express from 'express';
import { createQR,createQRList, markAttendance,countList } from '../controllers/qrController.js';

const router = express.Router();

router.post('/regindividual', createQR);           // Create QR for user
router.post('/regList', createQRList);           // Create QR for user
router.post('/scan', markAttendance);    // Mark attendance when scanned
router.get('/counts',countList);

export default router;