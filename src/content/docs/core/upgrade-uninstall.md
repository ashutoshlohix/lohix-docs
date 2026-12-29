---
title: "Upgrade or uninstall Lohix Core"
description: "Move to a newer version, or remove Lohix Core from your org."
appliesTo: "Lohix Core 1.4"
---

## Upgrade

Always upgrade Lohix Core before the apps that use it.

1. Open the install link for the new version: [ask Lohix for the link](https://www.lohixsolutions.com/contact-lohixsolutions-salesforcepartner).
2. Log in as a System Administrator, choose **Install for Admins Only** and start the upgrade.
3. When it finishes, upgrade [Notifier](/notifier/upgrade-uninstall/) or your other Lohix apps.

**Check that it worked:** **Setup > Installed Packages** shows the new version number.

## Uninstall

Uninstalling deletes the logs. You can't uninstall Lohix Core while another Lohix app uses it.

1. Uninstall [Notifier](/notifier/upgrade-uninstall/#uninstall) and [Lohix Alerts](/alerts/uninstall/) first, if you have them.
2. Remove the **Lohix Core Admin** and **Lohix Core User** permission sets from everyone.
3. Remove **Lohix Banner** from any Lightning page, Flow or site page that uses it.
4. In **Setup > Installed Packages**, uninstall **Lohix Core**.
