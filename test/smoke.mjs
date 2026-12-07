// Imports the package by name, as Node's ESM loader would for an app, and
// checks that the default and named exports are what the types say
import assert from 'node:assert/strict';
import JSONPad, { JSONPadError, List } from '@basementuniverse/jsonpad-sdk';

assert.equal(typeof JSONPad, 'function', 'default import is the JSONPad class');
assert.ok(new JSONPad('token') instanceof JSONPad);
assert.equal(typeof JSONPadError, 'function');
assert.equal(typeof List, 'function');

console.log('ESM import: ok');

// The options object can come second, with the identity in it, and the
// positional form still works
const withOptions = new JSONPad('token', {
  identityGroup: 'players',
  identityToken: 'identity-token',
  retry: true,
});
assert.equal(withOptions.identityGroup, 'players');
assert.equal(withOptions.identityToken, 'identity-token');
assert.ok(withOptions.retry);

const positional = new JSONPad('token', 'players', 'identity-token', {
  retry: true,
});
assert.equal(positional.identityGroup, 'players');
assert.equal(positional.identityToken, 'identity-token');
assert.ok(positional.retry);

const optionsOnly = new JSONPad('token', undefined, undefined, { retry: true });
assert.equal(optionsOnly.identityGroup, undefined);
assert.ok(optionsOnly.retry);

console.log('Constructor forms: ok');
