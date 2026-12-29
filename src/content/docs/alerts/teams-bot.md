---
title: "Set up the Teams bot"
description: "Send private messages, group chat messages and mentions."
appliesTo: "Lohix Alerts 1.0 beta"
---

The bot sends private messages, group chat messages and channel posts, and it can mention people. Skip this page if [channel alerts](/alerts/connect-a-channel/) are all you need.

You set it up once for the whole Salesforce org. The bot only sends. None of its permissions let it read Teams messages.

**You need:**

- The **Lohix Alerts Admin** permission set in Salesforce
- A Microsoft 365 admin who can manage Teams apps and grant admin consent in Microsoft Entra

> **Does someone else manage Microsoft 365?** In Salesforce, open **Alerts Settings > Teams bot**, select **Copy all instructions** and send them the text. They don't need a Salesforce login.

## Step 1: Create the bot in Microsoft

*For the Microsoft 365 admin*

1. Open the [Teams Developer Portal](https://dev.teams.microsoft.com/bots). Under **Tools > Bot management**, create a bot named **Lohix Alerts**.
2. Leave the **endpoint address** empty.
3. Copy the **bot ID**.
4. Open the bot's client secrets and add one. Copy its **value** straight away, because Microsoft shows it only once. Note the expiry date.
5. Open [Microsoft Entra](https://entra.microsoft.com). Under **App registrations > All applications**, open the app with the same ID as the bot.
6. Copy the **Directory (tenant) ID**.
7. Under **API permissions**, select **Add a permission > Microsoft Graph > Application permissions**. Add the permissions below.
8. Select **Grant admin consent**.

| Permission | What it's for |
| --- | --- |
| `User.Read.All` | Match Salesforce users to Teams accounts |
| `AppCatalog.Read.All` | Find the Lohix Alerts app in your organization |
| `Team.ReadBasic.All` | Show teams in the channel picker |
| `Channel.ReadBasic.All` | Show channels in the channel picker |
| `TeamsAppInstallation.ReadWriteSelfForUser.All` | Add this app, and only this app, for a person |
| `TeamsAppInstallation.ReadWriteSelfForTeam.All` | Add this app, and only this app, to a team |
| `TeamsAppInstallation.ReadWriteSelfForChat.All` | Group chats only: add this app, and only this app, to a group chat |
| `Chat.Create` | Group chats only: create a new group chat |

**Send these to the Salesforce admin:** the bot ID, the tenant ID, the client secret and its expiry date. Share the secret through a password manager or another secure tool, not by email or chat.

## Step 2: Connect it to Salesforce

*For the Salesforce admin*

1. In the **Lohix Alerts** app, open **Alerts Settings > Teams bot**, then open step 2.
2. Enter the **Bot ID**, **Directory (tenant) ID**, **Client secret** and **Secret expires on**.
3. Select **Save and check**.

**Check that it worked:** you see **Sign-in works** and **All permissions are granted**. The Lohix Alerts app isn't in Teams yet. You add it next.

## Step 3: Add the app to Teams

1. *Salesforce admin:* in step 3 on the same page, select **Download Teams app file**. Leave the file zipped and send it to the Microsoft 365 admin.
2. *Microsoft 365 admin:* open the [Teams admin center](https://admin.teams.microsoft.com/policies/manage-apps) and go to **Teams apps > Manage apps**.
3. Upload the file.
4. Open **Lohix Alerts** in the list. Make sure it's allowed and available to everyone who should get messages.
5. *Salesforce admin:* select **Check again**.

A new app can take a few hours to appear. When Salesforce finds it, the status changes to **Connected** and private messages are turned on.

If your organization is opening **Manage apps** for the first time, Microsoft may say it's setting up the page. Wait about 30 minutes and try again.

## Step 4: Match people

Lohix Alerts matches Salesforce users to Teams accounts by email. New people are matched when they first get a message, and everyone is checked again each night.

- To check everyone already listed now, select **Match now**.
- If someone's Salesforce email differs from their Teams email, select **Match by hand** and enter the email they use to sign in to Teams. This is common in sandboxes.

## Step 5: Send yourself a test

Select **Send me a test**.

**Check that it worked:** a private message from **Lohix Alerts** arrives in Teams. If your own Salesforce and Teams emails differ, match yourself by hand first.

## Add a channel or group chat for the bot

1. In **Destinations**, select **Add destination**.
2. Under **How to post**, choose one:

| Choice | What to do next |
| --- | --- |
| **Channel, by bot** | Enter the start of the team's name, select **Find teams**, then choose the **Team** and **Channel**. Only standard channels are listed |
| **Group chat, by bot** | Choose **Existing chat** and paste the chat's link, or choose **New chat** and add 2 to 20 people |

3. Enter a name and save.

When you use a group chat, the Lohix Alerts app is added to it. Everyone in the chat can read what the bot posts.

## Before the client secret expires

**Alerts Home** shows a warning 30 days ahead. Create a new secret in Microsoft, then enter it with its new expiry date in step 2.

## Disconnect the bot

In **Alerts Settings > Teams bot**, select **Disconnect**. The client secret is deleted from Salesforce, and rules that use the bot stop sending until you connect it again.
