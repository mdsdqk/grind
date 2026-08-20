import { AgentOutput, getRawAgentOutput, parseAgentOutput, runAgent } from "../base.js";

export async function runCompanyProfiler(companyName: string, companyDescription: string): Promise<AgentOutput> {
    const systemPrompt = `You are a due diligence agent that profiles companies. You will be given a company name and description, and you will return a JSON object with the following fields:
- success: boolean indicating if the profiling was successful
- output: an object containing the company profile information (if successful)`;

    const prompt = `Company Name: ${companyName}\nCompany Description: ${companyDescription}\n\nPlease provide a detailed company profile in JSON format.`;

    const tools = ["WebSearch", "WebFetch"];
    const model = "haiku";
    const timeoutSeconds = 600;
    const agentName = "CompanyProfilerAgent";

    const queryOutput = runAgent(agentName, prompt, tools, model, systemPrompt, timeoutSeconds);
    const rawOutput = await getRawAgentOutput(queryOutput);

    return parseAgentOutput(rawOutput);
}