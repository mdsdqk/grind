import { DECISION_AGENT_CONFIG } from "../../config/agentConfig.js";
import { AgentOutputType, runAgent } from "../base.js";

export async function runDecisionAgent(companyName: string, report: unknown, analysis: unknown): Promise<AgentOutputType> {
    const prompt = `Company Name: ${companyName}\nDue Diligence Report:\n${JSON.stringify(report, null, 2)}\nAnalysis of research reports:${JSON.stringify(analysis, null, 2)}\n\nMake an evidence-based decision recommendation. State the recommendation, rationale, confidence, decision-critical findings, conditions, and what should be verified before proceeding. Return the decision in JSON format.`;

    return runAgent(DECISION_AGENT_CONFIG, prompt);
}
