---
title: "Run a migration"
description: "Choose the target org, select the data, preview it and start."
appliesTo: "Data Migration Manager 1.0"
---

**You need:**

- The **Data Migration - User** or **Data Migration - Admin** permission set
- A [connected target org](/data-migration-manager/connect-a-target-org/)

> **There's no undo.** Records created in the target org stay there. Try a sandbox first, with a few records.

Open the **Data Migration Manager** tab.

## Step 1: Target org

Choose the org that should receive the data, then select **Continue**. Check the org ID, so you don't copy data to the wrong org.

## Step 2: Select data

### Choose how to pick records

| Option | Use it when |
| --- | --- |
| **Pick an object** | You want an object and its related data. You can filter the records in step 3 |
| **From a report** | A Salesforce report already lists the records you want |
| **Custom SOQL** | You can write a query. It copies the master object only, without related data |

To copy the same kind of data regularly, start from a [template](/data-migration-manager/templates/).

### If you picked an object

1. Choose the **Master object**.
2. Under **Parent records**, tick the objects to copy first. Required ones are already selected.
3. Under **Related & child objects**, tick what else to copy, such as Contacts.
4. To find children of the objects you ticked, select **Expand from selection**.
5. Select **Continue to review**.

If an object is missing, open **Discovery filters**. You can include managed package objects, or look up to 3 levels deep. The list shows up to 150 related objects.

To copy files, tick the file object. The other file objects it needs are added for you.

### If you used a report

Paste the **Salesforce report Id** from the report's web address, then select **Load report**. Tabular and summary reports work. Matrix and joined reports don't.

## Step 3: Review & run

1. Check **What will be migrated**.
2. Set **Max master records**. It starts at 10, which is a good size for a first test. Your admin sets the highest number you can enter.
3. To copy only some records, enter a filter, such as `Industry = 'Technology'`.
4. Check **Records that already exist in the target**. See [Avoid duplicates](/data-migration-manager/avoid-duplicates/).
5. Select **Preview record counts** and check the numbers.
6. Select **Confirm & Start Migration**. If your org requires approval, the button says **Submit for Approval** instead.

### Other settings in step 3

Most people can leave these as they are.

| Setting | What it does |
| --- | --- |
| **Batch size** | How many records are sent in one request |
| **Threads** | How many workers run side by side. More threads are faster, but use more of your org's async Apex limit |
| **All or none per batch** | On: if one record fails, its whole batch is undone. Off: good records are kept, and you can fix and retry the failed ones. Starts off |
| **Reuse dependencies migrated in earlier sessions** | Uses parent records you've already copied instead of checking them again |

## Check that it worked

A new session appears under **Recent sessions**. Select **View** to follow it. When it says **Completed**, open the target org and check a few records.

If some records failed, see [Follow and fix a migration](/data-migration-manager/follow-and-fix/).
