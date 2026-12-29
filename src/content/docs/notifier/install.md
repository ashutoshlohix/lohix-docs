---
title: "Install Notifier"
description: "What to check first, and how to install the two packages."
appliesTo: "Notifier 1.3 with Lohix Core 1.4"
---

**You need:** a System Administrator login. Try it in a sandbox first.

## Before you install

**Decide who will run monitoring.** Checks run as the person who starts them. Use an active System Administrator. If that person is deactivated, monitoring stops until another admin restarts it.

**Check email delivery.** In **Setup > Deliverability**, the access level must be **All email**. Sandboxes often start with **System email only**, so no alerts arrive.

## Install the packages

Install in this order. For both, choose **Install for Admins Only**.

1. **Lohix Core:** [ask Lohix for the link](https://www.lohixsolutions.com/contact-lohixsolutions-salesforcepartner). Wait until it finishes. Skip this step if you already have it.
2. **Notifier:** [ask Lohix for the link](https://www.lohixsolutions.com/contact-lohixsolutions-salesforcepartner)

## Check that it worked

- **Setup > Installed Packages** lists **Lohix Core** and **Notifier**.
- **Notifier** appears in the App Launcher after you [give yourself access](/notifier/permissions/).

Nothing is checked and no alerts are sent until you [start monitoring](/notifier/start-monitoring/).

## Rules you get at install

The person who installs Notifier becomes the recipient of these rules.

| Rule | Warning | Critical | State |
| --- | --- | --- | --- |
| **All other org limits** | 90% | 95% | On |
| **All installed packages: expiry** | 30 days left | 7 days left | On |
| **All installed packages: seat usage** | 90% | 100% | On |
| **All user licenses** | 90% | 100% | On |
| **Failed Apex jobs (24 hours)** | 3 failed jobs | 10 failed jobs | On |
| Daily API Requests, Data Storage, File Storage, Daily Async Apex Executions, Daily Single Emails | 80% | 95% | Off until you add them during setup |

## Next step

[Give people access](/notifier/permissions/)
