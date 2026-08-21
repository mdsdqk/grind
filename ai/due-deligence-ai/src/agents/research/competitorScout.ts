import { COMPETITOR_SCOUT_CONFIG } from "../../config/agentConfig.js";
import { AgentOutputType, runAgent } from "../base.js";

export async function runCompetitorScout(companyName: string, companyDescription: string): Promise<AgentOutputType> {
    const prompt = `Company Name: ${companyName}\nCompany Description: ${companyDescription}\n\nIdentify the company's direct and indirect competitors. Compare their products, positioning, customers, strengths, weaknesses, and differentiation. Return the findings in JSON format.`;
    return runAgent(COMPETITOR_SCOUT_CONFIG, prompt);
}
