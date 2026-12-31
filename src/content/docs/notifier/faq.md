---
title: "Notifier FAQ"
description: "Common questions about checks, spikes, alerts and limits in Notifier."
appliesTo: "Notifier 1.3"
---

Something not working? Go to [Notifier troubleshooting](/notifier/troubleshooting/).

## Checks and limits

### Can Notifier check my org every 5 or 15 minutes?

Yes. You can choose from every 5 minutes to every 24 hours, and every 15 minutes suits most orgs. You need the **Notifier Admin** permission set.

1. Open **Notifier** and go to the **Settings** tab.
2. Under **Check interval**, choose how often to check.
3. Select **Apply interval**. Monitoring then runs as you, so do this as an active System Administrator.

To check that it worked, open **Home** and look at when limits were last checked. If you haven't started monitoring yet, [set it up first](/notifier/start-monitoring/).

### Which Salesforce limits does Notifier itself use?

Mainly two: scheduled Apex jobs, where your org allows 100, and daily async Apex executions. Each check uses one async Apex execution.

| Check interval | Scheduled Apex jobs | Async Apex executions a day |
| --- | --- | --- |
| Every 5 minutes | 14 | About 288 |
| Every 15 minutes | 6 | About 96 |
| Every hour | 3 | About 24 |

Add 1 scheduled job for Lohix Core, and a few executions a day for the daily clean-up. Alerts sent to typed-in email addresses also use your org's daily single emails, but emails to users don't.

### Does checking more often use up my API requests?

No. Notifier reads your limits inside Salesforce, so its checks don't use API requests. They use async Apex executions, as shown above.

### What happens if my org runs out of async Apex executions?

Scheduled checks pause until usage falls. Select **Check now** on **Home** to check in the meantime.

### Which limits should I watch first?

Start with the five recommended ones: Daily API Requests, Data Storage, File Storage, Daily Async Apex Executions and Daily Single Emails. Leave **Add the recommended limits** ticked during [setup](/notifier/start-monitoring/), and Notifier warns you at 80% and again at 95%.

## Sudden rises and forecasts

### What does the spike check do?

It's a quick extra check of your org limits that runs every 5, 10 or 15 minutes between the main checks. If usage jumps, or a limit reaches its warning or critical level, you hear about it without waiting for the next main check.

For example, your main check runs every hour. At 10:05 a faulty integration starts using up API requests. With a 5-minute spike check, Notifier can warn you within minutes instead of at 11:00.

It works only for rules on a single org limit, not for the **All other org limits** rule.

### How do I turn on the spike check?

1. In **Settings**, set **Spike check** to every 5, 10 or 15 minutes, then select **Save**. Choose a shorter time than your **Check interval**, or it won't run.
2. On the **Rules** tab, edit the rule for the limit you want to watch.
3. Turn on **Alert on a sudden rise** and enter the rise and the time, such as 20 points within 1 hour. Then save the rule.

Without step 3, the spike check still tells you when a limit reaches its warning or critical level, but not about sudden rises below that level.

### What counts as a sudden rise?

A jump in percentage points within the time you choose. With 20 points within 1 hour, going from 30% to 50% in that hour sends an alert, but going from 1% to 2% doesn't. [Read about early warnings](/notifier/manage-rules/#early-warnings).

### Should I use the spike check or just check every 5 minutes?

Use the spike check if hourly checks are enough for most things, but you want to catch jumps in a few important limits. If you already check every 5 minutes, you don't need it.

| Setup | Scheduled Apex jobs | Async Apex executions a day |
| --- | --- | --- |
| Check every hour, with a 5-minute spike check | 14 | About 288 |
| Check every 15 minutes, with a 5-minute spike check | 14 | About 288 |
| Check every 5 minutes, no spike check | 14 | About 288 |

All three use about the same, so choose by what you want checked. The main check covers all your rules and sends reminders. The spike check covers single org limits only and doesn't send reminders.

### Can Notifier tell me before a limit runs out?

Yes. Edit an org limit rule and turn on **Alert when on track to run out**, then choose how far ahead to warn you. It works for daily, hourly and storage limits, after a few checks.

## Alerts

### How do I stop getting the same alert at every check?

New org limit rules repeat the alert at every check while the limit stays high. To change that, edit the rule and choose a longer time under **Remind every**.

To quiet one alert, open the menu on the rule's row and select **Acknowledge** or **Snooze**. You still get an alert if a warning becomes critical.

### Can I send alerts to a team, or to someone without a Salesforce login?

Yes. Under **Who gets alerts** on the rule, add a user, a public group, a role or an email address. In a public group, only users who are direct members get alerts. [See how recipients work](/notifier/manage-rules/#recipients).

### Can I stop alerts at night?

You can hold reminders, but not new alerts. In **Settings**, set **Quiet hours start** and **Quiet hours end**, then select **Save**. New alerts and moves to critical are still sent.

### How do I test that alerts arrive?

On the **Rules** tab, open the menu on the rule's row. Select **Send test to me only**, or **Send test alert** to send it to every recipient.

### Can I start a Flow when an alert is raised?

Yes. Create a **Platform Event-Triggered Flow** on the **Notifier Limit Alert** event, for example to create a case. [See all the Flow options](/notifier/flows/).

## Finding the cause

### How do I find out what is using up my API requests?

On **Home**, select **Analyze usage** next to **Daily API Requests**. You see the top users, apps and API types. You need the **View Event Log Files** permission, and Salesforce writes the log a day later.

You can do the same for **Daily Async Apex Executions**, which needs no extra permission. [Find out what used a limit](/notifier/usage-analysis/).

## Setup and data

### Do I need Lohix Core to use Notifier?

Yes. [Install Lohix Core first](/notifier/install/), then Notifier. You need a System Administrator login.

### Who needs a permission set?

Everyone who opens Notifier, including System Administrators. People who only receive alerts don't need one. [Give people access](/notifier/permissions/).

### Does Notifier send my data outside Salesforce?

Notifier doesn't connect to any outside service, and it doesn't send anything to Lohix. Alert emails go to the recipients you choose, including any outside addresses you type in. [See what is stored and for how long](/notifier/data-privacy/).

### Will I lose my rules if I upgrade or uninstall?

Not when you upgrade: your rules, recipients, settings and scheduled jobs are kept. Uninstalling deletes rules, alerts and history, so [export your rules](/notifier/manage-rules/#copy-rules-to-another-org) first if you may want them again.
