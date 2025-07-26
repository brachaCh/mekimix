import express, { Router } from 'express';
import { getInactiveFamilies } from "../controllers/mentorController"
import { authMiddleware } from '../middlewares/authMiddleware';

const router:Router = Router();

router.get('/inactive-families', authMiddleware, getInactiveFamilies);

export default router;
