---
title: "Uninstall Lohix Alerts"
description: "Remove Lohix Alerts and the Teams bot."
appliesTo: "Lohix Alerts 1.0 beta"
---

Uninstalling deletes your rules, templates, destinations, settings and delivery logs.

1. On **Alerts Home**, select **Turn off**.
2. If you set up the bot, open **Alerts Settings > Teams bot** and select **Disconnect**.
3. Remove the **Send to Teams** action from your page layouts.
4. Delete, or change, any Flow that uses a Lohix Alerts action.
5. Remove the **Lohix Alerts Admin** and **Lohix Alerts User** permission sets from everyone.
6. In **Setup > Installed Packages**, uninstall **Lohix Alerts**.
7. If no other Lohix app uses Lohix Core, [uninstall it too](/core/upgrade-uninstall/#uninstall).

**Check that it worked:** **Lohix Alerts** is no longer in **Setup > Installed Packages**.

## Clean up in Microsoft

- Delete the workflows you created in your Teams channels.
- If nobody else uses the bot, ask your Microsoft 365 admin to delete it, or to delete its client secret.
