# Near-Expiry Service Principal Credential Notifier

Scans Microsoft Entra ID Service Principals (App Registrations) for client secrets and certificates approaching expiration within a configurable window (default `30` days) and notifies application owners prior to outage.

## Repository Layout

```text
.
├── .github/workflows/spn-expiry.yml
├── azure-pipelines.yml
├── docs/
│   ├── HLD.md
│   ├── LLD.md
│   └── architecture-pipeline-flow.svg
├── scripts/
│   ├── Notify-ExpiringSpns.ps1
│   └── check-spn-expiry.js
└── tests/
    ├── sample-apps.json
    └── test-spn.js
```

![Architecture & Pipeline Flow](./docs/architecture-pipeline-flow.svg)

## Prerequisites

- **Node.js** `20+`
- **PowerShell** `7+` (or Windows PowerShell `5.1`)
- For live Entra ID scanning: **Azure CLI** (`az login`) with `Directory.Read.All` / `Application.Read.All` permission

## Step-by-Step Execution Guide

1. **Clone the repository**
   ```bash
   git clone https://github.com/gunjankumargaurav7350/azure-spn-expiry-notifier.git
   cd azure-spn-expiry-notifier
   ```

2. **Check syntax & run unit tests**
   ```bash
   node --check scripts/check-spn-expiry.js
   node tests/test-spn.js
   ```

3. **Test expiry evaluation directly with Node.js**
   ```bash
   node scripts/check-spn-expiry.js tests/sample-apps.json 2026-12-05T09:00:00Z
   ```

4. **Run the PowerShell scanner in Dry-Run mode**
   ```powershell
   ./scripts/Notify-ExpiringSpns.ps1 -ThresholdDays 30 -SampleJson "./tests/sample-apps.json" -DryRun
   ```

5. **Scan live Entra ID App Registrations (Production)**
   Export live applications via Azure CLI and pass the JSON to the notifier:
   ```powershell
   az login
   az ad app list --all --query "[].{appId:appId,displayName:displayName,passwordCredentials:passwordCredentials}" -o json > live-apps.json
   ./scripts/Notify-ExpiringSpns.ps1 -ThresholdDays 30 -SampleJson "./live-apps.json"
   ```

6. **Automate daily checks in CI/CD**
   - Configure OIDC / Service Principal credentials and schedule [.github/workflows/spn-expiry.yml](./.github/workflows/spn-expiry.yml) or [azure-pipelines.yml](./azure-pipelines.yml).

## Design Docs
- [High-Level Design (HLD)](./docs/HLD.md)
- [Low-Level Design (LLD)](./docs/LLD.md)
