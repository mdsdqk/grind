import * as z from "zod";
import { Query, query } from "@anthropic-ai/claude-agent-sdk"
import { AgentConfig } from "../config/agentConfig.js";

export const AGENT_OUTPUT_SCHEMA = z.object({
    success: z.boolean(),
    output: z.any().optional(),
    rawOutput: z.string().optional(),
    error: z.string().optional(),
    agentName: z.string(),
    executionTimeMs: z.number().int().nonnegative()
});

export type AgentOutputType = z.infer<typeof AGENT_OUTPUT_SCHEMA>;

export async function getRawAgentOutput(queryOutput: Query): Promise<unknown> {
    for await (const message of queryOutput) {
        if (message.type !== "result") {
            continue;
        }

        if (message.subtype !== "success") {
            throw new Error(`Agent failed: ${message.errors.join(", ")}`);
        }

        return message.structured_output ?? message.result;
    }

    throw new Error("Agent produced no result");
}

export function parseAgentOutput(rawOutput: unknown): AgentOutputType {
    if (rawOutput === null || rawOutput === undefined || rawOutput === "") {
        throw new Error("Agent output is empty");
    }

    if (typeof rawOutput === "object") {
        return AGENT_OUTPUT_SCHEMA.parse(rawOutput);
    }

    if (typeof rawOutput !== "string") {
        throw new Error(`Unsupported agent output type: ${typeof rawOutput}`);
    }

    const text = rawOutput.trim();
    const fencedJson = text.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i)?.[1];
    const jsonText = fencedJson ?? text;

    let parsed: unknown;
    try {
        parsed = JSON.parse(jsonText);
    } catch (error) {
        throw new Error("Agent output was not valid JSON", { cause: error });
    }

    return AGENT_OUTPUT_SCHEMA.parse(parsed);
}

export async function runAgent(config: AgentConfig, prompt: string): Promise<AgentOutputType> {
    const queryOutput = query({
        prompt: prompt,
        options: {
            agent: config.name,
            allowedTools: config.tools,
            model: config.model,
            systemPrompt: config.systemPrompt,
            loadTimeoutMs: config.timeoutSeconds * 1000,
            outputFormat: {
                type: "json_schema",
                schema: z.toJSONSchema(AGENT_OUTPUT_SCHEMA, { target: "draft-07" })
            }
        }
    });
    const rawOutput = await getRawAgentOutput(queryOutput);

    return parseAgentOutput(rawOutput);
}