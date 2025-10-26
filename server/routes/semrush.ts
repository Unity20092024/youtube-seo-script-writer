import { Router, Request, Response } from "express";
import dotenv from "dotenv";
dotenv.config();

const router = Router();

const getRapidApiKey = () => process.env.RAPIDAPI_KEY;
const getSemrushHost = () =>
  process.env.RAPIDAPI_SEMRUSH_HOST || "semrush-magic-tool.p.rapidapi.com";


/**
 * GET /api/semrush/keyword-research
 * Proxies to RapidAPI: https://semrush-magic-tool.p.rapidapi.com/keyword-research
 * Required: keyword
 * Optional: country (default: us), language (default: en)
 *
 * Example:
 *  /api/semrush/keyword-research?keyword=ai%20tools&country=us&language=en
 */
router.get(
  "/keyword-research",
  async (req: Request, res: Response): Promise<void> => {
    try {
      const RAPIDAPI_KEY = getRapidApiKey();
      const RAPIDAPI_SEMRUSH_HOST = getSemrushHost();
      if (!RAPIDAPI_KEY) {
        res
          .status(500)
          .json({ error: "Server not configured: RAPIDAPI_KEY missing" });
        return;
      }

      const { keyword, country = "us", language = "en" } = req.query as Record<
        string,
        string
      >;

      if (!keyword || keyword.trim().length === 0) {
        res.status(400).json({ error: "Missing required query param: keyword" });
        return;
      }

      const url = new URL(
        `https://${RAPIDAPI_SEMRUSH_HOST}/keyword-research`
      );
      url.searchParams.set("keyword", keyword);
      url.searchParams.set("country", country);
      url.searchParams.set("language", language);

      const upstream = await fetch(url.toString(), {
        method: "GET",
        headers: {
          "x-rapidapi-key": RAPIDAPI_KEY,
          "x-rapidapi-host": RAPIDAPI_SEMRUSH_HOST,
        },
      });

      const text = await upstream.text();
      const contentType =
        upstream.headers.get("content-type") || "application/json";

      // Try to forward JSON, otherwise send raw text.
      try {
        const json = JSON.parse(text);
        res.status(upstream.status).json(json);
      } catch {
        res.status(upstream.status).type(contentType).send(text);
      }
    } catch (err: any) {
      res.status(500).json({
        error: "Failed to fetch from RapidAPI (keyword-research)",
        details: err?.message ?? String(err),
      });
    }
  }
);

/**
 * GET /api/semrush/global-volume
 * Proxies to RapidAPI: https://semrush-magic-tool.p.rapidapi.com/global-volume
 * Required: keyword
 * Optional: country (default: us)
 *
 * Example:
 *  /api/semrush/global-volume?keyword=email%20marketing&country=us
 */
router.get(
  "/global-volume",
  async (req: Request, res: Response): Promise<void> => {
    try {
      const RAPIDAPI_KEY = getRapidApiKey();
      const RAPIDAPI_SEMRUSH_HOST = getSemrushHost();
      if (!RAPIDAPI_KEY) {
        res
          .status(500)
          .json({ error: "Server not configured: RAPIDAPI_KEY missing" });
        return;
      }

      const { keyword, country = "us" } = req.query as Record<string, string>;

      if (!keyword || keyword.trim().length === 0) {
        res.status(400).json({ error: "Missing required query param: keyword" });
        return;
      }

      const url = new URL(`https://${RAPIDAPI_SEMRUSH_HOST}/global-volume`);
      url.searchParams.set("keyword", keyword);
      url.searchParams.set("country", country);

      const upstream = await fetch(url.toString(), {
        method: "GET",
        headers: {
          "x-rapidapi-key": RAPIDAPI_KEY,
          "x-rapidapi-host": RAPIDAPI_SEMRUSH_HOST,
        },
      });

      const text = await upstream.text();
      const contentType =
        upstream.headers.get("content-type") || "application/json";

      try {
        const json = JSON.parse(text);
        res.status(upstream.status).json(json);
      } catch {
        res.status(upstream.status).type(contentType).send(text);
      }
    } catch (err: any) {
      res.status(500).json({
        error: "Failed to fetch from RapidAPI (global-volume)",
        details: err?.message ?? String(err),
      });
    }
  }
);

export default router;
