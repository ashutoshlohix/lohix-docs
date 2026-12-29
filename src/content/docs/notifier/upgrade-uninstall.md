---
title: "Upgrade or uninstall Notifier"
description: "Move to a newer version, or remove Notifier from your org."
appliesTo: "Notifier 1.3"
---

## Upgrade

Your rules, recipients, settings and scheduled jobs are kept.

1. Upgrade **Lohix Core** first: [ask Lohix for the link](https://www.lohixsolutions.com/contact-lohixsolutions-salesforcepartner).
2. Upgrade **Notifier**: [ask Lohix for the link](https://www.lohixsolutions.com/contact-lohixsolutions-salesforcepartner).
3. Open Notifier in a new browser session. Pages that were already open can show the old screens for a while.

**Check that it worked:** **Home** shows a recent last check.

If you see **No Apex action available** just after an upgrade, wait a few minutes and refresh the page.

### Coming from version 1.2

- Existing rules keep their reminder times.
- The new spike check is off until you choose it in [Settings](/notifier/settings/).
- Upgrade both packages. The change that gives each typed-in address its own email came with Lohix Core 1.3.

## Uninstall

Uninstalling deletes Notifier's rules, alerts and history. [Export your rules](/notifier/manage-rules/#copy-rules-to-another-org) first if you may want them again.

1. In Notifier, go to **Settings** and select **Stop monitoring**.
2. Remove the **Notifier Admin** and **Notifier Viewer** permission sets from everyone. Salesforce refuses to uninstall while they're assigned.
3. Remove Notifier from anything you built with it, such as Flows and reports.
4. In **Setup > Installed Packages**, uninstall **Notifier**.
5. If no other Lohix app uses Lohix Core, [uninstall it too](/core/upgrade-uninstall/#uninstall).
