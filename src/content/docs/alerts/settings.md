---
title: "Change Lohix Alerts settings"
description: "Noise control, blocked fields, sandboxes and the delivery log."
appliesTo: "Lohix Alerts 1.0 beta"
---

Open the **Lohix Alerts** app and go to **Alerts Settings**. Choose a section at the side, then save your changes.

**You need:** the **Lohix Alerts Admin** permission set.

## Noise control

These limits stop repeated messages. A rule can set its own duplicate window and hourly limit.

| Setting | Starts as | You can choose |
| --- | --- | --- |
| **Duplicate Window (Minutes)** | 10 | 0 to 1,440 |
| **Hourly Limit per Rule** | 200 | 1 to 10,000 |
| **Treat as a Bulk Update Above (Records)** | 20 | 1 to 200 |

When one save matches more records than the last setting, Lohix Alerts sends one summary instead of many messages.

## Cards

Turn the **Open Record Button** and the **Message Footer** on or off, and change their text.

## Blocked fields

Blocked fields never appear in any message, even if a template asks for them. Use this for private details such as salaries.

1. Open **Blocked fields**.
2. Choose the **Object** and **Field**. Add a **Reason** for other admins if you like.
3. Select **Block field**.

## Objects

Turn alerts off for leads, contacts, accounts, opportunities or cases. All five start on.

## Protection for sandboxes

**Sandbox Guard** is on by default. When this org is copied to a sandbox, the copy doesn't post to your real channels.

In the copy, do one of these:

- **Test safely:** mark a destination with **Use as the sandbox test destination**. Every message then goes only there.
- **Let the copy send normally:** select **This org may send**. First replace any webhook addresses that point to real channels, because they were copied from the original org.

## Daily health check

**Daily Health Check** is on by default. Lohix Alerts looks for problems once a day and tells admins about them. **Alerts Home** lists what needs fixing under **Things to fix**.

## Delivery log

Messages are kept for 30 days. Change **Log Retention (Days)** to keep them for 1 to 365 days.
