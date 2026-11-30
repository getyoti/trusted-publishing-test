'use strict';

const test = require('node:test');
const assert = require('node:assert');
const pkg = require('..');

test('exports the package version', () => {
  assert.strictEqual(pkg.version, require('../package.json').version);
});
