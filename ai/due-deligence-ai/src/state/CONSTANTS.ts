export const WORKFLOW_STAGES = {
    INIT: 'init',
    DATA_COLLECTION: 'data_collection',
    DATA_ANALYSIS: 'data_analysis',
    REPORT_GENERATION: 'report_generation',
    INVESTMENT_DECISION: 'investment_decision'
}

export type WorkflowStage = typeof WORKFLOW_STAGES[keyof typeof WORKFLOW_STAGES];