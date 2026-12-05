# Low-Level Design — Azure SPN Near-Expiry Notifier

- `scripts/check-spn-expiry.js`: Parses `passwordCredentials[].endDateTime` and filters `daysLeft <= thresholdDays`.
- `scripts/Notify-ExpiringSpns.ps1`: Queries Entra ID via `az ad app list` in live mode or evaluates `tests/sample-apps.json` in `-DryRun`.

```mermaid
sequenceDiagram
    autonumber
    participant CRON as Daily 07:00 UTC
    participant PS as Notify-ExpiringSpns.ps1
    participant EN as Entra ID
    participant JS as check-spn-expiry.js
    CRON->>PS: Trigger check
    PS->>EN: az ad app list --all
    EN-->>PS: App credentials JSON
    PS->>JS: Filter expiring secrets (<=30d)
    JS-->>PS: Structured alert list
```
