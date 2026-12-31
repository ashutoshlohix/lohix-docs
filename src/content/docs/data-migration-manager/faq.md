---
title: "Data Migration Manager FAQ"
description: "Short answers to common questions about Data Migration Manager."
appliesTo: "Data Migration Manager 1.0"
---

Something not working? Go to [Data Migration Manager troubleshooting](/data-migration-manager/troubleshooting/).

## What does Data Migration Manager do?

It copies records from the Salesforce org where you install it into another Salesforce org, and keeps the links between them, so contacts stay with their accounts. It doesn't change or delete the original records. [See how a migration works](/data-migration-manager/overview/#how-a-migration-works).

## What do I need to install?

Only Data Migration Manager, and only in the source org, the one you want to copy data from. It doesn't need Lohix Core, and you don't install anything in the target org. You need a System Administrator login for the source org to [install the app](/data-migration-manager/install/).

## Who can run a migration?

By default, anyone with access to the app can start one. An admin can limit this to certain people, or [require a second person to approve each migration](/data-migration-manager/approvals/). Everyone who uses the app needs [a permission set](/data-migration-manager/permissions/), including System Administrators.

## Does my data pass through Lohix?

No. Data goes straight from the source org to the target org you choose, and doesn't pass through a Lohix server. [See where your data goes](/data-migration-manager/data-privacy/#where-your-data-goes).

## Is there anything it doesn't copy?

Yes. For example, it doesn't copy record owners, record types, or formula and auto-number fields, and it copies only the latest version of files attached to the master records. Read [What gets copied](/data-migration-manager/what-gets-copied/) before your first migration.

## How many records can I copy at once?

Each migration starts at 10 master records, and people can choose up to 10,000. An admin can raise that maximum to 50,000. [Change the limits](/data-migration-manager/admin-settings/#org-defaults).

## Will I get duplicates if I copy the same records again?

No. Data Migration Manager remembers every record it copies to each target org and reuses it, but doesn't update it. For records that got there another way, [choose how to match them](/data-migration-manager/avoid-duplicates/).

## Can I undo a migration?

No. Records created in the target org stay there. Try a sandbox first, with a few records, when you [run a migration](/data-migration-manager/run-a-migration/).

## What does Data Migration Manager store, and for how long?

In the source org, it stores sessions, logs and the Ids of copied records. Sessions are kept forever unless you change it, logs are kept for 90 days once you [schedule clean-up](/data-migration-manager/admin-settings/#retention-and-clean-up), and the Ids are kept until you uninstall. Logs can contain personal data, so [check who can see them](/data-migration-manager/data-privacy/#what-the-app-stores-in-the-source-org).

## How do I upgrade or uninstall Data Migration Manager?

Wait until no migration is running, then [follow the steps to upgrade or uninstall](/data-migration-manager/uninstall/). Uninstalling deletes the app's sessions, logs, templates and record mappings, but records already copied to a target org stay there. If you install the app again and repeat a migration, it can create duplicates.
