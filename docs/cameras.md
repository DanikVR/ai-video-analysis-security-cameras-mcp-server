# Check a camera: RTSP paths and common problems

AI video analysis needs a video stream. Most IP cameras and recorders give one over RTSP, usually on port 554.

```bash
RTSP_USER=admin RTSP_PASS=your-password node tools/rtsp-check.mjs 192.168.1.64
```

PowerShell:

```powershell
$env:RTSP_USER='admin'; $env:RTSP_PASS='your-password'; node tools/rtsp-check.mjs 192.168.1.64
```

Use it only with cameras you are allowed to access.

## Common RTSP paths

| Brand | Main stream | Note |
|---|---|---|
| Hikvision, HiLook, Annke | `/Streaming/Channels/101` | Channel 2 is `201`; the small stream is `102` |
| Dahua, Amcrest, Imou | `/cam/realmonitor?channel=1&subtype=0` | `subtype=1` is the small stream |
| Reolink | `/h264Preview_01_main` | RTSP may have to be turned on first; battery cameras usually have none |
| Axis | `/axis-media/media.amp` | |
| Uniview | `/media/video1` | |
| TP-Link Tapo, VIGI | `/stream1` | Tapo needs a separate camera account made in the app |

Models differ, so check the manual if a path does not fit.

## Common problems

- **The port is closed.** Turn on RTSP in the camera settings. Ports 8000 and 37777 belong to the makers’ apps, not to RTSP.
- **Wrong password.** Many cameras lock you out after several attempts. The script stops after the first refusal.
- **It works at home but not from outside.** The provider may not give you a public address, or the router does not forward the port. Use a long password on any camera that is reachable from the internet.
- **H.265.** Fine for the analysis, but some browsers cannot play it live.

Not sure about your model? [Ask us](https://camdialog.com/en/start?t=ai): send the brand and model and we will check.
