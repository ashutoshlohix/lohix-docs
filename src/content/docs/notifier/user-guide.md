---
title: "What each alert means"
description: "For people who get Notifier alerts or check on limits."
appliesTo: "Notifier 1.3"
---

This page is for people who get Notifier alerts. If you set up Notifier, start with [Install Notifier](/notifier/install/).

Alerts come by email, as a notification under the bell icon in Salesforce, or both.

| Alert | What it means | What to do |
| --- | --- | --- |
| **New alert** | Something reached its warning or critical level | Find out what is using it |
| **Now critical** | A warning got worse | Act now |
| **Reminder** | It's still at a warning or critical level | Check whether someone is working on it |
| **Sudden rise** | Usage jumped quickly, but is still below the warning level | Look for something new, such as a data load |
| **Run-out forecast** | At the current rate, the limit will run out soon | Plan ahead or slow the usage down |
| **Back to normal** | Usage dropped again | Nothing |
| **Test alert** | An admin is checking that alerts arrive | Nothing |

Select **Open alert** in the email to see the details. You need a Notifier permission set to open it. If you can't, ask your Salesforce admin.

## Check on limits

Open **Notifier** from the App Launcher.

- **Home** shows what needs attention now. Each limit has a bar with how much is used and, when there's enough history, when it's likely to run out.
- **History** shows how usage changed over the last hour, 12 hours, 24 hours or 7 days, and the alerts that were sent.

The top of each page shows when limits were last checked. If it says monitoring needs attention, tell your admin, because new alerts may not arrive.

To see who or what used a limit, read [Find out what used a limit](/notifier/usage-analysis/).

## Stop reminders you don't need

You need the **Notifier Admin** permission set for this. If you don't have it, ask your admin.

- **Acknowledge** means "we're on it". Reminders stop until the status changes. You can add a note.
- **Snooze** pauses reminders for the hours you choose, up to 168 (7 days).

You'll still get an alert if a warning becomes critical.

## Common questions

**Why did I get this alert?**
Your admin added you to the rule, either directly or through a group or role. Ask them to change it.

**Can I get only critical alerts?**
Yes. Ask your admin to tick **Critical only** for you on the rule.

**Why did the alert arrive a few minutes late?**
Notifier checks on a schedule, often every 15 minutes. An alert follows the next check.

**Why did reminders stop overnight?**
Your admin may have set quiet hours. Reminders wait until they end, but new alerts are still sent.

**Usage dropped below the warning level. Why isn't it back to normal?**
Notifier waits until usage is clearly below the level, usually by 5 points, so you don't get repeated alerts.
