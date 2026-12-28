+++
title = "Telemetry"
template = "docs.html"
+++

# Telemetry

Boxxy Terminal and Boxxy Mini include a =privacy-first=, open-source telemetry system designed to help us improve the application's performance, stability, and especially the AI features, such as tracking tool acceptance and rejection rates. Basically, telemetry is your way of contributing to the project!

We believe in =complete transparency= regarding the data we collect, so we publicly share this data in [REAL TIME](/live) with the hope that it will prove valuable for the open-source community!

---

## Privacy Principles

*   **On by default, off with one switch:** Telemetry is enabled until you turn it off, in Boxxy and in Boxxy Mini. The switch is =Preferences → About → Anonymous Usage Data=. Turning it off takes effect immediately and deletes everything that was not sent yet. Boxxy Mini also deletes its `install_id`.
*   **Zero PII (Personally Identifiable Information):** We **never** collect file paths, file contents, usernames, IP addresses, prompt contents, terminal outputs, custom MCP server names, custom AI endpoint names, local Ollama model names, or the names of your themes.
*   **Anonymous Identifiers:**
    *   `install_id`: A random, anonymous identifier generated once when you first run the app. This helps us count unique installations without knowing who you are.
    *   `session_id`: A random identifier generated each time you launch the app, kept only in memory for that session. This helps us understand session lengths and distinguish between many users vs. a single user launching the app multiple times.
*   **Separate numbers:** Boxxy and Boxxy Mini have an `install_id` each, and are counted separately. Nothing connects the two.
*   **Open Standard:** We use the industry-standard =OpenTelemetry (OTel)= protocol, ensuring our data collection methods are open and auditable.

---

## What Data We Collect

We focus on collecting high-impact, low-cardinality metrics to provide value while keeping the data footprint extremely small. 

Here is the exhaustive list of the metrics we track when telemetry is enabled:

| Category | Metric Name | Description | Data Attributes Collected |
| :--- | :--- | :--- | :--- |
| **Growth & Usage** | `app.launch` | Triggered once per application startup. | `os`, `arch`, `pkg_type` (`flatpak`, `native`, `distro`), `version`, `shell` (e.g., `bash`, `zsh`, `fish`), `desktop` (e.g., `GNOME`, `KDE`), `theme_style` (`tactile`, `soft`, `glass`), `theme_source` (`boxxy`, `store`, `custom`), `theme_mode` (`dark`, `light`). Boxxy 2.0.0 and older send `theme` instead (`Boxxy Dark`, `Boxxy Light`, `Boxxy Community`, `Adwaita`) |
| **AI Usage** | `ai.tokens` | The number of tokens consumed during an AI interaction (`Ollama` and `Custom Endpoints` model names are redacted as `redacted`). | `model_provider`, `model_name`, `role` (`input`/`output`), `feature` |
| **AI Performance** | `ai.invocations` | A count of AI requests initiated by the user (`Ollama` and `Custom Endpoints` model names are redacted as `redacted`). | `model_provider`, `model_name`, `feature` |
| **AI Quality** | `ai.latency` | The time it takes (in milliseconds) to receive a response from the AI model. | `model_provider`, `model_name`, `feature` |
| **Product Features** | `tool.use` | A count of which built-in AI tools are being utilized by the agent (custom MCP tools are grouped anonymously as `external_mcp_tool`). | `tool_name` (e.g., `sys_shell_exec`, `file_read`, `external_mcp_tool`) |
| **Retention** | `claw.session_resume`| Triggered when a previous BoxxyClaw session is restored. | `session_type` (e.g., normal, pinned) |

### Boxxy Mini

Boxxy Mini has no AI, so it sends only `app.launch`: one message per start of the program, not per window. It contains the attributes in the table above, the three random identifiers (`install_id`, `session_id` and one for the message itself, so that nothing counts twice) and the time of the start. There is nothing else.

*   If the message can't be sent, it waits for the next start, for 7 days at most.
*   To never send anything, not even the first time, put `{"enable_telemetry": false}` into `~/.config/boxxy-mini/settings.json` before you start Boxxy Mini.
*   You can see the numbers on the [live page](/live/#mini).

---

## How the Data is Used

The data collected is securely transmitted to our backend infrastructure. We use this aggregated, anonymous data to:
*   Understand which features and AI models are most popular.
*   Diagnose performance bottlenecks (e.g., high latency with specific providers).
*   Prioritize development efforts for different operating systems and deployment methods.
*   Publish =public, aggregated community statistics=.

**Note:** Gathering information and policies might change, so please check back, or just check the code! 😊
