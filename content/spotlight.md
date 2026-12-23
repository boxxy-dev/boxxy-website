+++
title = "Spotlight"
template = "docs.html"
+++

# Character Spotlight

Talk to your characters from anywhere on your desktop. Spotlight opens a small chat window over whatever you are doing, and it goes away when you are done — no terminal needed.

<img src="/spotlight.webp" alt="Character Spotlight with a character's portrait, a short conversation and the prompt" width="760" height="567" style="display: block; width: 100%; max-width: 760px; height: auto; margin: 1.5rem auto;">

---

## Opening Spotlight

### GNOME

Install the [GNOME Shell Extension](https://github.com/boxxy-dev/gnome-shell-boxxy-companion) and press `Super+/`. Press it again to hide Spotlight. You can also open it from the Boxxy menu in the top bar.

The extension places Spotlight in the middle of your screen, which apps cannot do themselves on GNOME.

### Other Desktops

Assign a keyboard shortcut to this command in your desktop's settings:

```bash
boxxy-terminal +spotlight
```

Running it again hides Spotlight. The first time takes a little longer, because Spotlight has to start. To have it ready from the beginning, run this when you log in:

```bash
boxxy-terminal +spotlight --background
```

---

## Chatting

Type your question and press `Enter`. You can hide Spotlight with `Esc`, or by clicking anywhere else, while your character is still working. The answer will be there when you come back, and on GNOME the top bar shows that it has arrived.

- **Switch characters:** Click a portrait, or press `Ctrl+K` to search through all of them.
- **Continue in Boxxy:** Press `Ctrl+Enter` to move the conversation into a terminal tab, even in the middle of an answer.
- **Live in Terminal:** If a character is already working in one of your terminal tabs, Spotlight shows that same conversation, and you can reply from either place.

---

## Shortcuts

| Shortcut | What it does |
| :--- | :--- |
| `Enter` | Send your message |
| `Ctrl+Enter` | Continue in Boxxy |
| `↑` / `↓` | Go through your earlier prompts |
| `Ctrl+K` | Search characters |
| `Ctrl+Tab` | Next character |
| `Alt+1` – `Alt+9` | Jump to a character |
| `Ctrl+N` | New conversation |
| `Ctrl+W` | End the conversation and hide Spotlight |
| `Esc` | Hide Spotlight |

---

## Options on GNOME

Open **Extension Settings** from the Boxxy menu in the top bar:

- **Summon Character Spotlight:** Choose a shortcut other than `Super+/`.
- **Default Character:** Always open with the same character instead of the one you used last.
- **Always Start New Conversation:** Start fresh each time, unless the character is already in a conversation.
- **Distraction-Free Background:** Dim the desktop behind Spotlight.
- **Direct Character Shortcuts:** Give each of your characters a shortcut of their own.

---

## Command Line

```bash
# Open Spotlight, or hide it if it is open
boxxy-terminal +spotlight

# Open it with a certain character
boxxy-terminal +spotlight kuro

# Hide it
boxxy-terminal +spotlight --hide
```
