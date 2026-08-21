import { TECH_EVALUATOR_CONFIG } from "../../config/agentConfig.js";
import { AgentOutputType, runAgent } from "../base.js";

export async function runTechEvaluator(companyName: string, research: unknown): Promise<AgentOutputType> {
    const prompt = `Company Name: ${companyName}\nResearch Findings:\n${JSON.stringify(research, null, 2)}\n\nEvaluate the technology, architecture, security posture, technical differentiation, scalability, maintainability, and engineering execution. Identify evidence gaps and technical risks. Return the evaluation in JSON format.`;

    return runAgent(TECH_EVALUATOR_CONFIG, prompt);
}
