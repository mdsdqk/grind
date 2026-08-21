import { runCompanyProfiler } from "./companyProfiler.js";

async function runCPAgent() {
    const companyName = "Stripe";
    const companyDescription = "Stripe is a technology company that provides financial infrastructure and software for internet businesses. At its core, Stripe lets websites and apps accept credit cards, debit cards, and other digital payments (like Apple Pay or local wallets) by providing simple software tools and APIs. When a customer pays online, Stripe safely handles the transaction, talks to the banks, and moves the money into the business's bank account.";

    try {
        const agentOutput = await runCompanyProfiler(companyName, companyDescription);
        console.log("Agent Output:", agentOutput);
    } catch (error) {
        console.error("Error running company profiler:", error);
    }
}

runCPAgent();