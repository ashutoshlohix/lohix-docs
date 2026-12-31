---
title: "Notifier FAQ"
description: "Short answers to common questions about Notifier."
appliesTo: "Notifier 1.3"
---

Something not working? Go to [Notifier troubleshooting](/notifier/troubleshooting/).

## What does Notifier do?

Notifier warns the right people before your Salesforce org runs out of a limit, such as API requests, storage or emails. It also watches package expiry, package seats, user licenses and failed Apex jobs. [See what it watches](/notifier/overview/#what-it-watches).

## Do I need Lohix Core to use Notifier?

Yes. Install Lohix Core first and wait until it finishes, then [install Notifier](/notifier/install/#install-the-packages).

## Who can install Notifier?

You need a System Administrator login to install it. Try it in a sandbox first. [See what to check before you install](/notifier/install/#before-you-install).

## Does everyone who gets alerts need a permission set?

No, people who only receive alerts don't need one. Anyone who opens Notifier does, including System Administrators: **Notifier Admin** to run it, or **Notifier Viewer** to look. [Give people access](/notifier/permissions/).

## How do alerts reach people?

By email, as a notification under the bell icon in Salesforce, or both. You can send them to users, public groups, roles and email addresses. [Choose who gets alerts](/notifier/manage-rules/#recipients).

## Does Notifier send my data outside Salesforce?

Notifier doesn't connect to any outside service, and it doesn't send anything to Lohix. Alert emails go to the recipients you choose, including any outside addresses you type in. [See what the emails contain](/notifier/data-privacy/#what-emails-contain).

## What does Notifier store, and for how long?

It keeps limit readings and usage analyses for 30 days, and alerts for 90 days. Usage analyses include the names of the top users, apps or classes. You can [change how long each one is kept](/notifier/settings/#history).

## Can Notifier show who or what used up a limit?

Yes, for two limits: **Daily API Requests** and **Daily Async Apex Executions**. [Find out what used a limit](/notifier/usage-analysis/).

## Does Notifier use any of my org's own limits?

Yes. With 15-minute checks, it uses 6 of the 100 scheduled Apex jobs your org allows, plus 1 for Lohix Core, and about 96 async Apex executions a day, plus a few for the daily clean-up. [See what Notifier uses](/notifier/start-monitoring/#what-notifier-uses-in-your-org).

## Will I lose my rules if I upgrade or uninstall Notifier?

Not when you upgrade: your rules, recipients, settings and scheduled jobs are kept. Uninstalling deletes Notifier's rules, alerts and history, so [export your rules](/notifier/manage-rules/#copy-rules-to-another-org) first if you may want them again. [Upgrade or uninstall Notifier](/notifier/upgrade-uninstall/).
