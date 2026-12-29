---
title: "Give people access to Data Migration Manager"
description: "Choose permission sets for admins, users and approvers."
appliesTo: "Data Migration Manager 1.0"
---

Assign a permission set to everyone who uses the app, including System Administrators.

| Permission set | For | What it allows |
| --- | --- | --- |
| **Data Migration - Admin** | People who run the app | Everything: target orgs, defaults, clean-up, all sessions, and starting and approving migrations. Assign it on its own |
| **Data Migration - User** | People who run migrations | The **Data Migration Manager** tab, their sessions and logs, and templates |
| **Data Migration - Executor (add-on)** | Users who may start migrations when starting is restricted | Assign it together with **Data Migration - User** |
| **Data Migration - Approver (add-on)** | People who approve other people's requests | Assign it together with **Data Migration - User** |

By default, anyone with access to the app can start a migration. You can [restrict this or require approval](/data-migration-manager/admin-settings/#who-can-start-a-migration).

## Assign a permission set

1. In **Setup > Permission Sets**, open the permission set.
2. Select **Manage Assignments**, then **Add Assignments**.
3. Choose the people and select **Assign**.

**Check that it worked:** a person with **Data Migration - Admin** can open the **Data Migration** app from the App Launcher. A person with **Data Migration - User** can open the **Data Migration Manager** tab: search for it in the App Launcher.

## Other access people need

- **Access to the records.** People can only copy records and fields they can see in the source org.
- **Access to the target org's Named Credential.** See [Connect a target org](/data-migration-manager/connect-a-target-org/#let-people-use-the-connection).
- **Run Reports**, if they choose records from a report. The app's permission sets can't include it, so use a profile or a permission set of your own.

## Next step

[Connect a target org](/data-migration-manager/connect-a-target-org/)
