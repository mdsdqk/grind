import { LEGAL_REVIEWER_CONFIG } from "../../config/agentConfig.js";
import { AgentOutput, runAgent } from "../base.js";

export async function runLegalReviewer(companyName: string, research: unknown): Promise<AgentOutput> {
    const prompt = `Company Name: ${companyName}\nResearch Findings:\n${JSON.stringify(research, null, 2)}\n\nReview legal, regulatory, privacy, intellectual property, commercial, employment, and litigation considerations. Distinguish verified facts from issues requiring counsel. Return the review in JSON format.`;
    return runAgent(LEGAL_REVIEWER_CONFIG, prompt);
}
