---
title: "Lohix Core FAQ"
description: "Short answers to common questions about Lohix Core."
appliesTo: "Lohix Core 1.4"
---

## What is Lohix Core?

Lohix Core is the base package that other Lohix apps share. It sends their notifications, keeps their error logs and runs their scheduled jobs. [See what it adds to your org](/core/overview/#what-it-adds-to-your-org).

## Which Lohix apps need it?

Notifier and Lohix Alerts need Lohix Core. Data Migration Manager doesn't. [See which apps need it](/core/overview/#which-apps-need-it).

## Who can install Lohix Core?

You need a System Administrator login to install it. Try it in a sandbox first, and wait for it to finish before you install another Lohix app. [Install Lohix Core](/core/install/).

## Do people need a Lohix Core permission set?

Not to use Notifier or Lohix Alerts. Assign **Lohix Core Admin** to anyone who should read the error logs, including System Administrators. [Give people access](/core/install/#give-people-access).

## What does Lohix Core store, and for how long?

It stores the errors and warnings that Notifier and Lohix Alerts record. By default, they're kept for 30 days. [Read the logs](/core/logs/).

## How do I upgrade or uninstall Lohix Core?

To upgrade, always upgrade Lohix Core before the apps that use it. To uninstall, first remove the Lohix apps that use it. Uninstalling deletes the logs, so [read the steps](/core/upgrade-uninstall/) before you start.
