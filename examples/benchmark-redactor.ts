import { performance } from "node:perf_hooks";
import { Redactor } from "../src/security/redactor.js";

const ITERATIONS = 200_000;
const SAMPLE = "ordinary sandbox output without matching secret values\n";

const redactor = Redactor.fromEnv({
  API_KEY: "sk-redactor-benchmark-secret-value",
});

let checksum = 0;
const startedAt = performance.now();

for (let i = 0; i < ITERATIONS; i += 1) {
  checksum += redactor.redact(SAMPLE).length;
}

const elapsedMs = performance.now() - startedAt;

process.stdout.write(
  `redactor no-secret ${ITERATIONS} iterations: ${elapsedMs.toFixed(3)}ms checksum=${checksum}\n`,
);
