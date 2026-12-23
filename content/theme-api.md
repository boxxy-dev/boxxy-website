+++
title = "Boxxy Theme API"
template = "theme_api.html"
+++

# Boxxy Theme API

## Install Your Theme

A theme is a folder with two small files. Its name is the theme's id, in lowercase with dashes:

```text
~/.config/boxxy-terminal/themes/
└── my-theme/
    ├── manifest.toml
    └── THEME.toml
```

1. Copy both files from the builder above into the folder.
2. Open =Preferences= → =Themes= and pick your theme under **Community Themes**.
3. After editing a file, close and reopen =Preferences= to load the changes.

If the theme does not show up, `boxxy-terminal +doctor` tells you what is wrong with it.

On Flatpak, the folder is `~/.var/app/dev.boxxy.BoxxyTerminal/config/boxxy-terminal/themes/`. The button in =Preferences= → =Themes= opens the right one for you.

Prefer to describe a theme in words? Turn on the **Boxxy Theme Creator** [skill](@/skills.md) and ask your character for one.

> Themes color the app: tabs, sidebar, menus and dialogs. The terminal itself has its own color schemes, which you pick in the **Colors** tab of the sidebar.

---

## Colors

Only the first five are required. Every color is written as `#RRGGBB`, without transparency.

| Color | What it does | If you leave it out |
| :--- | :--- | :--- |
| `window_bg` | Main background | **Required** |
| `window_fg` | Main text | **Required** |
| `accent` | Selected tabs and rows, main buttons, switches | **Required** |
| `secondary` | Tags, status pills, `@file` mentions | **Required** |
| `highlight` | Badges, search matches, `:character` mentions | **Required** |
| `sidebar_bg` | Sidebar | Same as `window_bg` |
| `card_bg` | Cards, buttons, text fields | Same as `window_bg` |
| `headerbar_bg` | Header bar | Same as `sidebar_bg` |
| `popover_bg` | Menus and dialogs | Same as `sidebar_bg` |
| `sidebar_fg`, `card_fg` | Text on the sidebar and cards | Same as `window_fg` |
| `headerbar_fg`, `popover_fg` | Text on the header bar and menus | Same as `sidebar_fg` |
| `accent_fg`, `secondary_fg`, `highlight_fg` | Text on those three colors | Dark or white, whichever reads better |
| `ink_border` | Outlines | Near-black |
| `shadow` | Hard shadows | Same as `ink_border` |

`mode` is `"dark"` or `"light"`. Without it, Boxxy decides from `window_bg`.

### Status Colors

Boxxy has its own colors for errors, warnings and successes. To change them, add any of these to `THEME.toml`:

```toml
[status]
danger  = "#da4453"
warning = "#f67400"
success = "#27ae60"
```

---

## Light and Dark Pairs

If your theme has a light and a dark version, let each one name the other in its `manifest.toml`. With **Follow System Dark/Light** on, Boxxy then switches between them:

```toml
[pairing]
partner_theme = "my-theme-light"
recommended_palette = "Dracula"   # optional: a terminal color scheme that fits
```

---

## Change an Installed Theme

To adjust a theme from the Store, put a `custom.toml` next to its files. It only needs the colors you want to change, and Store updates leave it alone:

```toml
[colors]
accent = "#e95420"
```

For a different accent on any theme, you don't need a file: use **Accent Color** in =Preferences= → =Themes=.

---

## Publish to the Boxxy Store

The builder's files have everything the Store needs. Before you publish, edit `manifest.toml`:

- **`authors`**: your GitHub name.
- **`description`**: one line about the theme, 160 characters at most.
- **`license`** and **`tags`**: 1 to 6 tags, in lowercase with dashes.
- **`homepage`** *(optional)*: an `https://` link.

Keep the `id` in `THEME.toml` the same once the theme is published, and raise `version` with every update. Then open a pull request as described in the [submission guide](https://github.com/boxxy-dev/boxxy-store/blob/main/CONTRIBUTING.md#submitting-a-theme). Published themes appear in the [Boxxy Store](/store/themes/) with a live preview made from their colors, so you don't need screenshots.
