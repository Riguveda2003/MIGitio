import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const config = JSON.parse(readFileSync('config/agent.json','utf8'));
test('agent version and inbound direction', () => { assert.equal(config.identity.version,8); assert.equal(config.identity.direction,'inbound'); });
test('call duration is seconds, not VAD milliseconds', () => assert.equal(config.call_handling.max_call_duration_seconds,900));
test('live transfer not configured', () => assert.equal(config.call_handling.call_transfer,'not configured'));
