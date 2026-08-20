import { AgentOutput, getRawAgentOutput, parseAgentOutput, runAgent } from "../base.js";
import { COMPANY_PROFILER_CONFIG } from "../../config/agentConfig.js";

export async function runCompanyProfiler(companyName: string, companyDescription: string): Promise<AgentOutput> {
    const prompt = `Company Name: ${companyName}\nCompany Description: ${companyDescription}\n\nPlease provide a detailed company profile in JSON format.`;

    const queryOutput = runAgent(COMPANY_PROFILER_CONFIG, prompt);
    const rawOutput = await getRawAgentOutput(queryOutput);

    return parseAgentOutput(rawOutput);
}