#!/usr/bin/env node
'use strict';
const { readStdinJson, markerExists, decide } = require('./gate-lib');

const input = readStdinJson();
const command = (input.tool_input && input.tool_input.command) || '';

// Only gate Bash commands with real effect (commit/push/PR/delete family).
// Read-only commands (git status, ls, cat, grep, ...) stay free so
// orchestrating-agents itself can investigate before classifying.
const riskPatterns = [
  /\bgit\s+commit\b/i,
  /\bgit\s+push\b/i,
  /\bgh\s+pr\s+(create|merge|close)\b/i,
  /\brm\s/i,
  /\bRemove-Item\b/i,
  /\bmv\s/i,
];

const isRisky = riskPatterns.some((re) => re.test(command));
if (isRisky && !markerExists()) {
  decide(`command matches a risk pattern and orchestrating-agents has not been invoked yet: ${command}`);
}
