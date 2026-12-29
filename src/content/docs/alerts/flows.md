---
title: "Use Lohix Alerts in Flows"
description: "Send a Teams message as one step of a Flow."
appliesTo: "Lohix Alerts 1.0 beta"
---

**You need:**

- Lohix Alerts turned on
- The **Lohix Alerts User** or **Lohix Alerts Admin** permission set for the person who runs the Flow
- The [Teams bot](/alerts/teams-bot/), for private messages, group chats and mentions

## Actions

Find these in Flow Builder under the **Lohix Alerts** category.

| Action | What it does | Needs the bot |
| --- | --- | --- |
| **Send Teams Channel Message** | Posts to a channel from **Destinations** | Only for bot channels |
| **Send Teams Direct Message** | Sends each person a private message, up to 50 people | Yes |
| **Send Teams Group Chat Message** | Posts to a group chat from **Destinations** | Yes |
| **Evaluate Lohix Alert Rules** | Checks your rules for a saved record. Use it for [rules on other objects](/alerts/create-rules/#rules-on-other-objects) | No |

## Add a message to a Flow

1. In Flow Builder, add an **Action** element and choose one of the send actions.
2. Under **Who gets it**, choose the channel, group chat or people.
3. Under **What it says**, choose a **Message type**:
   - **Quick message:** write the title and message here.
   - **Record card:** shows the record's name and owner, with a button to open it.
   - **My template:** uses a [template](/alerts/templates/) you designed.
4. Set any **Options**, such as **Severity** or **Log to Activity History**.
5. Check the **Preview**, then save the Flow.

**Check that it worked:** run the Flow, then look for the message in **Delivery Logs**.

## Limits

| Part of the message | Limit |
| --- | --- |
| Title | 255 characters |
| Message | 3,000 characters |
| **Details** | 10 lines, each written as `Label: value` |
| Extra buttons | 2, with addresses that start with `https://` |
| People mentioned | 10 |

## Check the result in the Flow

Each send action returns:

- **Queued:** true when the message is on its way. This doesn't mean it has been delivered.
- **Reason:** why it wasn't sent
- **People Skipped:** people who weren't messaged, for example because they're inactive
- **Fields Left Off:** fields the person running the Flow can't see

## If you rename a key

Flows find destinations and templates by their **Flow and Apex key**. If you change a key, update every Flow that uses the old one, or it stops sending.
