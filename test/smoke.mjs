// Imports the package by name, as Node's ESM loader would for an app, and
// checks that the default and named exports are what the types say
import assert from 'node:assert/strict';
import JSONPad, { JSONPadError, List } from '@basementuniverse/jsonpad-sdk';

assert.equal(typeof JSONPad, 'function', 'default import is the JSONPad class');
assert.ok(new JSONPad('token') instanceof JSONPad);
assert.equal(typeof JSONPadError, 'function');
assert.equal(typeof List, 'function');

console.log('ESM import: ok');
