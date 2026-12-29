---
title: "Use Notifier in Flows"
description: "Read limits, start an analysis or snooze a rule from Flow Builder."
appliesTo: "Notifier 1.3"
---

Notifier adds eight actions to Flow Builder.

**You need:** the person running the Flow needs a Notifier permission set. Two actions need **Notifier Admin**, as shown below.

## Actions

| Action | What it does | What to enter |
| --- | --- | --- |
| **Notifier: Get Org Limit** | Gets the current usage of one limit | **Limit Key** |
| **Notifier: Get Limit Status** | Gets the usage, status and forecast of one or all monitored limits | **Limit Key**, or leave it empty for all |
| **Notifier: Get At-Risk Limits** | Lists limits that are high or forecast to run out | **Minimum Percent** (70 if empty) and **Forecast Window Hours** (6 if empty) |
| **Notifier: Get Limit Forecast** | Says when a limit will reach 100% | **Limit Key** |
| **Notifier: Start Usage Analysis** | Starts an analysis | **Limit Key** |
| **Notifier: Get Usage Analysis** | Gets the result of an analysis | **Analysis Id** |
| **Notifier: Acknowledge Alert** | Acknowledges an alert or rule. Needs **Notifier Admin** | **Alert Id** or **Rule Id** |
| **Notifier: Snooze Rule** | Snoozes a rule. Needs **Notifier Admin** | **Rule Id** and **Hours** |

**Limit Key** is the API name of the limit, such as `DailyApiRequests` or `DailyAsyncApexExecutions`.

Every action returns a **Summary** in plain language, which you can put straight into an email or a screen.

To loop over limits, set **Include Limit Records** to true. You then get up to 10 limits, most used first.

## Start a Flow when an alert is raised

1. In **Setup > Flows**, create a **Platform Event-Triggered Flow**.
2. Choose the platform event **Notifier Limit Alert**.
3. Add your steps, then save and activate the Flow.

## Reports

Notifier also includes three reports:

- **Notifier alerts by check run**
- **Notifier alerts by item**
- **Notifier breaches by week**
