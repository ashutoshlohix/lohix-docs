---
title: "Lohix Alerts FAQ"
description: "Common questions about sending messages from Salesforce to Teams."
appliesTo: "Lohix Alerts 1.0 beta"
---

> **This is a beta.** Install it in a sandbox, not in production.

Something not working? Go to [Lohix Alerts troubleshooting](/alerts/troubleshooting/).

## Sending alerts

### How do I post to Teams when a case becomes high priority?

Use a ready-made recipe. [Connect a Teams channel](/alerts/connect-a-channel/) first.

1. Open **Alerts Home** and select **Recipes**.
2. Choose **High Priority Case** and select where to send it.
3. Select **Add and turn on**.
4. If Lohix Alerts isn't on yet, select **Turn on** on **Alerts Home**.

There are also recipes for won deals, big deals, escalated cases, and newly assigned leads and cases.

### Can I set my own conditions?

Yes. Open **Rules**, select **New rule** and add conditions. You can check a value, or check that a field **changed**, **changed to** or **changed from** a value. You can also combine them, such as `1 AND (2 OR 3)`. [Build your own rule](/alerts/create-rules/#build-your-own-rule).

### Does it work with custom objects?

Yes, but each one needs a Flow that you create once. Rules on leads, contacts, accounts, opportunities and cases work straight away. [Set up rules on other objects](/alerts/create-rules/#rules-on-other-objects).

### Can I message the record owner privately?

Yes, with the [Teams bot](/alerts/teams-bot/). In the rule's recipients, choose **Record owner**. You can also message a specific user, a user in a field, or a queue or public group of up to 50 people.

### Can I mention someone in a channel?

Yes, if the rule posts to a bot channel or group chat. Choose the person as a recipient, then turn on **Mention instead of a private message**.

### Can people share a record with Teams themselves?

Yes, with the **Send to Teams** button on leads, contacts, accounts, opportunities and cases. [Turn on the button](/alerts/send-to-teams-button/).

### Can I send a message from a Flow?

Yes. In Flow Builder, add an action from the **Lohix Alerts** category, such as **Send Teams Channel Message**. [Use Lohix Alerts in Flows](/alerts/flows/).

## Connecting Teams

### Do I need the Teams bot?

Not for channel alerts. A Workflows address is quicker and needs no Microsoft 365 admin. You need the bot for private messages, group chats and mentions. [Compare the two](/alerts/choose-connection/).

### Can I post to a private or shared channel?

Yes, with a Workflows address, if Teams lets you add a workflow to that channel. The bot can post to standard channels only.

### Can people reply to Salesforce from Teams?

No. Lohix Alerts only sends, and it never reads Teams messages. People can open the record from the button in the message.

## Controlling what is sent

### What stops a data import from flooding our channel?

Built-in limits. If one save matches more than 20 records, one summary is sent instead. Lohix Alerts also doesn't repeat the same alert for the same record within 10 minutes, and one rule sends at most 200 messages an hour. You can [change these limits](/alerts/settings/#noise-control).

### Can I test a rule without posting to Teams?

Yes. In the last step of the rule, choose a record and select **Check**. You see whether it matches and who would get the message, but nothing is sent. To post a real test, select **Send test**.

### Can I choose what the message says and which fields it shows?

Yes. Create a template, write the title and text, and add the fields you want. Then choose it in the rule. [Design your messages](/alerts/templates/).

### How do I keep private fields, such as salaries, out of Teams?

Block them, because everyone in a channel can read the message, even people who can't open the record in Salesforce.

1. In **Alerts Settings**, open **Blocked fields**.
2. Choose the **Object** and **Field**.
3. Select **Block field**. It then never appears in any message.

### What happens if a message can't be delivered?

Lohix Alerts tries up to 6 times. Messages that wait more than 24 hours are dropped, so old alerts don't arrive late. **Delivery Logs** shows the reason, and you can select **Resend** once it's fixed.

### If I copy this org to a sandbox, will the copy post to our real channels?

No. **Sandbox Guard** is on by default and holds messages in the copy. You can send them all to a test channel instead. [Protect sandboxes](/alerts/settings/#protection-for-sandboxes).

## Setup and data

### What do I need to install?

Lohix Core 1.5 beta first, then Lohix Alerts. Use a sandbox that doesn't have Lohix Core or Notifier, with a System Administrator login. [Install Lohix Alerts](/alerts/install/).

### Who needs a permission set?

People who set up Lohix Alerts, use the **Send to Teams** button or run Flows that contain a Lohix Alerts action, including System Administrators. People who only receive messages don't. [Give people access](/alerts/permissions/).

### Do messages pass through Lohix?

No. They go straight from Salesforce to Microsoft Teams. [See what leaves Salesforce and what is stored](/alerts/data-privacy/).

### Can I upgrade the beta later?

No. To move to a newer version, you [uninstall this one](/alerts/uninstall/), which deletes your rules, templates, destinations, settings and delivery logs.
