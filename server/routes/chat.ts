import { Router, Request, Response } from "express";

const router = Router();

// Placeholder route to satisfy imports.
// Replace with actual implementation when available.
router.get("/", (_req: Request, res: Response) => {
  res.status(501).json({ error: "Not implemented" });
});

export default router;
