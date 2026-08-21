import { MARKET_RESEARCHER_CONFIG } from "../../config/agentConfig.js";
import { AgentOutputType, runAgent } from "../base.js";

export async function runMarketResearcher(companyName: string, companyDescription: string): Promise<AgentOutputType> {
    const prompt = `Company Name: ${companyName}\nCompany Description: ${companyDescription}\n\nResearch the target market, market size, growth, customer segments, trends, and regulatory forces. Return the findings in JSON format.`;
    return runAgent(MARKET_RESEARCHER_CONFIG, prompt);
}
