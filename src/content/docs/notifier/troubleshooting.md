---
title: "Notifier troubleshooting"
description: "Fix missing alerts, missing limits and stopped monitoring."
appliesTo: "Notifier 1.3"
---

## Alerts don't arrive

| What you see | What to do |
| --- | --- |
| No emails arrive | Set **Setup > Deliverability** to **All email**. Then select **Send me a test alert** in **Settings** |
| Emails arrive but in-app alerts don't | Give the person who runs monitoring the **Send Custom Notifications** permission |
| Typed-in addresses stop getting alerts | Your org may have used its daily single emails. Add people as users instead |

## Monitoring needs attention

| What you see | What to do |
| --- | --- |
| The monitoring jobs run as someone who is inactive | Have an active admin select **Apply interval** in **Settings** |
| Monitoring jobs are missing | Select **Apply interval** in **Settings**. Check that your org has fewer than 100 scheduled Apex jobs |
| Daily Asynchronous Apex Executions limit reached | Scheduled checks are paused until usage falls. Select **Check now** on **Home** to check in the meantime |

## Something is missing

| What you see | What to do |
| --- | --- |
| A message asks for the Notifier Admin or Notifier Viewer permission set | [Assign one of them](/notifier/permissions/). System Administrators need one too |
| Data Storage and File Storage are missing | Have a System Administrator select **Apply interval** in **Settings** |
| No API usage log is available yet | Try again the next day. Salesforce writes the log a day later |

## Something went wrong

Look at the [Lohix Logs](/core/logs/) tab. You need the **Lohix Core Admin** permission set to see it.

Still stuck? [Contact Lohix Solutions](https://www.lohixsolutions.com/contact-lohixsolutions-salesforcepartner).
