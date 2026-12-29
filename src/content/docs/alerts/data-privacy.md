---
title: "Lohix Alerts data and privacy"
description: "What leaves Salesforce, who can read it and what is stored."
appliesTo: "Lohix Alerts 1.0 beta"
---

## What leaves Salesforce

Messages go from your Salesforce org straight to Microsoft Teams. They don't pass through a Lohix server.

A message can contain record values, the names of people it mentions and a link to the record. If you use the bot, Salesforce also sends people's email addresses to Microsoft to find their Teams accounts.

## Who can read a message

Everyone in the channel or chat can read it, even people who can't open the record in Salesforce.

| Message sent by | Fields it can show |
| --- | --- |
| A rule | Any field you put on the card, whoever saved the record |
| A Flow | Only fields the person running the Flow can see |
| The **Send to Teams** button | Only fields the person sharing can see |

[Blocked fields](/alerts/settings/#blocked-fields) never appear in any message.

## What the bot can do

The bot only sends. It can't read messages in Teams. See [the full list of permissions](/alerts/teams-bot/#step-1-create-the-bot-in-microsoft).

## What is stored in Salesforce

| Data | How long |
| --- | --- |
| Messages in **Delivery Logs** | 30 days, unless you change it |
| Webhook addresses and the bot's client secret | Until you delete the destination or disconnect the bot. They're never shown again after you save them |
| Matches between Salesforce users and Teams accounts | Until you uninstall |
