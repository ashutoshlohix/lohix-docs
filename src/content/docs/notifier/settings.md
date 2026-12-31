---
title: "Change Notifier settings"
description: "Check interval, quiet hours, emails, reports and history."
appliesTo: "Notifier 1.3"
---

Open **Notifier** and go to the **Settings** tab.

**You need:** the **Notifier Admin** permission set.

## Monitoring

| Setting | What it does |
| --- | --- |
| **Check interval** | How often Notifier checks your org, from every 5 minutes to every 24 hours. Select **Apply interval** to save it. Monitoring then runs as you |
| **Spike check** | Checks org limits every 5, 10 or 15 minutes between the main checks, so sudden rises are caught sooner. Off by default. Works only for rules on a single org limit |
| **Stop monitoring** | Stops all checks, summaries and reports until you start again |

About the spike check:

- Choose a shorter time than your **Check interval**, or it won't run.
- It alerts when a limit reaches its warning or critical level, even if **Alert on a sudden rise** is off for the rule. To hear about sudden rises below those levels, [turn that on](/notifier/manage-rules/#early-warnings).
- It doesn't send reminders. Those come from the main check.

It also needs more scheduled jobs. For example, every 5 minutes with hourly checks adds 11 jobs and about 264 async Apex executions a day.

## Quiet hours and daily check

| Setting | What it does |
| --- | --- |
| **Quiet hours start** and **Quiet hours end** | Hold reminders until quiet hours end. New alerts and moves to critical are still sent |
| **Daily check at** | At this hour, Notifier checks that monitoring is running and tells Notifier admins if it isn't. Starts as 8:00 |

These times use the time zone of the person who runs monitoring.

## Emails

"Notifier admins" means active users with the **Notifier Admin** permission set.

| Setting | What it does |
| --- | --- |
| **Send emails from** | Uses one of your verified organization-wide addresses. The address must be allowed for the profile of the person who runs monitoring |
| **Alert email template** | Uses your own email template. The rule must have **Keep alert history** on. If the template fails, the built-in email is sent |
| **Combine alerts from the same check into one email** | Sends each person one email that lists every alert from a check. Off for new installs |
| **Email a daily summary to Notifier admins** | Sends one status email a day, at the daily check time |
| **Email a weekly report to Notifier admins** | Compares this week with the last one. Choose the day under **Send on**, and add other addresses under **Also send to** |

## History

Notifier deletes older records each day.

| Setting | Starts as |
| --- | --- |
| **Keep snapshots (days)** | 30 |
| **Keep alerts (days)** | 90 |
| **Keep analyses (days)** | 30 |

Keep snapshots and alerts for at least 14 days if you use the weekly report.

To hide the Lohix help note that appears when a limit keeps running high, untick **Show the Lohix help offer when limits keep breaching**.
