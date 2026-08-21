import { ConditionalEdgeRouter } from "@langchain/langgraph";
import { DueDiligenceState, DueDiligenceStateType } from "../state/schema.js";
import { NODE_NAMES } from "../state/CONSTANTS.js";

export const checkInitSuccess = (state: any): boolean => {
    const hasErrors = state.errors && state.errors.length > 0 && state.errors.some((error: string) => error.includes("required"));
    
    return !hasErrors;
}

export const checkResearchCompletion = (state: any): boolean => {
    //success rate >= 50%, retry_count < 2
    const researchOutputs = state.researchOutputs || [];

    if (researchOutputs.length > 0) {
        const successCount = researchOutputs.filter((output: Record<string, any>) => output.success === true).length;
        const successRate = (successCount / researchOutputs.length) * 100;
        
        if (successRate >= 50 && (!state.retryCount || state.retryCount < 2)) {
            return true;
        }
    }

    return false;

}

export const initToResearchRouter: ConditionalEdgeRouter<typeof DueDiligenceState, Record<string, any>, typeof NODE_NAMES.RESEARCH_NODE | typeof NODE_NAMES.OUTPUT_NODE> = (state: DueDiligenceStateType): typeof NODE_NAMES.RESEARCH_NODE | typeof NODE_NAMES.OUTPUT_NODE => {
    if (checkInitSuccess(state)) {
        return NODE_NAMES.RESEARCH_NODE;
    }
    return NODE_NAMES.OUTPUT_NODE;
}

export const researchToValidateRouter: ConditionalEdgeRouter<typeof DueDiligenceState, Record<string, any>, typeof NODE_NAMES.VALIDATE_RESEARCH_NODE | typeof NODE_NAMES.RESEARCH_NODE> = (state: DueDiligenceStateType): typeof NODE_NAMES.VALIDATE_RESEARCH_NODE | typeof NODE_NAMES.RESEARCH_NODE => {
    if (checkResearchCompletion(state) || (state.retryCount ?? 0) >= 2) {
        return NODE_NAMES.VALIDATE_RESEARCH_NODE;
    }
    return NODE_NAMES.RESEARCH_NODE;
}