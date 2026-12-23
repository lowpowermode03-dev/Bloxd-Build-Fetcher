# Enterprise Operations

The Enterprise Operations console is served at `/enterprise/` and calls the authenticated Worker API at `/api/enterprise/*`.

## Access model

The Worker `ADMIN_TOKEN` is the owner credential. Use it to create scoped API keys. API keys are random one-time secrets; only their SHA-256 digests are stored in KV. Keys can be assigned `viewer`, `analyst`, `operator`, or `admin` roles, have an expiry of up to 365 days, and can be revoked.

| Capability | Viewer | Analyst | Operator | Admin |
|---|---:|---:|---:|---:|
| Overview, incidents, annotations, policies, maintenance, retention, approvals | Yes | Yes | Yes | Yes |
| Environment drift report | No | Yes | Yes | Yes |
| Create/update incidents and annotations | No | No | Yes | Yes |
| Request/review promotion approvals | No | No | Yes | Yes |
| Change alert, maintenance and retention controls | No | No | No | Yes |
| Manage access keys and view audit trail | No | No | No | Yes |

All enterprise endpoints require a bearer token. Responses include a request ID, no-store caching, and baseline security headers. Per-key request limiting is applied at the Worker edge.

## Operations

- **Incidents:** create, assign, add notes, and move through open, acknowledged, investigating, mitigated, resolved, and closed.
- **Environment drift:** compare observed asset hashes by URL path across production, preprod, and staging. Missing observations are reported separately from hash mismatches.
- **Promotion approvals:** record a target build and require two distinct reviewers. The requester cannot approve their own request.
- **Alert policies:** set minimum severity and UTC quiet hours. Critical alerts can optionally bypass maintenance windows.
- **Maintenance:** define a time-bounded maintenance window to suppress non-critical Discord notifications.
- **Retention:** configure event, old-archive, and audit retention. Event/archive cleanup runs during monitor scans; audit pruning runs when new audit records are written.
- **Audit:** privileged actions are recorded in a hash-chained KV trail and the console verifies the chain.

## Important boundaries

This is a lightweight operations control plane built on the existing Cloudflare KV binding. The audit trail is tamper-evident, not immutable against an account administrator. KV-based rate limiting is best-effort under concurrency. Promotion approvals are governance records; they do not automatically deploy or promote a build. SSO/SAML/OIDC federation, SCIM provisioning, and immutable external audit storage are not configured.
