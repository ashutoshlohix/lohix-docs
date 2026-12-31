---
title: "Lohix Core FAQ"
description: "Common questions about Lohix Core, its banner and its logs."
appliesTo: "Lohix Core 1.4"
---

## About Lohix Core

### What does Lohix Core do, and do I need it?

It's the base package that sends notifications, keeps error logs and runs scheduled jobs for other Lohix apps. Notifier and Lohix Alerts need it. Data Migration Manager doesn't.

### I installed it. Why can't I see it in the App Launcher?

Lohix Core has no app of its own. To check that it's there, look in **Setup > Installed Packages**. You can search the App Launcher for **Lohix Logs** if you have the **Lohix Core Admin** permission set.

## Banner

### How do I show a message to everyone, such as a planned outage?

1. Open the Lightning page, select the gear icon, then **Edit Page**.
2. Drag **Lohix Banner** onto the page.
3. Choose a **Banner type** and enter a **Message**.
4. Save the page. Activate it if it's new.

People who see the banner don't need a permission set. You can also use it in Flow screens and on Experience Cloud sites.

### Can the banner appear and disappear by itself?

Yes. Set the **Start date** and **End date**, which are the first and last day to show it, such as `2027-01-31`.

### Can people close the banner?

Yes, if you turn on **Let users close the banner**. Under **Keep closed for**, choose whether it stays closed until the page is refreshed, for the browser session, or for 1, 7 or 30 days.

### Can the banner show values from the record?

Yes, on record pages. Type the field name in curly brackets, such as `This case is {Status}`. People don't see the values of fields they can't access. [See all the banner settings](/core/banner/).

## Logs

### Where do I see errors from Lohix apps?

Open **Lohix Logs** from the App Launcher and sort by **Logged At** to see the newest first. It covers Notifier and Lohix Alerts, and you need the **Lohix Core Admin** permission set. [Read the logs](/core/logs/).

### Do I need to delete old log entries myself?

No. By default, warnings and errors are kept for 30 days, and a job that runs each night deletes older ones.

## Upgrade and uninstall

### Which do I upgrade first, Lohix Core or my other apps?

Always Lohix Core first, then the apps that use it. [See the steps](/core/upgrade-uninstall/).

### Can I uninstall Lohix Core?

Yes, once no other Lohix app uses it. Remove **Lohix Banner** from your pages first. Uninstalling deletes the logs.
