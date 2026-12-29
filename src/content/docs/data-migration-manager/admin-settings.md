---
title: "Change admin settings"
description: "Limits, who can start migrations, and automatic clean-up."
appliesTo: "Data Migration Manager 1.0"
---

Open the **Data Migration** app and go to **Migration Admin**.

**You need:** the **Data Migration - Admin** permission set.

## Org defaults

These are the values each new migration starts with, and the most that people can choose.

| Setting | Default | Maximum | Highest you can allow |
| --- | --- | --- | --- |
| **Records per session** (master records) | 10 | 10,000 | 50,000 |
| **Batch size** | 200 | 200 | 200 |
| **Parallel threads** | 1 | 5 | 10 |

Turn off **Allow users to override defaults** to make everyone use the default values.

Under **Migration screen**, choose whether **Recent sessions** is shown and how many sessions appear per page.

Select **Save changes** when you're done. Salesforce can take a short while to apply them. If it takes too long, look at **Setup > Deployment Status**.

## Who can start a migration

| Choice | Who can start |
| --- | --- |
| **Anyone with access** | Everyone who can open the app. This is the default |
| **Permitted users only** | People with **Data Migration - Executor (add-on)**, **Data Migration - Approver (add-on)** or **Data Migration - Admin** |
| **Approval required** | Nobody directly. Each request waits for an approver. See [Approve migrations](/data-migration-manager/approvals/) |

## Retention and clean-up

Clean-up deletes old logs and sessions. **It doesn't run until you schedule it or select Run now.**

1. Open **Retention & Cleanup**.
2. Under **Retention policy**, choose how long to keep logs and finished sessions.
3. Select **Save changes**.
4. Under **Schedule**, choose daily, weekly or monthly, and a time. Then save the schedule.

| Setting | Starts as |
| --- | --- |
| **Keep logs for** | 90 days |
| **Keep finished sessions for** | Forever |

Enter 0 days to keep records forever.

Record mappings are never deleted. They stop later migrations from creating duplicates.

**Check that it worked:** **Next run** shows a date and time.
