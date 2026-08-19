import { ReducedValue, StateSchema } from "@langchain/langgraph";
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


const DueDiligenceState = new StateSchema({
    startupName: z.string().min(1, "Startup name is required"),
    startupDescription: z.string().min(1, "Startup description is required"),
    fundingStage: z.string().optional(),
    researchOutputs: ReducedOutputValue,
    analysisOutputs: ReducedOutputValue,
    fullReport: z.string().optional(),
    investmentDecision: z.record(z.string(), z.any()).optional(),
    currentStage: z.enum(WORKFLOW_STAGES),
    errors: ReducedErrorValue,
    retryCount: z.number().min(0, "Retry count must be a non-negative integer").optional()
});

export type DueDiligenceStateType = z.infer<typeof DueDiligenceState>;

export function createInitialState(startupName: string, startupDescription: string, fundingStage: string | null): DueDiligenceStateType {
    return {
        startupName,
        startupDescription,
        fundingStage,
        researchOutputs: null,
        analysisOutputs: null,
        fullReport: null,
        investmentDecision: null,
        currentStage: WORKFLOW_STAGES.INIT,
        errors: null,
        retryCount: null
    };
}