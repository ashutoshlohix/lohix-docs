---
title: "Follow and fix a migration"
description: "Check progress, fix failed records, and stop or resume a migration."
appliesTo: "Data Migration Manager 1.0"
---

Open **Data Migration Manager**, find the migration under **Recent sessions** and select **View**. The page updates by itself while the migration runs.

## Session statuses

| Status | What it means |
| --- | --- |
| **Pending Approval** | An approver needs to approve it before it starts |
| **In Progress** | It's running |
| **Completed** | Every record was copied or linked |
| **Partially Done** | Some records were copied and some failed |
| **Failed** | It didn't work. Read **What went wrong** on the page |
| **Terminated** | Someone stopped it |
| **Rejected** | An approver turned it down |

## Look at the results

- **Failures** lists each record that failed and why.
- **Migrated records** lists the source and target record for each success.
- **Activity log** shows each step and any warnings, such as lookups that were left blank.

## Fix failed records

There are two ways. The best one depends on the cause.

**The problem is in the data or the target org.** Correct the record in the source org, or fix the rule or field in the target org. Then select **Resume migration**. Only missing records are tried again.

**You want to change what's sent, without changing the source record:**

1. On the **Failures** tab, select **Edit** next to the record.
2. Change the values, then select **Save edit**. Lookup fields must hold record Ids from the target org.
3. Repeat for other records, then select the button that says how many edited records it will process.

Edited records are sent first. If they all succeed, the migration carries on with everything that's still missing.

You can't edit records if the migration used **All or none per batch**. Fix the source data, then resume.

## Stop a migration

Select **Terminate** and confirm. The migration stops after the current batch. Records already copied stay in the target org, and you can resume later.

## Resume a migration

You can resume a session that is **Failed**, **Partially Done** or **Terminated**. Records that were already copied are skipped.

If your admin restricts who can start migrations or requires approval, you need the **Data Migration - Executor (add-on)** permission set to stop, retry or resume one.
