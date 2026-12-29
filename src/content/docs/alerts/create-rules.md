---
title: "Create rules"
description: "Send a message to Teams when a record changes."
appliesTo: "Lohix Alerts 1.0 beta"
---

A rule sends a message when a record is created or updated and meets your conditions.

**You need:** the **Lohix Alerts Admin** permission set and at least one [destination](/alerts/connect-a-channel/).

## Start with a recipe

A recipe is a ready-made rule. It's the quickest way to send your first alert.

1. Open **Alerts Home** and select **Recipes**.
2. Choose a recipe and select where to send it.
3. Select **Add and turn on**.

| Recipe | Sends when |
| --- | --- |
| **Closed Won** | An opportunity is won |
| **Big Deal** | An open opportunity reaches an amount you choose |
| **Lead Assigned** | A lead gets a new owner |
| **Case Assigned** | A case gets a new owner |
| **High Priority Case** | A case becomes high priority |
| **Case Escalated** | A case is escalated |

**Lohix App Notifications** is different: it chooses a channel for messages from other Lohix apps.

## Turn on sending

Nothing is sent until Lohix Alerts is on.

1. On **Alerts Home**, select **Turn on**.
2. Change a record so that it meets the rule. For **High Priority Case**, create a case with **High** priority.

**Check that it worked:** the message arrives in the Teams channel and appears in **Delivery Logs** with the status **Sent**.

You can **Pause** or **Turn off** sending on the same page.

## Build your own rule

Open **Rules** and select **New rule**. The form has five steps.

### 1. Record

Name the rule and choose the object. Then choose whether it runs when a record is **Created**, **Updated**, or **Created or updated**.

Rules on leads, contacts, accounts, opportunities and cases work straight away. Any other object needs a [one-time Flow](#rules-on-other-objects).

### 2. Conditions

Add conditions so the rule sends only for records that match. You can check a value, or check that a field **changed**, **changed to** or **changed from** a value.

Choose whether all conditions must be met, any of them, or your own logic, such as `1 AND (2 OR 3)`.

**Without conditions, the rule sends every time a record is saved.** Lohix Alerts asks you to confirm this.

### 3. Recipients

| Recipient | How it's sent | Needs the bot |
| --- | --- | --- |
| **Channel** | Posted to a channel or group chat from **Destinations** | Only for bot channels and group chats |
| **Record owner** | A private message | Yes |
| **Specific user** | A private message | Yes |
| **User in a field** | A private message to the person in a user field on the record | Yes |
| **Queue or public group** | A private message to each person, up to 50 people | Yes |

To name someone in the channel instead of messaging them privately, turn on **Mention instead of a private message**. This works only when the rule also posts to a bot channel or group chat.

### 4. Message

The **Default card** works without any setup. You can choose a [template](/alerts/templates/) instead.

You can also set:

- **Severity**, which changes the color of the message
- **Button text**, for the button that opens the record
- **Log to Activity History**, which adds a completed task to the record after the message is sent. Anyone who can see the record can read it
- **Limits and description**, to replace the org's duplicate window and hourly limit for this rule

### 5. Review and test

1. Choose a record and select **Check**. You see whether it matches and who would get the message. Nothing is sent.
2. Select **Send test** to post a test to the rule's channels.
3. Select **Save and turn on**, or **Save** to keep it off for now.

## Manage your rules

Use the menu on a rule's row to **Edit**, **Test**, **Turn on**, **Turn off**, **Clone** or **Delete** it.

## Limits that stop repeated messages

| Limit | Starts as |
| --- | --- |
| The same alert for the same record isn't repeated within | 10 minutes |
| Most messages one rule can send in an hour | 200 |
| If one save matches more records than this, one summary is sent instead | 20 |

Change these in [Alerts Settings](/alerts/settings/#noise-control).

## Rules on other objects

Any object other than leads, contacts, accounts, opportunities and cases needs one Flow. You create it once for each object.

1. In **Setup > Flows**, create a record-triggered Flow on the object. Set it to run **after** the record is saved.
2. Add an **Action** element and choose **Evaluate Lohix Alert Rules**.
3. Pass the record in **Record**, and its values before the save in **Prior Record**.
4. Save and activate the Flow.
