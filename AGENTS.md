# Engineering guidance

- Treat authentication, authorization, evidence, and audit data as security-sensitive.
- Validate untrusted input at the API boundary with shared Zod contracts.
- Keep persistence models out of frontend code and avoid exposing internal identifiers unnecessarily.
- Add tests for permission decisions and state transitions.
- Do not weaken security or quality checks to make a change pass.
