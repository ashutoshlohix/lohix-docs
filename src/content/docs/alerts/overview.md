---
title: "Lohix Alerts overview"
description: "Send messages from Salesforce to Microsoft Teams."
appliesTo: "Lohix Alerts 1.0 beta"
---

Lohix Alerts sends messages from Salesforce to Microsoft Teams. For example, it can post to your support channel when a case becomes high priority.

> **This is a beta.** Install it in a sandbox, not in production. A beta can't be upgraded: to move to a newer version you uninstall this one, which deletes its rules, destinations and settings.

## Three ways to send a message

| Way | Example |
| --- | --- |
| **Rules** | Post to a channel when an opportunity is won. See [Create rules](/alerts/create-rules/) |
| **Flows** | Send a message as one step of a Flow. See [Use Lohix Alerts in Flows](/alerts/flows/) |
| **Send to Teams button** | Share a case with a channel from its page. See [Turn on the button](/alerts/send-to-teams-button/) |

## Where messages can go

- Teams channels
- Teams group chats, with the Teams bot
- People, as private messages, with the Teams bot

Lohix Alerts only sends. It never reads Teams messages.

## Before you start

**Check who will see the messages.** Everyone in a channel or chat can read the record details in an alert, even people who can't open the record in Salesforce. You can [block fields](/alerts/settings/#blocked-fields) that must never appear.

## Set it up

1. [Choose how to connect Teams](/alerts/choose-connection/)
2. [Install Lohix Core and Lohix Alerts](/alerts/install/)
3. [Give people access](/alerts/permissions/)
4. [Connect a Teams channel](/alerts/connect-a-channel/)
5. [Create a rule and turn on sending](/alerts/create-rules/)
6. Optional: [Set up the Teams bot](/alerts/teams-bot/)

## More about Lohix Alerts

- [Design your messages](/alerts/templates/)
- [Change settings](/alerts/settings/)
- [Data and privacy](/alerts/data-privacy/)
- [Uninstall](/alerts/uninstall/)
