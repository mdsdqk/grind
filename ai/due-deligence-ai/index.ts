import { runDueDiligence } from './src/workflow/graph.js';
import { createInitialState } from './src/state/schema.js';

const runner = await runDueDiligence(
	createInitialState(
		"Stripe",
		"Stripe is a technology company that provides financial infrastructure and software for internet businesses. At its core, Stripe lets websites and apps accept credit cards, debit cards, and other digital payments (like Apple Pay or local wallets) by providing simple software tools and APIs. When a customer pays online, Stripe safely handles the transaction, talks to the banks, and moves the money into the business's bank account. Stripe is a technology company that provides financial infrastructure and software for internet businesses. At its core, Stripe lets websites and apps accept credit cards, debit cards, and other digital payments (like Apple Pay or local wallets) by providing simple software tools and APIs. When a customer pays online, Stripe safely handles the transaction, talks to the banks, and moves the money into the business's bank account."
	)
);

console.log(runner);

