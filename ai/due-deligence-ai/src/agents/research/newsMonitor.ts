import { NEWS_MONITOR_CONFIG } from "../../config/agentConfig.js";
import { AgentOutputType, runAgent } from "../base.js";

export async function runNewsMonitor(companyName: string): Promise<AgentOutputType> {
    const prompt = `Company Name: ${companyName}\n\nSearch for recent and material company news, announcements, partnerships, funding, leadership changes, litigation, regulatory events, and reputation signals. Return the findings in JSON format.`;
    return runAgent(NEWS_MONITOR_CONFIG, prompt);
}
