import { runDueDiligence } from './src/workflow/graph.js';
import { createInitialState } from './src/state/schema.js';

const runner = await runDueDiligence(
	createInitialState(
		"Example Startup",
		"This is an example startup for due diligence analysis."
	)
);

console.log(runner);

