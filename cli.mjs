#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { evaluateScenarios } from './examples.mjs';

try {
  const [file, ...extra] = process.argv.slice(2);
  if (!file || extra.length || file === '--help' || file === '-h') {
    console.log('Usage: scapeprofit-examples scenarios.json');
    process.exitCode = file && !extra.length ? 0 : 1;
  } else {
    const scenarios = JSON.parse(await readFile(file, 'utf8'));
    console.log(JSON.stringify(evaluateScenarios(scenarios), null, 2));
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
