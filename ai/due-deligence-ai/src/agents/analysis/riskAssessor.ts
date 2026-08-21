import { RISK_ASSESSOR_CONFIG } from "../../config/agentConfig.js";
import { AgentOutputType, runAgent } from "../base.js";

export async function runRiskAssessor(companyName: string, research: unknown): Promise<AgentOutputType> {
    const prompt = `Company Name: ${companyName}\nResearch Findings:\n${JSON.stringify(research, null, 2)}\n\nAssess operational, market, financial, security, regulatory, legal, and reputational risks. Rate likelihood and impact, explain the evidence, and suggest mitigations. Return the assessment in JSON format.`;

    return runAgent(RISK_ASSESSOR_CONFIG, prompt);
}
