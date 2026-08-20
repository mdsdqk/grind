import { MARKET_RESEARCHER_CONFIG } from "../../config/agentConfig.js";
import { AgentOutput, runAgent } from "../base.js";

export async function runMarketResearcher(companyName: string, companyDescription: string): Promise<AgentOutput> {
    const prompt = `Company Name: ${companyName}\nCompany Description: ${companyDescription}\n\nResearch the target market, market size, growth, customer segments, trends, and regulatory forces. Return the findings in JSON format.`;
    return runAgent(MARKET_RESEARCHER_CONFIG, prompt);
}
