
import express from "express";
import { getHealth } from "../controllers/healthController.js";

const router = express.Router();

// Health Check Route
router.get("/", getHealth);

export default router;
