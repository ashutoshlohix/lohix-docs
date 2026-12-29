---
title: "Connect a Teams channel"
description: "Send alerts to a channel with a Workflows address, without a bot."
appliesTo: "Lohix Alerts 1.0 beta"
---

This connects one Teams channel with a Workflows address. You don't need a bot. Repeat it for each channel.

**You need:**

- The **Lohix Alerts Admin** permission set
- Permission to add a workflow in the Teams channel

## 1. Get the address from Teams

1. In Teams, open the channel, choose **More options**, then **Workflows**.
2. Choose **Send webhook alerts to a channel**.
3. Name the workflow, then select **Next**.
4. Check the team and channel, then select **Add workflow**.
5. Copy the address Teams shows.

> **Treat the address like a password.** Anyone who has it can post to the channel. Don't share it by email or chat.

## 2. Add the channel in Salesforce

1. Open the **Lohix Alerts** app and go to **Destinations**.
2. Select **Add destination**.
3. If you see **How to post**, choose **Channel, by Workflows address**. You see this only when the Teams bot is set up.
4. Enter a **Name** that people will recognize, such as the channel's name.
5. Paste the address into **Webhook address**.
6. Select **Save and send test**. Lohix Alerts posts a test message to the channel.

The address is stored securely and never shown again.

## 3. Allow the address, if Salesforce asks

If you see **Allow this Teams address**, Salesforce doesn't trust that address yet.

1. Select **Open Remote Site Settings**.
2. Choose **New Remote Site**.
3. Copy the name and URL from the Lohix Alerts window into the new remote site.
4. Keep **Active** selected and save.
5. Go back to Lohix Alerts and select **Try again**.

## Check that it worked

The test message appears in the Teams channel. You can send another one at any time with **Send test** on the destination.

## Other choices for a destination

| Choice | What it does |
| --- | --- |
| **Use as the sandbox test destination** | In a copy of this org, every message goes only here. See [Protection for sandboxes](/alerts/settings/#protection-for-sandboxes) |
| **Use for notifications from other Lohix apps, such as Notifier** | Other Lohix apps post to this channel when they send to Microsoft Teams |
| **People can share records here** | Shows this destination in the [Send to Teams button](/alerts/send-to-teams-button/) |

## Change the address later

If the Teams workflow is deleted or replaced, create a new one. Then open the destination's menu, choose **Replace address** and paste the new address.

## Next step

[Create a rule and turn on sending](/alerts/create-rules/)
