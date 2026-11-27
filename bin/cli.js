#!/usr/bin/env node
'use strict';

const fs = require('fs');
const os = require('os');
const path = require('path');

const SKILL_NAME = 'unslop-your-build';
const SKILL_SOURCE = path.join(__dirname, '..', 'skill', 'SKILL.md');
const PKG_VERSION = require('../package.json').version;

/**
 * Build the supported agent install targets from current home and working dirs.
 * @param {string} homeDir
 * @param {string} cwd
 */
function getTargets(homeDir, cwd) {
  return [
    {
      id: 'claude',
      flag: '--claude',
      label: 'Claude Code',
      detectDir: path.join(homeDir, '.claude'),
      dest: path.join(homeDir, '.claude', 'skills', SKILL_NAME, 'SKILL.md'),
    },
    {
      id: 'cursor',
      flag: '--cursor',
      label: 'Cursor',
      detectDir: path.join(homeDir, '.cursor'),
      dest: path.join(homeDir, '.cursor', 'skills', SKILL_NAME, 'SKILL.md'),
    },
    {
      id: 'antigravity',
      flag: '--antigravity',
      label: 'Google Antigravity',
      detectDir: path.join(homeDir, '.gemini'),
      dest: path.join(homeDir, '.gemini', 'config', 'skills', SKILL_NAME, 'SKILL.md'),
    },
    {
      id: 'codex',
      flag: '--codex',
      label: 'Codex (project-local)',
      detectDir: path.join(cwd, '.codex'),
      dest: path.join(cwd, '.codex', 'skills', SKILL_NAME, 'SKILL.md'),
    },
    {
      id: 'project',
      flag: '--project',
      label: 'Project (.agents/skills)',
      detectDir: null,
      dest: path.join(cwd, '.agents', 'skills', SKILL_NAME, 'SKILL.md'),
    },
  ];
}

function printHelp() {
  console.log(`
${SKILL_NAME} v${PKG_VERSION}
Install the unslop-your-build guardrail SKILL.md into your AI coding agents.

Usage:
  npx ${SKILL_NAME} [options]

Options:
  (no flags)       Auto-detect installed agents (~/.claude, ~/.cursor, ~/.gemini, .codex)
  --all            Install into all supported global & project targets
  --claude         Install into Claude Code (~/.claude/skills/${SKILL_NAME}/SKILL.md)
  --cursor         Install into Cursor (~/.cursor/skills/${SKILL_NAME}/SKILL.md)
  --antigravity    Install into Google Antigravity (~/.gemini/config/skills/${SKILL_NAME}/SKILL.md)
  --codex          Install into Codex (./.codex/skills/${SKILL_NAME}/SKILL.md)
  --project        Install into current repo (./.agents/skills/${SKILL_NAME}/SKILL.md)
  -v, --version    Show version
  -h, --help       Show this help message
`.trim());
}

function resolveSelectedTargets(args, targets) {
  if (args.includes('--all')) {
    return targets;
  }

  const explicit = targets.filter((t) => args.includes(t.flag));
  if (explicit.length > 0) {
    return explicit;
  }

  // Auto-detect only targets whose agent root directory already exists
  return targets.filter((t) => t.detectDir && fs.existsSync(t.detectDir));
}

function installSkill(target, content) {
  fs.mkdirSync(path.dirname(target.dest), { recursive: true });
  fs.writeFileSync(target.dest, content, 'utf8');
}

function main() {
  const args = process.argv.slice(2);

  if (args.includes('-h') || args.includes('--help')) {
    printHelp();
    return;
  }

  if (args.includes('-v') || args.includes('--version')) {
    console.log(PKG_VERSION);
    return;
  }

  const homeDir = process.env.UNSLOP_HOME || os.homedir();
  const cwd = process.cwd();
  const targets = getTargets(homeDir, cwd);

  const validFlags = new Set([
    '--all',
    '--claude',
    '--cursor',
    '--antigravity',
    '--codex',
    '--project',
    '-h',
    '--help',
    '-v',
    '--version',
  ]);
  const unknown = args.filter((a) => !validFlags.has(a));
  if (unknown.length > 0) {
    console.error(`Unknown option(s): ${unknown.join(', ')}\n`);
    printHelp();
    process.exit(1);
  }

  if (!fs.existsSync(SKILL_SOURCE)) {
    console.error(`Error: Skill file not found at ${SKILL_SOURCE}`);
    process.exit(1);
  }

  const selected = resolveSelectedTargets(args, targets);
  if (selected.length === 0) {
    console.log('No agent directories detected (~/.claude, ~/.cursor, ~/.gemini, ./.codex).');
    console.log('Run with --all, --project, or a specific agent flag:\n');
    printHelp();
    return;
  }

  const content = fs.readFileSync(SKILL_SOURCE, 'utf8');
  console.log(`Installing ${SKILL_NAME}...\n`);

  for (const target of selected) {
    installSkill(target, content);
    console.log(`  ✓ ${target.label} -> ${target.dest}`);
  }

  console.log('\nDone! Your agent will now pause and block UI slop automatically.');
}

main();
