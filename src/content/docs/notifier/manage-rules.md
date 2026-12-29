---
title: "Create and manage rules"
description: "Choose what Notifier watches, when it alerts and who it tells."
appliesTo: "Notifier 1.3"
---

A rule says what to watch, when to alert and who to tell. The **Rules** tab lists them all.

**You need:** the **Notifier Admin** permission set.

A rule whose name starts with "All" covers every item of that type that has no rule of its own. To treat one item differently, give it its own rule.

## Create a rule

1. On the **Rules** tab, select **New rule**.
2. Under **What to watch**, choose a type, then choose the items.
3. Set the warning and critical levels.
4. Under **Remind every**, choose how often to repeat the alert while nothing changes. New org limit rules repeat at every check, and storage rules repeat daily.
5. Under **How to notify**, choose email, in-app or both.
6. Under **Who gets alerts**, add recipients, then save.

**Check that it worked:** open the menu on the rule's row and select **Send test to me only**.

You can also select limits on the **Limits** tab and choose **Monitor selected**.

## Recipients

A recipient can be a user, a public group, a role or an email address.

- **Add the user, not their email address.** Each typed-in address uses one of your org's daily single emails for every alert. Emails to users don't count. If a typed-in address belongs to exactly one active internal user, Notifier sends to that user instead.
- **Public groups:** only users who are direct members get alerts. Roles and groups inside the group are ignored.
- **Roles:** only users in that exact role get alerts, not the roles below it.
- **Critical only:** tick this for people who should hear only about critical alerts and the recovery that follows.

## When alerts are sent

| Alert | Sent when |
| --- | --- |
| **New alert** | The warning or critical level is reached |
| **Now critical** | A warning becomes critical, even if the rule is snoozed or acknowledged |
| **Reminder** | The level hasn't changed and the reminder time has passed |
| **Back to normal** | Usage has dropped clearly below the warning level, usually by 5 points |

For example, a rule with a warning at 80% goes back to normal when usage falls below 75%. This stops repeated alerts when usage hovers around the level.

## Early warnings

Org limit rules can alert you before the warning level is reached:

- **Alert on a sudden rise:** for example, usage goes up by 20 points within 1 hour.
- **Alert when on track to run out:** the forecast says the limit will reach 100% within the time you choose. This works for daily, hourly and storage limits, after a few checks.

## Pause or test a rule

Use the menu on the rule's row:

| Action | What it does |
| --- | --- |
| **Send test alert** | Sends a test to every recipient |
| **Send test to me only** | Sends the test to you alone |
| **Snooze** | Pauses reminders for 1 to 168 hours. Enter 0 to end the snooze |
| **Acknowledge** | Stops reminders until the status changes. Available while the rule is in warning or critical |
| **Turn off** | Stops checking the rule |
| **Delete** | Removes the rule and its recipients |

## Copy rules to another org

1. In the first org, select **Export** on the **Rules** tab.
2. In the other org, select **Import** and choose the file.

If a rule for the same item already exists, it's updated and **its recipients are replaced**. Notifier lists any users, groups or roles it couldn't find.
