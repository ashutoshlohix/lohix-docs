---
title: "Design your messages"
description: "Use a template to choose the layout, text and fields of a message."
appliesTo: "Lohix Alerts 1.0 beta"
---

A template sets how a message looks. Rules work without one, because they use the default card.

**You need:** the **Lohix Alerts Admin** permission set.

## Create a template

1. Open **Templates** and select **New template**.
2. Enter a **Name** and choose an **Object**. Leave the object as **Any object** to use the template everywhere.
3. Choose a **Layout**: Simple, Record, Alert, Celebration or Digest.
4. Write the **Title** and **Text**. Select **Insert field** to add a value from the record.
5. Under **Fields shown on the card**, select **Add field** for each field to list.
6. Check the **Card preview**, then save.

**Check that it worked:** choose the template in a rule and select **Send test**.

> **Everyone who can see the channel sees these values,** even people who can't see them in Salesforce. [Blocked fields](/alerts/settings/#blocked-fields) never appear.

## Fields you can insert

| Type this | To show |
| --- | --- |
| `{!Name}` | A field on the record |
| `{!Account.Name}` | A field on a related record |
| `{!PRIOR.StageName}` | What the field held before the save |
| `{!RuleName}` | The name of the rule |

`PRIOR` works only with fields on the record itself.

Encrypted, address, location and file fields can't be shown in messages.

## If a message is too long

Text from a template is shortened to 1,000 characters. If the card is still too large for Teams, some fields are left out.
