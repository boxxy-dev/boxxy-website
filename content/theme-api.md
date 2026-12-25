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
| `ink_border` | Outlines in the Tactile style | Near-black |
| `shadow` | Shadows | Same as `ink_border` |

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

## Styles

Colors are only half of the look. `style` decides how Boxxy draws buttons, lists, menus and dialogs with them:

```toml
style = "glass"
```

| Style | What it looks like |
| :--- | :--- |
| `"tactile"` | Ink outlines, hard shadows and strong hover colors. This is Boxxy's own look, and what you get without `style`. |
| `"soft"` | Fills instead of outlines, gentle shadows and quiet hovers, like most modern desktops. |
| `"glass"` | Like Soft, with rounder corners and see-through surfaces. Menus and dialogs blur what is behind them, and the sidebar shows your wallpaper. |

Write `style` above `[colors]` in `THEME.toml`, next to `mode`. A few things to know:

- **Outlines:** Soft and Glass ignore `ink_border` and use a faint line made from your background and text colors.
- **Colors stay solid:** keep writing `#RRGGBB` for Glass. Boxxy picks the transparency and keeps your main text readable.
- **Wallpaper:** the sidebar needs a desktop that can blur behind windows, such as GNOME 51 or newer. Elsewhere it is solid, so your colors should look good without it too.
- **Terminal:** Glass does not change it. To see your wallpaper there as well, turn on **Frosted Glass** in =Preferences= → =Terminal=.
- **Your choice wins:** anyone can pick another style for every theme in =Preferences= → =Themes= → =Style=, so try your theme in all three.

`style`, `[status]` and `partner_theme` need Boxxy 2.0. Older versions ignore them.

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
