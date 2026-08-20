import { AgentOutput, runAgent } from "../base.js";
import { COMPANY_PROFILER_CONFIG } from "../../config/agentConfig.js";

export async function runCompanyProfiler(companyName: string, companyDescription: string): Promise<AgentOutput> {
    const prompt = `Company Name: ${companyName}\nCompany Description: ${companyDescription}\n\nPlease provide a detailed company profile in JSON format.`;

    return runAgent(COMPANY_PROFILER_CONFIG, prompt);
}