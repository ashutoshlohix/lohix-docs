---
title: "Read the logs"
description: "Find out why a Lohix app showed an error."
appliesTo: "Lohix Core 1.4"
---

Notifier and Lohix Alerts record their errors and warnings in one place, the **Lohix Logs** tab.

**You need:** the **Lohix Core Admin** permission set.

## Find an error

1. In the App Launcher, search for **Lohix Logs** and open it.
2. Choose a list view and sort by **Logged At** to see the newest entries first.
3. Open an entry to see the details.

| Field | What it tells you |
| --- | --- |
| **App** | Which Lohix app wrote the entry |
| **Level** | How serious it is: DEBUG, INFO, WARN or ERROR |
| **Logged At** | When it happened |
| **User** | Who was running the process |
| **Message** | What happened |
| **Source** | Which part of the app wrote the entry |
| **Stack Trace** | Technical details for support |

## How long logs are kept

By default, warnings and errors are kept for 30 days. A job that runs each night deletes older entries.

## Send an entry to support

Send the **Log Number**, **Message** and **Stack Trace**. Remove customer names and other private details first.

[Contact Lohix Solutions](https://www.lohixsolutions.com/contact-lohixsolutions-salesforcepartner)
