# Postfast

Draft, preview, schedule and publish social posts from Claude and Codex. Postfast holds your connected social accounts, checks each network's rules, and publishes at the time you choose. Nothing is scheduled or published until you approve the exact channels, content and time.

Postfast publishes to X, LinkedIn, Instagram, Facebook, Threads, Bluesky, Mastodon, Telegram, Discord, Pinterest, TikTok and YouTube. You need a Postfast account at [post.fast](https://post.fast); every plan starts with a 7-day free trial.

## What you can ask

- "Draft a LinkedIn post about what we shipped this week."
- "Schedule this for tomorrow at 9am on X and Bluesky."
- "Show what's going out this week."
- "Which of last month's posts did best?"

When you open a post, the Postfast post editor appears right in the chat: channels, captions, media, previews, comments and the Schedule and Publish buttons work as they do on post.fast.

## Install

### Claude Code

```sh
claude plugin marketplace add go-brand/postfast-plugin
claude plugin install postfast-social@postfast
```

Start a new session, run `/mcp`, choose **plugin:postfast-social:postfast** and sign in. You pick one Postfast workspace for the connection.

### Codex

```sh
codex plugin marketplace add go-brand/postfast-plugin
codex plugin add postfast-social@postfast
```

In the Codex app, open **Plugins**, choose **Postfast** and sign in.

### Claude on the web and desktop

Open **Customize → Plugins**, find **Postfast** and add it, then sign in when Claude asks.

Use one Postfast per app. If you added Postfast earlier as a custom connector (Settings → Connectors), remove it so only the plugin is left. Both point at `https://api.post.fast/mcp`, so you keep the same tools.

## Staying signed in

Sign-in uses OAuth with PKCE, and the access token renews itself in the background. You stay connected while you use Postfast; a connection left unused for 90 days asks you to sign in again. To disconnect an assistant, open **Settings → Security → Connected assistants** in Postfast.

## Help

Write to [hello@post.fast](mailto:hello@post.fast) or read [post.fast/support](https://post.fast/support).

## Privacy

Postfast sees only the workspace you connect. Your assistant never handles your social account passwords or tokens. Read the [privacy policy](https://post.fast/privacy) and [terms](https://post.fast/terms).

## Development

To point the plugin at another deployment, such as a local server:

```sh
node plugins/configure.mjs https://YOUR_POST_FAST_SERVER/mcp
```

It rewrites `mcp.json` (portable format) and `.mcp.json` (Claude Code and Codex). It refuses embedded credentials and plain HTTP to anything but loopback. For a one-off Claude Code session, run `claude --plugin-dir ./plugins/post-fast`. The plugin's source lives in the Postfast monorepo under `plugins/`; [go-brand/postfast-plugin](https://github.com/go-brand/postfast-plugin) is the published copy.

The plugin ships three manifests for one plugin: `.claude-plugin/plugin.json` for Claude, `.codex-plugin/plugin.json` for current Codex, and the portable `plugin.json` (Agent Plugins format). Keep their `version` in step and raise it on every release.

Verified hosts: Claude Code, Claude on the web and desktop, Codex and ChatGPT, including sign-in, read-only tools and the inline editor.
