#!/usr/bin/env node
'use strict';
const { readStdinJson, setMarker } = require('./gate-lib');

const input = readStdinJson();

// The exact shape of tool_input for the Skill tool is not documented in the
// hooks reference, so match on the serialized payload instead of a specific
// field name -- this keeps working regardless of whether the skill
// identifier lands in `skill`, `name`, or something else.
const payload = JSON.stringify(input.tool_input || {});
if (payload.includes('orchestrating-agents')) {
  setMarker();
}
