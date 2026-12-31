---
title: "Lohix Alerts FAQ"
description: "Short answers to common questions about Lohix Alerts."
appliesTo: "Lohix Alerts 1.0 beta"
---

> **This is a beta.** Install it in a sandbox, not in production.

Something not working? Go to [Lohix Alerts troubleshooting](/alerts/troubleshooting/).

## What does Lohix Alerts do?

It sends messages from Salesforce to Microsoft Teams, for example when a case becomes high priority. You can send them with rules, Flows or a **Send to Teams** button. It only sends, and [never reads Teams messages](/alerts/overview/#where-messages-can-go).

## Can I install Lohix Alerts in production?

No. Lohix Alerts is in beta, so install it in a sandbox. You need a System Administrator login for that sandbox to [install it](/alerts/install/).

## Do I need Lohix Core to use Lohix Alerts?

Yes. This beta comes with its own beta of Lohix Core, which you install first. Use a sandbox that [doesn't have Lohix Core or Notifier](/alerts/install/).

## Do I need a Microsoft 365 admin to connect Teams?

Not for channel alerts: anyone who can add a workflow in Teams can set those up. You need a Microsoft 365 admin to set up the Teams bot, which sends private messages, group chat messages and mentions. [Compare the two ways to connect](/alerts/choose-connection/).

## Does everyone who gets messages need a permission set?

No, people who only receive messages don't need one. People who set up Lohix Alerts, use the **Send to Teams** button or run Flows that contain a Lohix Alerts action do, including System Administrators. [Give people access](/alerts/permissions/).

## What data leaves Salesforce?

Messages go straight to Microsoft Teams, not through a Lohix server, and can contain record values, the names of people mentioned and a link to the record. If you use the bot, Salesforce also sends people's email addresses to Microsoft to find their Teams accounts. [See what leaves Salesforce](/alerts/data-privacy/#what-leaves-salesforce).

## Who can read the messages?

Everyone in the channel or chat, even people who can't open the record in Salesforce. You can [block fields](/alerts/settings/#blocked-fields) that must never appear.

## How does Lohix Alerts avoid sending too many messages?

It limits repeated messages. At first, the same alert for the same record isn't repeated within 10 minutes, one rule sends at most 200 messages an hour, and a save that matches more than 20 records sends one summary instead. You can [change these limits](/alerts/settings/#noise-control).

## What does Lohix Alerts store, and for how long?

It keeps messages in **Delivery Logs** for 30 days, unless you [change it](/alerts/settings/#delivery-log). It also stores webhook addresses, the bot's client secret, and matches between Salesforce users and Teams accounts. [See how long each one is kept](/alerts/data-privacy/#what-is-stored-in-salesforce).

## Can I upgrade to a newer version later?

No, a beta can't be upgraded. To move to a newer version, you [uninstall this one](/alerts/uninstall/), which deletes your rules, templates, destinations, settings and delivery logs.
