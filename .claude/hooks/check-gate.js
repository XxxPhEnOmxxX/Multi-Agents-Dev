#!/usr/bin/env node
'use strict';
const { markerExists, decide } = require('./gate-lib');

// Fires only for Edit|Write|MultiEdit|NotebookEdit|Agent (see settings.json
// matcher) -- unconditional gate, since these tools always have real effect.
if (!markerExists()) {
  decide('orchestrating-agents has not been invoked yet for this request.');
}
