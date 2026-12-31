---
title: "Start monitoring"
description: "Set up Notifier in four steps and check that it works."
appliesTo: "Notifier 1.3"
---

Nothing is checked and no alerts are sent until you start monitoring.

**You need:** the **Notifier Admin** permission set. Log in as the person whose account should run the checks, ideally a System Administrator.

## Set up monitoring

Open the **Notifier** app and go to **Settings**. The setup has four steps. Select **Next** after each one.

1. **Check interval.** Choose how often Notifier checks your limits. Every 15 minutes suits most orgs.
2. **Starter rules.** Leave **Add the recommended limits** ticked. This watches the five limits that cause the most trouble, with a warning at 80% and a critical alert at 95%.
3. **Test alert.** Select **Send a test alert** to check that alerts reach you. This step is optional.
4. **Review and start.** Select **Start monitoring**.

## Check that it worked

Open **Home** and select **Check now**. Results appear in a minute or two.

## What Notifier uses in your org

| Resource | With 15-minute checks |
| --- | --- |
| Scheduled Apex jobs | 6 of the 100 your org allows, plus 1 for Lohix Core |
| Async Apex executions | About 96 a day, plus a few for the daily clean-up |

The checks don't use any of your API requests.

## Next step

[Create and manage rules](/notifier/manage-rules/)
