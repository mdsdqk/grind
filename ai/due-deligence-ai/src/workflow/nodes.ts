import { GraphNode } from "@langchain/langgraph";
import { WORKFLOW_STAGES } from "../state/CONSTANTS.js";
import { runCompanyProfiler, runMarketResearcher, runCompetitorScout, runNewsMonitor, runTeamInvestigator, runFinancialAnalyst, runLegalReviewer, runTechEvaluator, runRiskAssessor } from "../agents/index.js";
import { DueDiligenceStateType } from "../state/schema.js";
import { AgentOutputType } from "../agents/base.js";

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

export const synthesisNode: GraphNode<any> = async (state) => {
    console.log("Performing synthesis...");
    // Perform synthesis logic here
    return {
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
