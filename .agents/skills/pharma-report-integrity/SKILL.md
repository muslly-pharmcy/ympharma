---
name: pharma-report-integrity
description: Audit pharmacy reporting requirements, provenance, reconciliation, tenant isolation, export, and truthful status.
---

# Reporting integrity

Use existing pharma-ledger-integrity and pharma-release-gate skills first for financial and release rules. This skill supplements them; do not install dependencies or duplicate ledgers.

1. Inventory existing report services, routes, queries, schemas and UI actions. Map each requirement to an existing verified implementation or pending gap; never infer functionality from a filename.
2. Use reference systems only in read-only mode. Record generic functional requirements, not proprietary templates, secrets, or production patient/customer data. Avoid clicking save, post, delete, send or print.
3. For each report define scope, date semantics, currency, exact-decimal formula, authorized organization/branch, source tables and pagination. Separate historical balances from period movement; distinguish zero, unavailable and incomplete.
4. Require the caller's authorized tenant context, RLS or equivalent server enforcement, and authorization on download. Never use global service-role queries for commercial tenant reporting.
5. Reconcile synthetic fixtures against immutable ledger and inventory movements. Test returns, discounts, bonus units, reversals, multiple branches, time boundaries, retry and cross-tenant access.
6. Verify Arabic/English rendering, totals, PDF/Excel export and empty/error states. Protect against spreadsheet formula injection.
7. Mark each gate PASS only with executed evidence; otherwise FAIL, BLOCKED or NOT RUN. Never display success after a timer or use sample rows as a real report history.
8. Update the existing registry, avoid semantic duplicates, and require independent review before enabling a report or deploying.

No production data changes or deployment are authorized by this skill.
