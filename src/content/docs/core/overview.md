---
title: "Lohix Core overview"
description: "What Lohix Core is, which apps need it and what it adds to your org."
appliesTo: "Lohix Core 1.4"
---

Lohix Core is the base package that other Lohix apps share. It sends their notifications, keeps their error logs and runs their scheduled jobs.

It has no app of its own in the App Launcher. You install it once, before the first Lohix app that needs it.

## Which apps need it

| App | Needs Lohix Core |
| --- | --- |
| Notifier | Yes |
| Lohix Alerts | Yes |
| Data Migration Manager | No |

## What it adds to your org

| Item | What it's for |
| --- | --- |
| **Lohix Logs** tab | Errors and warnings recorded by Lohix apps. See [Read the logs](/core/logs/) |
| **Lohix Banner** component | A message banner for Lightning pages, Flow screens and Experience Cloud sites. See [Add a banner](/core/banner/) |
| **Lohix Core Admin** permission set | Lets someone read and delete the logs |
| **Lohix Core User** permission set | Lets a person's errors be written to the logs. You rarely need it, because the Notifier permission sets already include this access |

## Next steps

- [Install Lohix Core](/core/install/)
- [Upgrade or uninstall](/core/upgrade-uninstall/)
