import { ExtractStateType, ReducedValue, StateSchema } from "@langchain/langgraph";
import * as z from "zod";
import { WORKFLOW_STAGES } from "./CONSTANTS.js";

const ReducedOutputValue = new ReducedValue(
    z.array(z.record(z.string(), z.any())).optional(),
    {
        reducer: (left: Array<Record<string, any>> | undefined, right: Array<Record<string, any>> | undefined): Array<Record<string, any>> | undefined => {
            return left?.concat(right || []) || right;
        }
    }
);

const ReducedErrorValue = new ReducedValue(
    z.array(z.string()).optional(),
    {
        reducer: (left: Array<string> | undefined, right: Array<string> | undefined): Array<string> | undefined => {
            return left?.concat(right || []) || right;
        }
    }
);


export const DueDiligenceState = new StateSchema({
    startupName: z.string().min(1, "Startup name is required"),
    startupDescription: z.string().min(1, "Startup description is required"),
    fundingStage: z.string().optional(),
    researchOutputs: ReducedOutputValue,
    analysisOutputs: ReducedOutputValue,
    fullReportPath: z.string().optional(),
    investmentDecision: z.record(z.string(), z.any()).optional(),
    currentStage: z.enum(WORKFLOW_STAGES),
    errors: ReducedErrorValue,
    retryCount: z.number().min(0, "Retry count must be a non-negative integer").optional()
});

export type DueDiligenceStateType = ExtractStateType<typeof DueDiligenceState>;

export function createInitialState(startupName: string, startupDescription: string, fundingStage?: string): DueDiligenceStateType {
    return {
        startupName,
        startupDescription,
        fundingStage: fundingStage ?? undefined,
        researchOutputs: undefined,
        analysisOutputs: undefined,
        fullReportPath: undefined,
        investmentDecision: undefined,
        currentStage: WORKFLOW_STAGES.INIT,
        errors: undefined,
        retryCount: undefined
    };
}