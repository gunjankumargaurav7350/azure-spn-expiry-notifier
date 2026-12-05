# Azure Near-Expiry Service Principal Notifier

Scans Microsoft Entra ID App Registrations for client secrets approaching expiration (`<= 30 days`) and flags `WARNING`, `CRITICAL`, or `EXPIRED` credentials before Service Connections fail.

![Architecture & Pipeline Flow](./docs/architecture-pipeline-flow.svg)

## Run Locally
```powershell
node tests/test-spn.js
./scripts/Notify-ExpiringSpns.ps1 -DryRun
```

- [High-Level Design (HLD)](./docs/HLD.md)
- [Low-Level Design (LLD)](./docs/LLD.md)
