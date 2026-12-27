---
name: pharma-report-integrity
description: Audit pharmacy reporting data lineage, financial reconciliation, authorization, duplicate logic and honest UI states.
---

# Report integrity

1. Inventory existing report functions, routes, documents and tests before implementation. Consult existing ledger, inventory, security and release skills; reuse canonical services.
2. Record stable report ID, purpose, source, grain, tenant/branch scope, permission, time zone, currency, formula, filters, output and evidence. Do not copy proprietary report files or real customer data.
3. Distinguish current snapshot from period movement; distinguish batches from products, posted from draft, and expiration windows from expired stock.
4. Failed or incomplete queries are errors, never zero balances or successful reports. Check query limits, pagination, missing rows, nulls and rounding.
5. For financial reports, reconcile posted journal lines, subsidiary ledgers, opening and closing balances, currencies and reversals using synthetic fixtures. Do not mutate production.
6. Validate report and export authorization, tenant/branch isolation, RTL layout, CSV injection, and download audit. No exports without verified authorization.
7. Run focused unit and integration tests plus existing release gates. Mark PASS only for executed evidence, otherwise FAIL, BLOCKED or NOT RUN. Preserve rollback and do not deploy without review.
