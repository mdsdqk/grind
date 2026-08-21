import { REPORT_GENERATOR_CONFIG } from "../../config/agentConfig.js";
import { AgentOutputType, runAgent } from "../base.js";

export async function runReportGenerator(
    companyName: string,
    research: unknown,
    analysis: unknown,
    decision: unknown
): Promise<AgentOutputType> {
    const prompt = `Company Name: ${companyName}\nResearch Findings:\n${JSON.stringify(research, null, 2)}\nAnalysis Findings:\n${JSON.stringify(analysis, null, 2)}\nDecision Recommendation: ${JSON.stringify(decision, null, 2)}\n\nSynthesize these findings into a structured due diligence report. Preserve source support, call out contradictions and evidence gaps, and separate facts from assumptions. Return the response in HTML format with sections and supporting visualisations to aid in data analysis for the user.`;

    return runAgent(REPORT_GENERATOR_CONFIG, prompt);
}
