import express from "express";
import { uploadFAQ } from "../controllers/adminController.js";
const router = express.Router();

router.post("/faq", uploadFAQ);

export default router;
