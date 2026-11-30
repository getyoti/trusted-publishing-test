'use strict';

// Throwaway package for validating npm trusted publishing (INF-47760). Do not depend on it.
module.exports = { version: require('./package.json').version };
