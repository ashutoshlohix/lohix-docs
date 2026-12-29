---
title: "Data Migration Manager troubleshooting"
description: "Fix connection problems, failed records and access messages."
appliesTo: "Data Migration Manager 1.0"
---

## Connection problems

| What you see | What to do |
| --- | --- |
| **Could not connect** | Check the Named Credential's address and login. Make sure the target org user is active and can use the API |
| **Every Named Credential is already connected** | Create a new one in **Setup > Named Credentials** |
| It works for the admin but fails for other people | Give them [access to the Named Credential](/data-migration-manager/connect-a-target-org/#let-people-use-the-connection) |
| **No target orgs yet** | Ask your Data Migration admin to [connect one](/data-migration-manager/connect-a-target-org/) |

## You can't start a migration

| What you see | What to do |
| --- | --- |
| **You do not have permission to start migrations** | Ask your admin for **Data Migration - Executor (add-on)** |
| **You cannot approve or reject your own migration request** | Ask another approver |
| **No records match your selection and filter** | Change the filter, and check that you can see the records |
| The start button is unavailable | Select **Preview record counts** first |

## Reports and queries

| What you see | What to do |
| --- | --- |
| A message about the **Run Reports** permission | Ask your Salesforce admin for it, or choose records another way |
| The report format isn't supported | Use a tabular or summary report |
| The report timed out | Narrow the report, or use **Custom SOQL** |

## Records failed

Open the session's **Failures** tab to see the reason for each record. Then [fix and resume](/data-migration-manager/follow-and-fix/#fix-failed-records).

| Reason | What to do |
| --- | --- |
| A required field is missing, or a validation rule failed | Fix the source record, edit the values, or ask the target org's admin about the rule |
| **Reference not found**, a parent record **was not migrated** | Add the parent object under **Parent records**, or fix the parent record first |
| Several records in the target org match | Choose more exact [key fields](/data-migration-manager/avoid-duplicates/#choose-key-fields), or merge the duplicates in the target org |
| **File has no binary content to migrate** | Salesforce holds no content for this file, so it can't be copied |

## Something looks wrong in the target org

| What you see | Why |
| --- | --- |
| The owner is different | [Owners aren't copied](/data-migration-manager/what-gets-copied/#fields) |
| A lookup is blank | The record it points to wasn't copied. Look for a warning in the **Activity log** |
| A field is empty | The field doesn't exist there with the same API name, or the target org user can't edit it |
| Fewer records than expected | Check **Max master records**. It starts at 10 |

Still stuck? [Contact Lohix Solutions](https://www.lohixsolutions.com/contact-lohixsolutions-salesforcepartner) with the **Session ID** from **Run settings**. Don't send customer data.
