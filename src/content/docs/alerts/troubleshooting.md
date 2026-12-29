---
title: "Lohix Alerts troubleshooting"
description: "Find out why a message didn't arrive."
appliesTo: "Lohix Alerts 1.0 beta"
---

Start with **Delivery Logs**. It lists every message Lohix Alerts sent or tried to send. Open a message to see the reason it wasn't delivered.

## Message statuses

| Status | What it means |
| --- | --- |
| **Queued** or **Waiting** | It will be sent soon |
| **Sent** | Teams accepted it |
| **Failed, will retry** | Lohix Alerts will try again. It tries up to 6 times |
| **Failed** or **Not sent** | It wasn't delivered. Fix the reason, then select **Resend** |

Messages that wait more than 24 hours are dropped, so old alerts don't arrive late.

## Nothing is sent, and Delivery Logs is empty

Check that:

- Lohix Alerts is on, in **Alerts Home**
- The rule is active
- The record meets the rule's conditions. Use **Test** on the rule to check
- Alerts are on for the object, in **Alerts Settings**
- Other objects have their [one-time Flow](/alerts/create-rules/#rules-on-other-objects)

## Channel problems

| What you see | What to do |
| --- | --- |
| The Teams workflow was deleted, turned off or its address changed | Create a new workflow, then choose **Replace address** in the destination's menu |
| Salesforce blocks calls to this Teams address | [Allow the address](/alerts/connect-a-channel/#3-allow-the-address-if-salesforce-asks) |
| Teams shows a **Get template** link under the message | Microsoft adds this to messages sent through a Workflows address. You can ignore it |
| A channel is missing from the bot's list | The bot lists standard channels only. Use a Workflows address for private and shared channels |

## Bot problems

| What you see | What to do |
| --- | --- |
| Microsoft doesn't recognize the client secret | Copy the secret's **value**, not its ID, and enter it again |
| The bot's client secret has expired | Create a new secret in Microsoft, then enter it in **Alerts Settings > Teams bot** |
| Permissions missing | Add the listed permissions in Microsoft Entra, select **Grant admin consent**, then **Check again** |
| The Lohix Alerts app isn't in Teams yet | Check that it was uploaded and is allowed. Wait a few hours, then **Check again** |
| No Teams account was found for this person | [Match them by hand](/alerts/teams-bot/#step-4-match-people) with the email they use in Teams |
| This person blocked or removed the Lohix Alerts app in Teams | Ask them to unblock it in Teams |
| A mention shows as plain text | That person has no matched Teams account |

## This org is a copy of another org

The sandbox was refreshed or cloned, so sending is held. See [Protection for sandboxes](/alerts/settings/#protection-for-sandboxes).

## Sending is paused after repeated failures

After 10 failures in a row, Lohix Alerts pauses for 15 minutes. Messages are kept and sent after the pause. Check **Delivery Logs** for the reason.

## Report a problem

[Contact Lohix Solutions](https://www.lohixsolutions.com/contact-lohixsolutions-salesforcepartner) with the message number and the reason shown in **Delivery Logs**. Leave out webhook addresses and client secrets.
