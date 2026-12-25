# Postfast plugin for Claude and Codex

Draft, preview, schedule and publish social posts from Claude and Codex with [Postfast](https://post.fast). Nothing is scheduled or published until you approve the exact channels, content and time.

## Install

Claude Code:

```sh
claude plugin marketplace add go-brand/postfast-plugin
claude plugin install postfast-social@postfast
```

Codex:

```sh
codex plugin marketplace add go-brand/postfast-plugin
codex plugin add postfast-social@postfast
```

Gemini CLI:

```sh
gemini extensions install https://github.com/go-brand/postfast-plugin
```

Then run `/mcp auth postfast` inside Gemini CLI.

In Claude Code and Codex, sign in to Postfast when your assistant asks and choose a workspace. See [the plugin's README](post-fast/README.md) for what you can ask, staying signed in and privacy.

Help: [hello@post.fast](mailto:hello@post.fast) · [post.fast/support](https://post.fast/support)

This repository is published from the Postfast monorepo; open issues here or write to us.
