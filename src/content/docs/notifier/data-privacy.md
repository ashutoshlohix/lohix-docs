---
title: "Notifier data and privacy"
description: "What Notifier stores, and what leaves your org."
appliesTo: "Notifier 1.3"
---

## Your data stays in your org

Notifier doesn't connect to any outside service, and it doesn't send anything to Lohix.

## What emails contain

Alert emails go to the recipients you choose, including any outside addresses you type in. They contain:

- your org's name
- limit or package names
- usage figures
- links to your org

Each typed-in address gets its own email, so recipients can't see each other's addresses.

## What Notifier stores

| Record | Kept for |
| --- | --- |
| Limit readings | 30 days |
| Alerts | 90 days |
| Usage analyses, with the names and counts of the top 10 users, apps or classes | 30 days |

You can [change these times](/notifier/settings/#history). Anyone with a Notifier permission set can see usage analyses.

Errors are recorded in [Lohix Logs](/core/logs/), in your own org.
