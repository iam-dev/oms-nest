// Stub for optional dependencies that are never called at runtime.
//
// unzipper (pulled in by exceljs) has a lazy `require('@aws-sdk/client-s3')`
// inside Open.s3_v3, a helper exceljs never uses. Turbopack still tries to
// resolve it at build time, so next.config.ts aliases it to this empty module.
module.exports = {};
