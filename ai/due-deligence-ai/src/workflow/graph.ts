import { END, START, StateGraph } from "@langchain/langgraph"
import { DueDiligenceState, DueDiligenceStateType } from "../state/schema.js";
import { analysisNode, initNode, outputNode, researchNode, synthesisNode, validateResearchNode } from "./nodes.js";
import { NODE_NAMES } from "../state/CONSTANTS.js";
import { initToResearchRouter, researchToValidateRouter } from "./routing.js";

function createDueDiligenceGraph() {
    const workflowGraph = new StateGraph(DueDiligenceState)
        .addNode(NODE_NAMES.INIT_NODE, initNode)
        .addNode(NODE_NAMES.RESEARCH_NODE, researchNode)
        .addNode(NODE_NAMES.VALIDATE_RESEARCH_NODE, validateResearchNode)
        .addNode(NODE_NAMES.ANALYSIS_NODE, analysisNode)
        .addNode(NODE_NAMES.SYNTHESIS_NODE, synthesisNode)
        .addNode(NODE_NAMES.OUTPUT_NODE, outputNode)
        .addEdge(START, NODE_NAMES.INIT_NODE)
        .addConditionalEdges(NODE_NAMES.INIT_NODE, initToResearchRouter, [NODE_NAMES.RESEARCH_NODE, NODE_NAMES.OUTPUT_NODE])
        .addConditionalEdges(NODE_NAMES.RESEARCH_NODE, researchToValidateRouter, [NODE_NAMES.VALIDATE_RESEARCH_NODE, NODE_NAMES.RESEARCH_NODE])
        .addEdge(NODE_NAMES.VALIDATE_RESEARCH_NODE, NODE_NAMES.ANALYSIS_NODE)
        .addEdge(NODE_NAMES.ANALYSIS_NODE, NODE_NAMES.SYNTHESIS_NODE)
        .addEdge(NODE_NAMES.SYNTHESIS_NODE, NODE_NAMES.OUTPUT_NODE)
        .addEdge(NODE_NAMES.OUTPUT_NODE, END);

    return workflowGraph.compile();
}

export function runDueDiligence(initialState: DueDiligenceStateType) {
    const graph = createDueDiligenceGraph();
    return graph.invoke(initialState);
}