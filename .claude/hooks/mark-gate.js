#!/usr/bin/env node
'use strict';
const { readStdinJson, setMarker } = require('./gate-lib');

const input = readStdinJson();
const toolInput = input.tool_input || {};
const SKILL_NAME = 'orchestrating-agents';

// The exact field name for the Skill tool's skill identifier is not
// documented in the hooks reference. Only trust an exact match against a
// short whitelist of likely field names. A broader scan over the whole
// serialized payload was tried and rejected: it also matches unrelated
// Skill calls whose free-text arguments merely mention
// "orchestrating-agents" in passing (e.g. a discussion prompt), which would
// open the gate without the skill actually having been invoked. Failing to
// set the marker is the safe direction for a security gate; failing to
// require it is not.
const candidateFields = ['skill', 'name', 'skillName', 'skill_name'];
const matched = candidateFields.some((f) => toolInput[f] === SKILL_NAME);

if (matched) {
  setMarker();
} else if (new RegExp(`\\b${SKILL_NAME}\\b`).test(JSON.stringify(toolInput))) {
  // Diagnostic only, never sets the marker: helps identify the real field
  // name during live-session validation if none of the candidates above
  // turn out to be correct.
  process.stderr.write(
    `[orchestration-gate] mark-gate: saw "${SKILL_NAME}" in tool_input but no candidate field matched -- inspect payload: ${JSON.stringify(toolInput)}\n`
  );
}
