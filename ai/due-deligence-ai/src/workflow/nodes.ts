import { GraphNode } from "@langchain/langgraph";
import { WORKFLOW_STAGES } from "../state/CONSTANTS.js";
import { runCompanyProfiler, runMarketResearcher, runCompetitorScout, runNewsMonitor, runTeamInvestigator, runFinancialAnalyst, runLegalReviewer, runTechEvaluator, runRiskAssessor, runReportGenerator, runDecisionAgent } from "../agents/index.js";
import { DueDiligenceStateType } from "../state/schema.js";
import { AgentOutputType } from "../agents/base.js";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const escapeHtml = (value: string): string => value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#39;");

const sanitiseHtml = (html: string): string => html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "")
    .replace(/\s(?:on[a-z]+|href|src)\s*=\s*(?:\"[^\"]*\"|'[^']*'|[^\s>]+)/gi, "");

const normaliseReportText = (text: string): string => {
    let normalised = text.trim();
    const fencedHtml = normalised.match(/^```(?:html)?\s*([\s\S]*?)\s*```$/i)?.[1];
    if (fencedHtml) {
        normalised = fencedHtml;
    }

    if (normalised.startsWith('"') && normalised.endsWith('"')) {
        try {
            const decoded = JSON.parse(normalised);
            if (typeof decoded === "string") {
                normalised = decoded;
            }
        } catch {
        }
    }

    return normalised
        .replace(/\\r\\n/g, "\n")
        .replace(/\\n/g, "\n")
        .replace(/\\\"/g, '"');
};

const toHtmlDocument = (body: string): string => {
    if (/^\s*<!doctype\s+html\b/i.test(body) || /^\s*<html\b/i.test(body)) {
        return body;
    }

    return `<!doctype html><html><body>${body}</body></html>`;
};

export const saveAgentOutputAsHtml = async (agentOutput: unknown): Promise<string> => {
    const output = agentOutput && typeof agentOutput === "object"
        ? (agentOutput as Record<string, unknown>).output ??
          (agentOutput as Record<string, unknown>).content ??
          (agentOutput as Record<string, unknown>).text
        : agentOutput;
    const text = normaliseReportText(typeof output === "string" ? output : JSON.stringify(output ?? "", null, 2));
    const body = /<\/?[a-z][\s\S]*>/i.test(text) ? sanitiseHtml(text) : `<pre>${escapeHtml(text)}</pre>`;
    const directory = path.resolve(process.cwd(), "reports");
    const filePath = path.join(directory, `due-diligence-${Date.now()}.html`);

    await mkdir(directory, { recursive: true });
    await writeFile(filePath, toHtmlDocument(body), "utf8");
    return filePath;
};

export const initNode: GraphNode<any> = async (state) => {
    console.log("Initializing due diligence workflow...");
    // Perform initialization logic here

    return {
        currentStage: WORKFLOW_STAGES.INIT
    };
}


export const researchNode: GraphNode<any> = async (state) => {
    console.log("Performing research...");

    const startupName = state.startupName;
    const startupDescription = state.startupDescription;

    const companyProfile = runCompanyProfiler(startupName, startupDescription);
    const marketResearch = runMarketResearcher(startupName, startupDescription);
    const competitorAnalysis = runCompetitorScout(startupName, startupDescription);
    const newsMonitor = runNewsMonitor(startupName);
    const teamInvestigator = runTeamInvestigator(startupName);

    const researchResults = await Promise.allSettled([
        companyProfile,
        marketResearch,
        competitorAnalysis,
        newsMonitor,
        teamInvestigator
    ]);

    const researchOutputs = researchResults.map((result) => {
        if (result.status === "fulfilled") {
            return result.value;
        }

        return {
            success: false,
            error: result.reason instanceof Error ? result.reason.message : String(result.reason),
            agentName: "research",
            executionTimeMs: 0
        };
    });

    return {
        researchOutputs,
        currentStage: WORKFLOW_STAGES.RESEARCH_COMPLETE,
        retryCount: (state.retryCount ?? 0) + 1
    };
}

export const validateResearchNode: GraphNode<DueDiligenceStateType> = async (state: DueDiligenceStateType) => {
    console.log("Validating research...");
    // Perform research validation logic here
    const researchOutputs = state.researchOutputs ?? [];

    //check success count
    const successCount = researchOutputs.filter((output: Record<string, any>) => output.success === true).length;
    const successRate = (successCount / researchOutputs.length) * 100;

    let stateUpdate: Partial<DueDiligenceStateType> = {
        currentStage: WORKFLOW_STAGES.RESEARCH_VALIDATED
    }

    if (successRate < 50) {
        stateUpdate.errors = researchOutputs
            ?.filter((re) => re.success == "false")
            .map(re => re.reason);
    }

    return stateUpdate;
}

export const analysisNode: GraphNode<DueDiligenceStateType> = async (state: DueDiligenceStateType): Promise<Partial<DueDiligenceStateType>> => {
    console.log("Performing analysis...");

    const startupName = state.startupName;

    const researchOutputs = state.researchOutputs;
    const companyProfile = researchOutputs?.find(x => x.agentName === "CompanyProfilerAgent");
    const marketResearch = researchOutputs?.find(x => x.agentName === "MarketResearchAgent");
    const competitorAnalysis = researchOutputs?.find(x => x.agentName === "CompetitorScoutAgent");
    const newsMonitor = researchOutputs?.find(x => x.agentName === "NewsMonitorAgent");
    const teamInvestigation = researchOutputs?.find(x => x.agentName === "TeamInvestigatorAgent");

    const analysisResults = await Promise.allSettled([
        runFinancialAnalyst(startupName, {company: companyProfile, market: marketResearch}.toString),
        runLegalReviewer(startupName, {news: newsMonitor, team: teamInvestigation}.toString),
        runTechEvaluator(startupName, {company: companyProfile, team: teamInvestigation, competitorAnalysis: competitorAnalysis}.toString)
    ]);

    const analysisOutputs = analysisResults.map((result) => {
        if (result.status === "fulfilled") {
            return result.value;
        }

        return {
            success: false,
            error: result.reason instanceof Error ? result.reason.message : String(result.reason),
            agentName: "analysis",
            executionTimeMs: 0
        };
    });

    const riskAssessment = await runRiskAssessor(startupName, analysisOutputs);

    analysisOutputs.push(riskAssessment);

    return {
        analysisOutputs: analysisOutputs,
        currentStage: WORKFLOW_STAGES.ANALYSIS_COMPLETE
    };
}

export const synthesisNode: GraphNode<DueDiligenceStateType> = async (state: DueDiligenceStateType): Promise<Partial<DueDiligenceStateType>> => {
    console.log("Performing synthesis...");
    // Perform synthesis logic here
    const startupName = state.startupName;

    const researchOutputs = state.researchOutputs;
    const analysisOutputs = state.analysisOutputs;

    const decision = await runDecisionAgent(startupName, researchOutputs, analysisOutputs);

    const report = await runReportGenerator(startupName, researchOutputs, analysisOutputs, decision);
    const reportPath = await saveAgentOutputAsHtml(report);

    return {
        investmentDecision: decision,
        fullReportPath: reportPath,
        currentStage: WORKFLOW_STAGES.SYNTHESIS_COMPLETE
    };
}

export const outputNode: GraphNode<any> = async (state) => {
    // Perform output logic here
    console.log("Due diligence workflow complete. Final state:", state);
    return {
        currentStage: WORKFLOW_STAGES.COMPLETE
    };
}
