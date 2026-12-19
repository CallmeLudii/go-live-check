((root) => {
  'use strict';
  const checks = {
    approval: 'Confirm the named approver and production sign-off.',
    effects: 'Verify production data handling, access and external effects.',
    validation: 'Review pilot evidence and verify the stop procedure.'
  };
  function evaluate(state) {
    const issues = Object.entries(checks)
      .filter(([name]) => state[name] !== 'yes')
      .map(([, text]) => text);
    if (issues.length === 0) return {
      status: 'ready', verdict: 'Ready',
      meaning: 'The production checks in this example are confirmed. The named owner makes the release decision.',
      issues
    };
    if (state.pilot === 'yes') return {
      status: 'pilot', verdict: 'Ready for pilot only',
      meaning: 'Keep automatic sending disabled. Run only the approved synthetic, draft-only pilot.',
      issues
    };
    return {
      status: 'blocked', verdict: 'Not ready',
      meaning: 'Production requirements are unresolved and a safe, approved pilot has not been confirmed.',
      issues
    };
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { evaluate };
  else root.GoLiveCheck = { evaluate };
})(globalThis);
