---
title: "Install Lohix Core"
description: "Install the base package before Notifier or Lohix Alerts."
appliesTo: "Lohix Core 1.4"
---

**You need:** a System Administrator login. Try new packages in a sandbox first.

## Install the package

1. Open the install link for your org: [ask Lohix for the link](https://www.lohixsolutions.com/contact-lohixsolutions-salesforcepartner).
2. Log in as a System Administrator.
3. Choose **Install for Admins Only**. You give other people access later, with permission sets.
4. Select **Install** and wait until Salesforce says the installation is complete. If it takes a while, Salesforce emails you when it's done.

Wait for Lohix Core to finish before you install another Lohix app.

## Check that it worked

In **Setup > Installed Packages**, **Lohix Core** is in the list.

## Give people access

Nobody needs a Lohix Core permission set to use Notifier or Lohix Alerts.

Assign **Lohix Core Admin** to anyone who should read the error logs, including System Administrators:

1. In **Setup > Permission Sets**, open **Lohix Core Admin**.
2. Select **Manage Assignments**, then **Add Assignments**.
3. Choose the people and select **Assign**.

## Next steps

- [Install Notifier](/notifier/install/)
- [Install Lohix Alerts](/alerts/install/)
