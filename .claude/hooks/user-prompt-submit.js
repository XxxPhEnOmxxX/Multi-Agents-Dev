#!/usr/bin/env node
'use strict';
const { readStdinJson, clearMarker } = require('./gate-lib');

const input = readStdinJson();

// Only reset the gate on prompts that originate directly from the human
// user. Subagents spawned via the Agent tool can also trigger
// UserPromptSubmit; they have no path to invoke `orchestrating-agents`
// themselves, so resetting the marker for them would deadlock delegated
// implementation work started by the root session.
const humanSources = new Set(['conversation', 'command_line']);
if (humanSources.has(input.source)) {
  clearMarker();
}

process.stdout.write(JSON.stringify({
  additionalContext:
    'Before responding or taking any action this turn, invoke the `orchestrating-agents` ' +
    'skill first. It classifies this request and determines whether it needs a direct ' +
    'answer, a lighter validation path, or the full mandatory delivery lifecycle.'
}));
