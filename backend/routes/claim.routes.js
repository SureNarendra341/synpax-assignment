import express from "express";
import { processClaimDocument } from "../services/gemini.service.js";

const router = express.Router();

router.post("/analyze", async (req, res) => {
  try {
    const result = await processClaimDocument(req.body);
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: err.message || "Failed to process claim"
    });
  }
});

export default router;
