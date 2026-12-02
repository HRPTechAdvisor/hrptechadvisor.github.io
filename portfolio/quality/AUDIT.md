# Portfolio audit and release gate

Baseline a7b147a4bcfe79d9e647a3fa4cabe69f17951916: 95 non-browser JavaScript tests passed locally; tracked JS/MJS syntax checks passed. GitHub Pages deployment and core workflow passed. Identity browser workflow failed because the redesigned professional homepage no longer contains the archived catalog's #products node. This revision preserves that test by moving it to the actual catalog path, separately checks the new homepage, and adds interaction assertions for capacity, routing, VM, racing and space survival. New browser results must be obtained before claiming success.

## Release criteria
- All required workflow jobs pass on the exact candidate commit.
- Test results and screenshots are evidence, not proof of full production readiness.
- Review dependency and asset provenance, licenses, private-data boundaries, responsive layouts, keyboard access, runtime failures and input validation.
- Do not inflate file counts or commit histories. Original V1 and unrelated client repositories are outside this change.

References: https://csrc.nist.gov/projects/ssdf ; https://owasp.org/www-project-application-security-verification-standard/ ; https://www.w3.org/WAI/standards-guidelines/wcag/ ; https://playwright.dev/docs/test-assertions .
