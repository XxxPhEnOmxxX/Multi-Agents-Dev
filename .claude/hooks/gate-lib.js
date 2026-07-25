'use strict';
const fs = require('fs');
const path = require('path');

function projectDir() {
  return process.env.CLAUDE_PROJECT_DIR || process.cwd();
}

function markerPath() {
  return path.join(projectDir(), '.claude', '.session', 'orchestration-ack');
}

function readStdinJson() {
  try {
    return JSON.parse(fs.readFileSync(0, 'utf-8'));
  } catch {
    return {};
  }
}

function gateMode() {
  try {
    const raw = fs.readFileSync(path.join(projectDir(), '.claude', 'hooks', 'gate-config.json'), 'utf-8');
    const cfg = JSON.parse(raw);
    return cfg.mode === 'enforce' ? 'enforce' : 'log';
  } catch {
    return 'log';
  }
}

function markerExists() {
  return fs.existsSync(markerPath());
}

function setMarker() {
  const p = markerPath();
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, new Date().toISOString());
}

function clearMarker() {
  try {
    fs.rmSync(markerPath(), { force: true });
  } catch {
    // ignore
  }
}

// Block via exit code 2 in 'enforce' mode; in 'log' mode, report to stderr
// and exit 0 so nothing is actually blocked yet (safe staged rollout).
function decide(reason) {
  const mode = gateMode();
  if (mode === 'enforce') {
    process.stderr.write(`[orchestration-gate] BLOCKED: ${reason}\n`);
    process.exit(2);
  }
  process.stderr.write(`[orchestration-gate] (log-only, would block) ${reason}\n`);
  process.exit(0);
}

module.exports = { readStdinJson, gateMode, markerExists, setMarker, clearMarker, decide };
