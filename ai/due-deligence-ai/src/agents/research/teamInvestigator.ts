import { TEAM_INVESTIGATOR_CONFIG } from "../../config/agentConfig.js";
import { AgentOutput, runAgent } from "../base.js";

export async function runTeamInvestigator(companyName: string): Promise<AgentOutput> {
    const prompt = `Company Name: ${companyName}\n\nResearch the founders, executives, board, and key team members. Assess their backgrounds, relevant experience, prior outcomes, roles, and any material concerns. Return the findings in JSON format.`;
    return runAgent(TEAM_INVESTIGATOR_CONFIG, prompt);
}
