import type { NextApiRequest, NextApiResponse } from "next";
import { fullOrchestration } from "../../api/agents";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { topic } = req.body;

  if (!topic || typeof topic !== "string") {
    return res.status(400).json({ error: "Topic is required" });
  }

  try {
    const results = await fullOrchestration(topic);
    return res.status(200).json(results);
  } catch (error) {
    console.error("Orchestration error:", error);
    return res.status(500).json({ error: "Agent orchestration failed" });
  }
}
