---
title: "What gets copied"
description: "Which records, fields and files are copied, and which aren't."
appliesTo: "Data Migration Manager 1.0"
---

Read this before your first migration, so nothing in the target org surprises you.

## Fields

A field is copied when all of these are true:

- You can see it in the source org
- It exists in the target org with the same API name
- The target org user can create records with it

**These aren't copied:**

| Not copied | What happens in the target org |
| --- | --- |
| Record owner, and other lookups to users or queues | New records belong to the target org user in the Named Credential |
| Record type | New records get that user's default record type |
| Formula and auto-number fields | The target org works out its own values |
| Lookups to records that haven't been copied | The field is left blank, and a warning is added to the session's **Activity log** |

A field that doesn't exist in the target org is left out without an error. Compare your fields first.

## Related records

- **Parent records** are copied first, so lookups on the master object keep working.
- **Related & child objects** are copied after the master records.
- A child record fails if the parent it belongs to wasn't copied.

## Files

You can copy files that are attached to the **master records**. Only the latest version of each file is copied. Files on related records aren't copied.

Very large files can fail, because Salesforce limits how much data one process can handle. Test with your largest files first.

## Records you've copied before

Data Migration Manager remembers every record it copies to each target org. If you copy the same record again, it reuses the existing one instead of creating a duplicate.

It doesn't update the earlier copy. Changes made in the source org since then aren't sent.

For records that reached the target org another way, see [Avoid duplicates](/data-migration-manager/avoid-duplicates/).

## Automation in the target org

Validation rules, triggers and Flows in the target org run on new records as usual. They can reject records or send emails. Before a large migration, ask that org's admin which ones to pause.
