# Connect your cameras to Claude or ChatGPT

You need a CamDialog account with at least one camera. [Ask for demo access](https://camdialog.com/en/start?t=ai) if you do not have one.

MCP endpoint (Streamable HTTP, OAuth login):

```
https://camdialog.com/mcp
```

## Claude

1. In Claude open **Settings → Connectors → Add custom connector**.
2. Name: `CamDialog`. URL: the endpoint above.
3. Press **Connect**, log in to CamDialog and allow access.
4. Write in a new chat: “CamDialog: show all my cameras”.

Claude Code:

```bash
claude mcp add --transport http camdialog https://camdialog.com/mcp
```

Then run `/mcp` in Claude Code and log in.

## ChatGPT

ChatGPT offers custom connectors only on some plans, and the menu names change. Open the settings, find the section for apps or connectors, add a custom one with the endpoint above, log in and allow access.

## If something does not work

- **The chat answers in general words.** Turn the connector on in this chat and start the question with “CamDialog”.
- **It asks to log in again.** Remove the connector and add it again.
- **A camera is offline.** Open “Cameras” in your account: it says what is wrong. See also [cameras.md](cameras.md).
- **The search in recordings finds nothing.** The camera must be connected through a recorder that keeps recordings, and its user must be allowed to view them.

## Access and safety

- The chat never receives camera passwords.
- It sees photos and events from your own account, only when you ask or when a task needs a check.
- To disconnect, remove the connector in the chat or in the CamDialog settings.
