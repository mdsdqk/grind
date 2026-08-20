import { FINANCIAL_ANALYST_CONFIG } from "../../config/agentConfig.js";
import { AgentOutput, runAgent } from "../base.js";

export async function runFinancialAnalyst(companyName: string, research: unknown): Promise<AgentOutput> {
    const prompt = `Company Name: ${companyName}\nResearch Findings:\n${JSON.stringify(research, null, 2)}\n\nAnalyze the company's financial position, revenue model, growth, margins, capital needs, financial trends, and assumptions. Identify missing evidence and material financial concerns. Return the analysis in JSON format.`;
    return runAgent(FINANCIAL_ANALYST_CONFIG, prompt);
}
