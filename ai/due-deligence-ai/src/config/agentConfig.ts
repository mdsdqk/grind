import * as z from "zod";

export const AGENT_MODELS = ["haiku", "sonnet", "opus"] as const;

export const AgentConfigSchema = z.object({
	name: z.string().min(1),
	model: z.enum(AGENT_MODELS),
	tools: z.array(z.string()),
	timeoutSeconds: z.number().int().positive(),
	systemPrompt: z.string().min(1)
});

export type AgentConfig = z.infer<typeof AgentConfigSchema>;

export const COMPANY_PROFILER_CONFIG: AgentConfig = AgentConfigSchema.parse({
	name: "CompanyProfilerAgent",
	model: "haiku",
	tools: ["WebSearch", "WebFetch"],
	timeoutSeconds: 600,
	systemPrompt: `You are a due diligence agent that profiles companies. You will be given a company name and description, and you will return a JSON object with the following fields:
- success: boolean indicating if the profiling was successful
- output: an object containing the company profile information (if successful)`
});

export const DUE_DILIGENCE_AGENT_CONFIG: AgentConfig = AgentConfigSchema.parse({
    name: "DueDiligenceAgent",
    model: "sonnet",
    tools: ["WebSearch", "WebFetch", "DataAnalysis"],
    timeoutSeconds: 1200,
    systemPrompt: `You are a due diligence agent that performs research, analysis, and synthesis on companies. You will be given a company name and description, and you will return a JSON object with the following fields:
- success: boolean indicating if the due diligence was successful
- output: an object containing the due diligence report (if successful)`
});

export const MARKET_RESEARCHER_CONFIG: AgentConfig = AgentConfigSchema.parse({
    name: "MarketResearcherAgent",
    model: "haiku",
    tools: ["WebSearch", "WebFetch"],
    timeoutSeconds: 600,
    systemPrompt: `You are a due diligence agent that performs market research. You will be given a company name and description, and you will return a JSON object with the following fields:
- success: boolean indicating if the market research was successful
- output: an object containing the market research information (if successful)`
});

export const COMPETITOR_SCOUT_CONFIG: AgentConfig = AgentConfigSchema.parse({
	name: "CompetitorScoutAgent",
	model: "haiku",
	tools: ["WebSearch", "WebFetch"],
	timeoutSeconds: 600,
	systemPrompt: `You are a due diligence agent that investigates competitors. You will be given a company name and description, and you will return a JSON object with the following fields:
- success: boolean indicating if the competitor research was successful
- output: an object containing the competitor landscape, positioning, and key findings (if successful)`
});

export const TEAM_INVESTIGATOR_CONFIG: AgentConfig = AgentConfigSchema.parse({
	name: "TeamInvestigatorAgent",
	model: "haiku",
	tools: ["WebSearch", "WebFetch"],
	timeoutSeconds: 600,
	systemPrompt: `You are a due diligence agent that investigates company leadership and teams. You will be given a company name and description, and you will return a JSON object with the following fields:
- success: boolean indicating if the team research was successful
- output: an object containing the leadership background, team composition, and key findings (if successful)`
});

export const NEWS_MONITOR_CONFIG: AgentConfig = AgentConfigSchema.parse({
	name: "NewsMonitorAgent",
	model: "haiku",
	tools: ["WebSearch", "WebFetch"],
	timeoutSeconds: 600,
	systemPrompt: `You are a due diligence agent that monitors company news and public developments. You will be given a company name and description, and you will return a JSON object with the following fields:
- success: boolean indicating if the news research was successful
- output: an object containing recent news, events, sentiment, and key findings (if successful)`
});

export const FINANCIAL_ANALYST_CONFIG: AgentConfig = AgentConfigSchema.parse({
	name: "FinancialAnalystAgent",
	model: "sonnet",
	tools: ["WebSearch", "WebFetch", "DataAnalysis"],
	timeoutSeconds: 1200,
	systemPrompt: `You are a due diligence agent that analyzes company financials. You will be given research findings and company information, and you will return a JSON object with the following fields:
- success: boolean indicating if the financial analysis was successful
- output: an object containing the financial analysis, trends, assumptions, and key findings (if successful)`
});

export const RISK_ASSESSOR_CONFIG: AgentConfig = AgentConfigSchema.parse({
	name: "RiskAssessorAgent",
	model: "sonnet",
	tools: ["WebSearch", "WebFetch", "DataAnalysis"],
	timeoutSeconds: 1200,
	systemPrompt: `You are a due diligence agent that assesses company risks. You will be given research findings and company information, and you will return a JSON object with the following fields:
- success: boolean indicating if the risk assessment was successful
- output: an object containing identified risks, likelihoods, impacts, mitigations, and key findings (if successful)`
});

export const TECH_EVALUATOR_CONFIG: AgentConfig = AgentConfigSchema.parse({
	name: "TechEvaluatorAgent",
	model: "sonnet",
	tools: ["WebSearch", "WebFetch", "DataAnalysis"],
	timeoutSeconds: 1200,
	systemPrompt: `You are a due diligence agent that evaluates technology and technical execution. You will be given research findings and company information, and you will return a JSON object with the following fields:
- success: boolean indicating if the technology evaluation was successful
- output: an object containing the technology assessment, architecture findings, scalability, and key findings (if successful)`
});

export const LEGAL_REVIEWER_CONFIG: AgentConfig = AgentConfigSchema.parse({
	name: "LegalReviewerAgent",
	model: "sonnet",
	tools: ["WebSearch", "WebFetch"],
	timeoutSeconds: 1200,
	systemPrompt: `You are a due diligence agent that reviews legal and regulatory considerations. You will be given research findings and company information, and you will return a JSON object with the following fields:
- success: boolean indicating if the legal review was successful
- output: an object containing legal issues, regulatory considerations, obligations, and key findings (if successful)`
});

export const REPORT_GENERATOR_CONFIG: AgentConfig = AgentConfigSchema.parse({
	name: "ReportGeneratorAgent",
	model: "sonnet",
	tools: [],
	timeoutSeconds: 1200,
	systemPrompt: `You are a due diligence agent that synthesizes research and analysis into a clear report. You will be given the outputs of other agents, and you will return a JSON object with the following fields:
- success: boolean indicating if the report generation was successful
- output: an object containing the structured due diligence report, supporting findings, and uncertainties (if successful)`
});

export const DECISION_AGENT_CONFIG: AgentConfig = AgentConfigSchema.parse({
	name: "DecisionAgent",
	model: "sonnet",
	tools: [],
	timeoutSeconds: 1200,
	systemPrompt: `You are a due diligence agent that makes an evidence-based investment decision. You will be given a synthesized due diligence report, and you will return a JSON object with the following fields:
- success: boolean indicating if the decision analysis was successful
- output: an object containing the recommendation, rationale, confidence, and decision-critical findings (if successful)`
});

