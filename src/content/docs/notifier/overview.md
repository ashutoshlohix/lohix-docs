---
title: "Notifier overview"
description: "What Notifier watches and how it warns people."
appliesTo: "Notifier 1.3"
---

Salesforce limits how much an org can use, such as API requests, storage and emails. When a limit runs out, things stop working. Notifier warns the right people before that happens.

Everything runs inside your Salesforce org.

## What it watches

| Type | Alerts when |
| --- | --- |
| **Org limits** | Usage reaches a percentage of the limit |
| **Package expiry** | A package has a set number of days left |
| **Package seat usage** | A percentage of a package's seats is used |
| **User licenses** | A percentage of a license type is used |
| **Failed Apex jobs** | A set number of jobs failed in the last 24 hours |

## How it warns people

Notifier checks your org on a schedule, usually every 15 minutes. When something reaches its warning or critical level, it sends an email, a notification under the bell icon in Salesforce, or both.

It can also [warn you early](/notifier/manage-rules/#early-warnings), when usage jumps suddenly or is on track to run out.

## Set it up

1. [Install Lohix Core and Notifier](/notifier/install/)
2. [Give people access](/notifier/permissions/)
3. [Start monitoring](/notifier/start-monitoring/)
4. [Create and manage rules](/notifier/manage-rules/)

## If you only receive alerts

Read [What each alert means](/notifier/user-guide/).

## More about Notifier

- [Change settings](/notifier/settings/)
- [Find out what used a limit](/notifier/usage-analysis/)
- [Use Notifier in Flows](/notifier/flows/)
- [Data and privacy](/notifier/data-privacy/)
- [Upgrade or uninstall](/notifier/upgrade-uninstall/)
