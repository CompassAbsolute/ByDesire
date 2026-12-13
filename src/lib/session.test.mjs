import test from 'node:test';
import assert from 'node:assert/strict';
import { createSession, passwordMatches, SESSION_SECONDS, sessionValid } from './session.js';

test('only the configured password matches, and a missing or short one never does', () => {
  assert.ok(passwordMatches('correct horse battery', 'correct horse battery'));
  assert.ok(!passwordMatches('wrong', 'correct horse battery'));
  for (const unset of [undefined, '', 'short']) assert.ok(!passwordMatches(unset ?? '', unset));
  assert.ok(!passwordMatches(null, 'correct horse battery'));
});

test('a session ends on time and cannot be forged or extended', () => {
  const token = createSession('secret', 0);
  const end = SESSION_SECONDS * 1000;
  assert.ok(sessionValid(token, 'secret', end - 1));
  assert.ok(!sessionValid(token, 'secret', end));
  assert.ok(!sessionValid(token, 'changed password', 1));
  assert.ok(!sessionValid(`${end * 2}.${token.split('.')[1]}`, 'secret', 1));
  for (const bad of [undefined, '', '.', 'x.y', `${end}.`, `${end}`]) assert.ok(!sessionValid(bad, 'secret', 1));
});
