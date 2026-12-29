---
title: "Give people access to Notifier"
description: "Choose a permission set for each person."
appliesTo: "Notifier 1.3"
---

Assign one permission set to everyone who opens Notifier, **including System Administrators**. A profile alone isn't enough.

| Permission set | For | What it allows |
| --- | --- | --- |
| **Notifier Admin** | People who run Notifier | All tabs, rules and settings. Start and stop monitoring, acknowledge and snooze |
| **Notifier Viewer** | People who only look | The **Home** and **History** tabs, and usage analysis |

People who only receive alerts don't need a permission set.

## Assign a permission set

1. In **Setup > Permission Sets**, open **Notifier Admin** or **Notifier Viewer**.
2. Select **Manage Assignments**, then **Add Assignments**.
3. Choose the people and select **Assign**.

**Check that it worked:** ask the person to open **Notifier** from the App Launcher.

## Extra permissions

| Permission | Who needs it | How to give it |
| --- | --- | --- |
| **View Event Log Files** | Anyone who analyzes API usage | A permission set of your own |
| **Send Custom Notifications** | The person who runs monitoring, if they aren't a System Administrator | A permission set of your own. Without it, in-app alerts fail |
| **Lohix Core Admin** | Anyone who reads the [error logs](/core/logs/) | Assign this permission set |

If the person who runs monitoring isn't a System Administrator, they may not be able to read Data Storage and File Storage. Notifier tells you when this happens.

## Next step

[Start monitoring](/notifier/start-monitoring/)
