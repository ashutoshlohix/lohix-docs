---
title: "Connect a target org"
description: "Connect the org that should receive the data."
appliesTo: "Data Migration Manager 1.0"
---

You connect an org once, then use it for every migration.

**You need:**

- The **Data Migration - Admin** permission set
- Permission to create Named Credentials in Setup
- A user in the target org who can create the records you'll copy

> **Copied records belong to this target org user.** Choose it with care. For most teams, a separate integration user works best.

## 1. Create a Named Credential

A Named Credential stores the login to the target org, so nobody types a password into Data Migration Manager.

In the source org, go to **Setup > Named Credentials** and create one that:

- has the target org's address as its URL, such as `https://yourcompany.my.salesforce.com`
- logs in as the target org user you chose
- can use the target org's REST API

Need a hand with this step? [Contact Lohix Solutions](https://www.lohixsolutions.com/contact-lohixsolutions-salesforcepartner).

## 2. Connect the org

1. Open the **Data Migration** app and go to **Migration Admin**.
2. Under **Connected Orgs**, select **Connect org**.
3. Choose the **Named Credential**.
4. Enter a **Display name**, such as "UAT Sandbox". This is the name people see.
5. Turn on **Use as the default target org** if most migrations go there.
6. Select **Test connection**. You should see **Connected to** and the org's name.
7. Check the org ID, so you know it's the right org. Then select **Connect org**.

## Check that it worked

The org appears under **Connected orgs** as **Healthy**.

## Let people use the connection

Everyone who runs or approves migrations needs access to the Named Credential's login. In Salesforce, you usually give this in a permission set of your own, under **External Credential Principal Access**.

## Manage connections

| Action | What it does |
| --- | --- |
| **Verify connection** | Checks that the login still works |
| **Make default** | Preselects this org for new migrations |
| **Deactivate** | Stops people from choosing this org. Its history is kept |

## Next step

[Run a migration](/data-migration-manager/run-a-migration/)
