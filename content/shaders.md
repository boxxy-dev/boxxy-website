+++
title = "Shaders"
template = "docs.html"
+++

# Shaders

Boxxy runs **Ghostty** and **Shadertoy** `.glsl` shaders on your GPU: animated backdrops behind your text, effects over the whole terminal, and cursor trails that sleep when you stop typing.

---

## Turning Shaders On

1. Open =Preferences= (`Ctrl+,`) → =Shaders=.
2. Switch on an effect, which also turns on **Enable Shaders**. You can use one **Screen Effect** and one **Cursor Effect** at a time.
3. Click an effect to see a live preview and change its options.

The **Command Palette** (`Ctrl+Shift+P`) also has **Toggle Terminal Shaders** and **Reload Custom Shaders**.

---

## Built-in Shaders

| Shader | What it does | Moves |
| :--- | :--- | :--- |
| **Aurora** | Northern lights in your theme's colors, drifting behind the text | Always |
| **Starfield** | A slow drift through deep space, with a faint nebula and a rare shooting star | Always |
| **CRT** | A curved glass tube with scanlines and glowing phosphor | Never |
| **Command Glitch** | The screen tears for a moment when a command fails | On a failed command |
| **Cursor Blaze** | The cursor sweeps to its new place and leaves a glowing trail | With the cursor |
| **Cursor Sparks** | Sparks fly off the cursor, more of them the farther it jumps | With the cursor |

Aurora, Starfield, CRT and Command Glitch are screen effects. The other two are cursor effects.

### Saving Power

Only shaders that always move keep the GPU busy, and only in the focused window. The others rest until something happens. **Pause on Battery** makes moving backgrounds stand still while you are unplugged.

---

## Custom Shaders (Ghostty & Shadertoy)

Drop any `.glsl` fragment shader defining `void mainImage(out vec4 fragColor, in vec2 fragCoord)` into:

```text
~/.config/boxxy-terminal/shaders/
```

*(Click **Open Folder** in =Preferences= → =Shaders= to open it directly.)* When you save a `.glsl` file, every open terminal pane picks up the change.

### Optional Metadata & Live Preferences Controls

Plain Ghostty and Shadertoy shaders work unmodified. To give your custom shader a friendly name, description, and live interactive controls in =Preferences= → =Shaders=, add an optional `/*! boxxy-shader ... */` TOML header and `// control` comments right above your `uniform` declarations:

```glsl
/*! boxxy-shader
name = "Ocean Drift"
author = "You"
description = "Calm theme-tinted wave backdrop behind terminal text."
category = "background"  # "background" | "postprocess" | "cursor"
mode = "background"      # "background" | "full_content"
animation = "continuous" # "static" | "continuous" | "on_event"

[defaults]
brightness = 0.35
channel0 = "builtin://noise/fbm-256"

[defaults.uniforms]
uWaveSpeed = 0.8
uMatchTheme = true
uTint = "#7DC4E4"
*/

// control slider min=0.1 max=3.0 step=0.05 label="Wave Speed"
uniform float uWaveSpeed;

// control checkbox label="Match Boxxy Theme Accent"
uniform bool uMatchTheme;

// control color label="Custom Tint"
uniform vec3 uTint;

void mainImage(out vec4 fragColor, in vec2 fragCoord) {
    vec2 uv = fragCoord / max(iResolution.xy, vec2(1.0));
    float n = texture(iChannel0, uv * 0.8 + vec2(iTime * uWaveSpeed * 0.1, 0.0)).r;
    vec3 tint = uMatchTheme ? iBoxxyAccentColor.rgb : uTint;
    vec3 col = mix(iBackgroundColor.rgb, iBackgroundColor.rgb + tint * 0.45, n);
    fragColor = vec4(clamp(col, vec3(0.0), vec3(1.0)), iBackgroundColor.a);
}
```

Supported `// control` widgets:
- `slider` (`uniform float`) — `min`, `max`, `step`, `label`
- `int` (`uniform int`) — `min`, `max`, `step`, `label`
- `checkbox` (`uniform bool`) — `label`
- `color` (`uniform vec3` or `uniform vec4`) — `label`
- `select` (`uniform int`) — `options="A,B,C"`, `label`

Built-in procedural tileable noise textures can be bound to `channel0`–`channel3` without external image files: `builtin://noise/value-128`, `builtin://noise/value-256`, `builtin://noise/fbm-256`, `builtin://noise/fbm-512`, and `builtin://noise/cellular-256`.

### Supported Uniforms

- **Shadertoy:** `iResolution`, `iTime`, `iTimeDelta`, `iFrameRate`, `iFrame`, `iChannelTime[4]`, `iChannelResolution[4]`, `iMouse`, `iDate`, `iChannel0`–`iChannel3`, `iPreviousFrame`.
- **Ghostty Terminal & Cursor:** `iCurrentCursor`, `iPreviousCursor`, `iCurrentCursorColor`, `iPreviousCursorColor`, `iCurrentCursorStyle`, `iPreviousCursorStyle`, `iCursorVisible`, `iTimeCursorChange`, `iTimeFocus`, `iFocus`, `iPalette[256]`, `iBackgroundColor`, `iForegroundColor`, `iCursorColor`, `iCursorText`, `iSelectionForegroundColor`, `iSelectionBackgroundColor`.
- **Boxxy Native:** `iBoxxyAccentColor`, `iBoxxySecondaryColor`, `iBoxxyHighlightColor`, `iBoxxyCharacterColor`, `iBoxxyClawState`, `iTimeKeyPress`, `iCommand` (`OSC 133` exit/running state), `iProgress` (`OSC 9;4`), and `iScroll`.

---

## Create Shaders with BoxxyClaw

Don't want to hand-write GLSL from scratch? Enable the built-in **Boxxy Shader Creator** skill in =Preferences= → =Skills=, open the =BoxxyClaw= drawer (`Ctrl+/`), and describe the effect you want. Your character will write a validated `.glsl` shader with live Preferences sliders straight into your shaders folder.

> **Try asking:** *"Create a subtle matrix rain background shader that reacts to my Boxxy theme colors and lets me tune speed and density."*

---

## CLI Tools

List all discovered shaders or validate custom `.glsl` files directly from the command line:

```bash
# List all built-in and custom shaders with status and cadence
boxxy-terminal +shader list

# Validate all shaders in your shaders folder
boxxy-terminal +shader lint

# Lint a specific .glsl file
boxxy-terminal +shader lint ~/.config/boxxy-terminal/shaders/ocean_drift.glsl
```
