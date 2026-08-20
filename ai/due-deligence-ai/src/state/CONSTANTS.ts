export const WORKFLOW_STAGES = {
    INIT: 'init',
    DATA_COLLECTION: 'data_collection',
    DATA_ANALYSIS: 'data_analysis',
    REPORT_GENERATION: 'report_generation',
    INVESTMENT_DECISION: 'investment_decision',
    RESEARCH_COMPLETE: 'research_complete',
    RESEARCH_VALIDATED: 'research_validated',
    ANALYSIS_COMPLETE: 'analysis_complete',
    SYNTHESIS_COMPLETE: 'synthesis_complete',
    COMPLETE: 'complete'
} as const

export const NODE_NAMES = {
    INIT_NODE: 'init',
    RESEARCH_NODE: 'research',
    VALIDATE_RESEARCH_NODE: 'validate_research',
    ANALYSIS_NODE: 'analysis',
    SYNTHESIS_NODE: 'synthesis',
    OUTPUT_NODE: 'output'
} as const

export type WorkflowStage = typeof WORKFLOW_STAGES[keyof typeof WORKFLOW_STAGES];