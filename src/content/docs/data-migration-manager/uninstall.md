---
title: "Upgrade or uninstall Data Migration Manager"
description: "Move to a newer version, or remove the app from your org."
appliesTo: "Data Migration Manager 1.0"
---

## Upgrade

1. Wait until no migration is running.
2. Open the install link for the new version: [ask Lohix for the link](https://www.lohixsolutions.com/contact-lohixsolutions-salesforcepartner).
3. Log in as a System Administrator, choose **Install for Admins Only** and start the upgrade.

**Check that it worked:** **Setup > Installed Packages** shows the new version number.

## Uninstall

Records already copied to a target org stay there.

> **Uninstalling deletes the app's sessions, logs, templates and record mappings.** If you install the app again and repeat a migration, it no longer knows what it copied and can create duplicates.

1. Make sure no migration is running.
2. In **Migration Admin**, open **Retention & Cleanup** and select **Turn off schedule**, if clean-up is scheduled.
3. Remove the app's permission sets from everyone.
4. In **Setup > Installed Packages**, uninstall **Data Migration Manager**.
5. Delete any Named Credentials you created only for this app.
