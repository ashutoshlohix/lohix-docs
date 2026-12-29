---
title: "Add a banner"
description: "Show a message on Lightning pages, Flow screens and Experience Cloud sites."
appliesTo: "Lohix Core 1.4"
---

**Lohix Banner** shows a message at the top of a page, such as a planned outage or a reminder about a record. People who see it don't need a permission set.

## Where you can use it

- Record, app and home pages, in Lightning App Builder
- Flow screens
- Experience Cloud site pages

## Add it to a Lightning page

1. Open the page, select the gear icon, then **Edit Page**.
2. Drag **Lohix Banner** from the component list onto the page.
3. Choose a **Banner type** and enter a **Message**.
4. Save the page. Activate it if it's new.

**Check that it worked:** open the page and look for the banner. It stays hidden if the message is blank.

## Settings

| Setting | Choices | Starts as |
| --- | --- | --- |
| **Banner type** | Info, Success, Warning, Error, Offline, Neutral | Info |
| **Message** | The text to show | |
| **Heading** | A bold line above the message | |
| **Style** | Solid or Light | Solid |
| **Stripes** | None, Subtle or Bold | Subtle |
| **Text size** | Small, Medium, Large, Extra large | Medium |
| **Text alignment** | Left, Center or Right | Center |
| **Link URL** and **Link text** | A link after the message | |
| **Let users close the banner** | On or off | Off |
| **Keep closed for** | Page refresh, Browser session, 1 day, 7 days or 30 days | Page refresh |
| **Start date** and **End date** | The first and last day to show it, such as `2027-01-31` | |

You can also set the icon, colors, rounded corners, and bold or italic text.

## Show values from the record

On record pages, type a field name in curly brackets. For example:

`This case is {Status}. Owner: {Owner.Name|not assigned}`

The text after `|` shows when the field is blank. People don't see the values of fields they can't access.

In a Flow screen, use Flow resources instead, such as `{!Case.Status}`.

## On Experience Cloud sites

- A link that starts with `/` must include the site path.
- Guest users see only the field values that the site shares with them.
