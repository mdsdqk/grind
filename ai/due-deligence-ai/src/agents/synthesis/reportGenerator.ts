import { REPORT_GENERATOR_CONFIG } from "../../config/agentConfig.js";
import { AgentOutputType, runAgent } from "../base.js";

export async function runReportGenerator(
    companyName: string,
    research: unknown,
    analysis: unknown
): Promise<AgentOutputType> {
    const prompt = `Company Name: ${companyName}\nResearch Findings:\n${JSON.stringify(research, null, 2)}\nAnalysis Findings:\n${JSON.stringify(analysis, null, 2)}\n\nSynthesize these findings into a structured due diligence report. Preserve source support, call out contradictions and evidence gaps, and separate facts from assumptions. Return the report in JSON format.`;
    return runAgent(REPORT_GENERATOR_CONFIG, prompt);
}
