# High-Level Design — Azure SPN Near-Expiry Notifier

![Architecture & Pipeline Flow](./architecture-pipeline-flow.svg)

```mermaid
flowchart LR
    ENTRA["Microsoft Entra ID (az ad app list)"] --> PARSE["check-spn-expiry.js"]
    PARSE -->|"<= 30d"| WARN["WARNING Notification"]
    PARSE -->|"<= 7d"| CRIT["CRITICAL Escalation"]
    PARSE -->|"<= 0d"| EXP["EXPIRED Alert"]
```
