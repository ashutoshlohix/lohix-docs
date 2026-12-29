---
title: "Data Migration Manager overview"
description: "Copy records and their related data into another Salesforce org."
appliesTo: "Data Migration Manager 1.0"
---

Data Migration Manager copies records from the Salesforce org where you install it into another Salesforce org. It keeps the links between records, so contacts stay with their accounts.

It doesn't need Lohix Core.

## How a migration works

1. **Target org:** choose where the data should go.
2. **Select data:** choose a main object, such as Account, and its related data.
3. **Review & run:** preview the record counts, then start.

You can follow progress while it runs, and fix and retry any records that fail.

## Words used in these guides

| Word | Meaning |
| --- | --- |
| **Source org** | The org where Data Migration Manager is installed. Data is copied from here |
| **Target org** | The org that receives the data |
| **Master object** | The main object you're copying, such as Account |
| **Parent records** | Records that the master object looks up to. They're copied first |
| **Related & child objects** | Records that belong to the master object, such as an account's contacts |
| **Session** | One migration run |

## What it can and can't do

- It **creates** records in the target org. It doesn't update records that already exist there.
- It doesn't change or delete the original records.
- Some fields aren't copied, such as the record owner. Read [What gets copied](/data-migration-manager/what-gets-copied/) before your first migration.

## Set it up

1. [Install the app](/data-migration-manager/install/)
2. [Give people access](/data-migration-manager/permissions/)
3. [Connect a target org](/data-migration-manager/connect-a-target-org/)
4. [Run a migration](/data-migration-manager/run-a-migration/)

## More about Data Migration Manager

- [Avoid duplicates](/data-migration-manager/avoid-duplicates/)
- [Save and reuse templates](/data-migration-manager/templates/)
- [Approve migrations](/data-migration-manager/approvals/)
- [Change admin settings](/data-migration-manager/admin-settings/)
- [Data and privacy](/data-migration-manager/data-privacy/)
- [Upgrade or uninstall](/data-migration-manager/uninstall/)
