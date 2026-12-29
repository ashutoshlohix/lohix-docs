---
title: "Find out what used a limit"
description: "See the top users, apps or Apex classes behind a limit."
appliesTo: "Notifier 1.3"
---

**Analyze usage** shows who or what used a limit. It works for two limits:

| Limit | What you see | What you need |
| --- | --- | --- |
| **Daily API Requests** | Top users, apps and API types | The **View Event Log Files** permission, and a log from Salesforce |
| **Daily Async Apex Executions** | Top Apex classes, users and job types from the last 24 hours | Nothing extra |

**You need:** the **Notifier Admin** or **Notifier Viewer** permission set.

## Run an analysis

1. On **Home**, select **Analyze usage** next to the limit. You can also start it from an alert for that limit.
2. Wait a moment for the result.
3. Look at **By user**, **By app or class** and **By type**.

## If API usage isn't available

- **No log yet:** Salesforce writes the API log the day after and keeps it for one day, unless your org has Event Monitoring. Try again the next day.
- **Permission message:** ask your admin for **View Event Log Files**.
- **Log too large:** Notifier can read log files up to 4 MB. Open a larger file in an event log viewer.

## Who can see the results

Anyone with a Notifier permission set can see saved results. Each one keeps the names and counts of the top 10 users, apps or classes.
