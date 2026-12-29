---
title: "Approve migrations"
description: "Require a second person to approve each migration."
appliesTo: "Data Migration Manager 1.0"
---

You can require a second person to approve every migration before it starts.

## Turn on approvals

**You need:** the **Data Migration - Admin** permission set.

1. In **Migration Admin**, open **Org Defaults**.
2. Under **Who can start a migration**, choose **Approval required**.
3. Select **Save changes**.
4. Assign **Data Migration - User** and **Data Migration - Approver (add-on)** to the approvers.

**Check that it worked:** in step 3 of a new migration, the button says **Submit for Approval**.

## Ask for approval

Set up the [migration](/data-migration-manager/run-a-migration/) as usual, then select **Submit for Approval**. The session shows **Pending Approval** under **Recent sessions**.

Data Migration Manager doesn't email the approvers, so let them know yourself.

## Approve or reject a request

**You need:** the **Data Migration - Approver (add-on)** or **Data Migration - Admin** permission set.

1. Open the session and check the target org, objects and run settings.
2. Select **Approve** or **Reject**. You can give a reason when you reject.

An approved migration starts straight away.

- You can't approve or reject your own request.
- **The migration runs as the approver.** You need access to the records being copied and to the target org's [Named Credential](/data-migration-manager/connect-a-target-org/#let-people-use-the-connection). Records you can't see aren't copied.
