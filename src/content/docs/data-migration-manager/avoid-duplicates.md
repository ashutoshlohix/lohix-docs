---
title: "Avoid duplicates"
description: "Decide what happens when a record already exists in the target org."
appliesTo: "Data Migration Manager 1.0"
---

Records that Data Migration Manager already copied to the target org are always reused. This page is about records that got there **another way**, such as by data import or a sandbox refresh.

## Choose what to do

In step 3 of a migration, set **Records that already exist in the target**:

| Choice | What it does | Good for |
| --- | --- | --- |
| **Create new records (reuse ones this tool already migrated)** | Doesn't look for matches. This is the default | An empty target org |
| **Use existing target record with the same Id** | Links to a record with the same Salesforce Id | A sandbox copied from this org |
| **Use existing target record with the same Id or key fields** | Also looks for a record with the same values in the fields you choose | Orgs that share the same customers |

A matched record is linked, not updated. Its values in the target org stay as they are.

## Choose which objects to check

If you choose one of the last two options, set **Apply to**:

- **Dependency (lookup) records only:** checks parent records
- **All objects (master, related and dependencies):** checks everything

## Choose key fields

Key fields say what makes two records the same. Enter field API names for each object, separated by commas.

| Object | Example key fields |
| --- | --- |
| Account | `Name` |
| Contact | `Email, LastName` |

- A record is linked only when **exactly one** record in the target org has the same values.
- If several match, that record fails instead of being linked to the wrong one.
- Objects without key fields are matched by Id only.

**Check that it worked:** after the migration, open the session. Linked records are counted as migrated, and nothing new was created for them in the target org.
