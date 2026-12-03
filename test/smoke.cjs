// Requires the package by name, as a CommonJS app would
const assert = require('node:assert/strict');
const sdk = require('@basementuniverse/jsonpad-sdk');

assert.equal(typeof sdk.default, 'function', 'require().default is the JSONPad class');
assert.ok(new sdk.default('token') instanceof sdk.default);
assert.equal(typeof sdk.JSONPadError, 'function');
assert.equal(typeof sdk.List, 'function');

console.log('CommonJS require: ok');
