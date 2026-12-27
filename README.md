<div align="center">

# AI video analysis for the security cameras you already have — MCP server for Claude and ChatGPT

Ask your IP cameras and NVR questions in plain words. The AI looks at the picture and answers with a photo. No new cameras, no new server.

[**Try for free**](https://camdialog.com/en/start?t=ai) · [What it does](https://camdialog.com/en/ai-video-analysis) · [Connect Claude or ChatGPT](docs/connect.md) · [Prompts](docs/prompts.md) · [MCP tools](docs/tools.md)

**English** · [Polski](README.pl.md) · [Deutsch](README.de.md) · [Français](README.fr.md) · [Español](README.es.md) · [Čeština](README.cs.md) · [Nederlands](README.nl.md) · [العربية](README.ar.md) · [Русский](README.ru.md)

<a href="https://camdialog.com/en/ai-video-analysis"><img src="media/live-cameras.webp" alt="CamDialog: IP cameras and NVR recorders on one screen for AI video analysis" width="820"></a>

</div>

A real warehouse in CamDialog: 12 cameras on one screen, most of them from two recorders. These are ordinary cameras that were installed long before.

## What you can ask

- “Is the gate closed? Is anyone still in the workshop?”
- “When did the white van arrive yesterday?” The AI goes through the recordings and names the time.
- “How many pallets are at the dock? The packing slip says 9.”
- “Tell me if someone enters the loading area after 8 pm.”
- “Read the pressure gauge every hour and keep a log.”

More: [docs/prompts.md](docs/prompts.md).

## Give a camera a task right on the picture

<a href="https://camdialog.com/en/start?t=ai"><img src="media/task-on-the-picture.webp" alt="AI security camera task: an area with boxes is outlined on the CCTV picture and the rule is written in plain words" width="820"></a>

Outline the area, write what matters, turn it on. Motion is only a reason to look: the AI then checks the picture against your words and stays silent if the answer is no. That is the difference from ordinary motion alerts, which react to rain and headlights.

| Ready-made tasks | Stock count from a phone video |
|---|---|
| <img src="media/ready-tasks.webp" alt="Ready AI video analytics tasks: shipments, workshop safety, store" width="400"> | <img src="media/stock-count.webp" alt="Warehouse stock count by video with AI" width="400"> |

## How it works

```mermaid
flowchart LR
  A[Your IP cameras or NVR] -->|RTSP, ONVIF| B[CamDialog]
  B -->|photos, on request| C[Claude or ChatGPT]
  C -->|MCP: look, search, watch| B
  B --> D[Alerts, event log, CRM]
```

1. Add a camera or recorder: address, username, password.
2. Connect your own AI chat to the MCP endpoint `https://camdialog.com/mcp` ([step by step](docs/connect.md)).
3. Ask, or give the cameras tasks.

The chat gets photos and events from your account only. It never receives camera passwords.

## Which cameras work

Many IP cameras and recorders that support RTSP or ONVIF: Hikvision, Dahua, Uniview, Axis, Reolink, TP-Link VIGI and others. Check yours before you start. This small script has no dependencies, only Node.js 18+:

```bash
RTSP_USER=admin RTSP_PASS=your-password node tools/rtsp-check.mjs 192.168.1.64
```

It tells you whether the camera answers, whether the login is right and which stream path works. [RTSP paths by brand and common problems](docs/cameras.md).

## What we can do for your company

This page shows only a part. For companies that already have cameras we also:

- set up AI checks for your site: warehouse and shipping, production and safety, retail;
- connect events to your CRM or accounting system, with photo and time;
- send alerts to the right people by phone, computer or Telegram;
- install CamDialog on a separate server for one company.

We make the software. We do not sell or install cameras.

[**Try it for free on your own cameras →**](https://camdialog.com/en/start?t=ai) No card required. Enter your email and connect your cameras straight away.

## Questions

**Can I add AI to existing CCTV cameras without replacing them?**
Usually yes. The analysis runs on pictures from the cameras you have. If a camera gives an RTSP stream or sits behind a supported recorder, nothing has to be replaced.

**Is it an MCP server I can run myself?**
The MCP server is hosted at `https://camdialog.com/mcp`; its code is not in this repository. Here you will find the documentation, prompts and the camera check script. A separate installation for a company is possible: [ask us](https://camdialog.com/en/start?t=ai).

**Which AI does it use?**
Your own Claude or ChatGPT account. We do not resell AI.

**Does it recognise faces?**
No. CamDialog does not identify people. Tell people that they are being filmed, as your local law requires.

**Can I rely on it as an alarm?**
No. AI looks at separate photos and can be wrong or miss a short moment. Check important things yourself; it does not replace guards or an alarm system.

---

Made by Valerii Danyuk · [camdialog.com](https://camdialog.com/en) · dialog@camdialog.com

<sub>Hikvision, Dahua, Uniview, Axis, Reolink, TP-Link, Claude and ChatGPT are trademarks of their owners. CamDialog is not affiliated with them. Camera names in the screenshots are shown in English.</sub>
