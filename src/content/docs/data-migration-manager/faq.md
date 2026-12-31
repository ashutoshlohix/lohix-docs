---
title: "Data Migration Manager FAQ"
description: "Common questions about copying records, files and related data to another org."
appliesTo: "Data Migration Manager 1.0"
---

Something not working? Go to [Data Migration Manager troubleshooting](/data-migration-manager/troubleshooting/).

## Choosing what to copy

### How do I copy accounts with their contacts?

You need a [connected target org](/data-migration-manager/connect-a-target-org/) first.

1. Open the **Data Migration Manager** tab, choose the target org and select **Continue**.
2. Choose **Pick an object**, then choose Account as the **Master object**.
3. Under **Related & child objects**, tick Contacts. Then select **Continue to review**.
4. Set **Max master records**, then select **Preview record counts**.
5. Check the numbers and select **Confirm & Start Migration**.

[See every step and setting](/data-migration-manager/run-a-migration/).

### Can I copy only some records?

Yes, in one of three ways:

- Enter a filter in step 3, such as `Industry = 'Technology'`
- Choose **From a report**, and use a tabular or summary report that lists the records
- Choose **Custom SOQL**, which copies the master object only, without related data

### Can I copy files too?

You can copy files attached to the master records. Tick the file object in step 2, and the other file objects it needs are added for you. Only the latest version is copied, and files on related records aren't. [Read about files](/data-migration-manager/what-gets-copied/#files).

### Are record owners and record types copied?

No. New records belong to the target org user in the Named Credential, and get that user's default record type. [See what else isn't copied](/data-migration-manager/what-gets-copied/#fields).

### How do I repeat the same migration without setting it up again?

Save it as a template. In step 2 or 3, select **Save as template**. Next time, find it under **Start from a template** in step 2. [Read about templates](/data-migration-manager/templates/).

## Size and speed

### How many records can I copy at once?

Each migration starts at 10 master records, and people can choose up to 10,000. An admin can raise that maximum to 50,000 in **Migration Admin**. [Change the limits](/data-migration-manager/admin-settings/#org-defaults).

### Why were only 10 records copied?

**Max master records** starts at 10, which is a good size for a first test. Raise it in step 3 of your next migration.

### Can I make a migration faster?

Yes. In step 3, raise **Threads**, which sets how many workers run side by side. It starts at 1, and people can choose up to 5 unless an admin allows more, up to 10.

### Which Salesforce limits does a migration use?

It uses your org's async Apex limit, and more threads use more of it. Each migration starts with 1 thread.

## Existing records and duplicates

### Will I get duplicates if I run the same migration twice?

No. Data Migration Manager remembers every record it copies to each target org and reuses it.

### What if the records are already in the target org?

If they got there another way, such as by data import or a sandbox refresh, choose what to do in step 3 under **Records that already exist in the target**:

- **For a sandbox copied from this org:** choose **Use existing target record with the same Id**
- **For orgs that share the same customers:** choose **Use existing target record with the same Id or key fields**, then enter fields such as `Email, LastName`

[Read about avoiding duplicates](/data-migration-manager/avoid-duplicates/).

### Can it update records that are already in the target org?

No. It only creates records. Changes made in the source org after a record was copied aren't sent.

### Will triggers, Flows and emails run in the target org?

Yes. Validation rules, triggers and Flows run on new records as usual, so they can reject records or send emails. Before a large migration, ask that org's admin which ones to pause.

## While it runs

### Some records failed. Do I have to start again?

No. Records that were copied are skipped when you resume.

1. Under **Recent sessions**, find the migration and select **View**.
2. Open **Failures** to see why each record failed.
3. Fix the record in the source org, or the rule or field in the target org.
4. Select **Resume migration**.

You can also edit the values that are sent, without changing the source record. [Fix failed records](/data-migration-manager/follow-and-fix/#fix-failed-records).

### Can I stop a migration, or undo it?

You can stop it, but you can't undo it. Select **Terminate**, and it stops after the current batch. Records already copied stay in the target org, and you can resume later.

### Can I make someone approve migrations first?

Yes. In **Migration Admin**, open **Org Defaults** and choose **Approval required** under **Who can start a migration**. People can't approve their own requests, and a migration runs as its approver. [Set up approvals](/data-migration-manager/approvals/).

## Setup and data

### Do I install it in both orgs?

No. Install it only in the org you want to copy data from. You need a System Administrator login there, and you don't need Lohix Core. [Install the app](/data-migration-manager/install/).

### Does my data pass through Lohix?

No. Data goes straight from the source org to the target org you choose. [See what the app stores](/data-migration-manager/data-privacy/).

### What happens if I uninstall it?

Records already copied stay in the target org. The app's sessions, logs, templates and record mappings are deleted, so if you install it again and repeat a migration, it can create duplicates. [Upgrade or uninstall](/data-migration-manager/uninstall/).
