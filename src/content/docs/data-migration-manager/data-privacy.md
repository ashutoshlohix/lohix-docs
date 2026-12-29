---
title: "Data Migration Manager data and privacy"
description: "Where your data goes, and what the app stores."
appliesTo: "Data Migration Manager 1.0"
---

## Where your data goes

Data goes straight from the source org to the target org you choose. It doesn't pass through a Lohix server.

The login to the target org is kept in a Salesforce Named Credential. Data Migration Manager doesn't store it.

## What the app can copy

People can copy only the records and fields they can see in the source org.

Check that you're allowed to copy personal data before you move it, especially from production to a sandbox.

## What the app stores in the source org

| Data | How long |
| --- | --- |
| Sessions: what was copied, where and by whom | Forever, unless you [change it](/data-migration-manager/admin-settings/#retention-and-clean-up) |
| Logs, including the values of records that failed | 90 days, once you schedule clean-up |
| Record mappings: the source and target Id of each copied record | Until you uninstall |

> **Logs can contain personal data.** People with **Data Migration - Approver (add-on)** or **Data Migration - Admin** can see every session's logs.
