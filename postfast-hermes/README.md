# Postfast Social for Hermes Agent

Draft, schedule and publish social posts from [Hermes Agent](https://hermesagent.com) with [Postfast](https://post.fast). Postfast holds your connected social accounts, checks each network's rules, and publishes at the time you choose.

You need a Postfast account at [post.fast](https://post.fast); every plan starts with a 7-day free trial.

## Install

```sh
hermes plugins install go-brand/postfast-plugin/postfast-hermes --enable
hermes mcp login postfast
```

The second command opens Postfast's sign-in in your browser, where you choose the workspace Hermes may use. Then start a new Hermes session.

To choose which tools Hermes may use, run `hermes tools` and open **Configure MCP server tools**. Turn off `schedule_post`, `repeat_post` and `publish_post` to keep Hermes to drafts.

## What you can ask

- "Which social accounts are connected to Postfast?"
- "Draft a LinkedIn post about what we shipped this week."
- "Put it in the next open slot."
- "Did yesterday's posts go out?"

## Before anything runs

The plugin marks Postfast as `untrusted`, so Hermes asks you before each Postfast tool call: once, for the session, or always. Where nobody can answer, such as a cron job, Hermes refuses the call.

## What the tools can do

Every call goes to Postfast's server at `api.post.fast` and acts on the workspace you choose at sign-in. The server provides the tool list, so it can change without an update to this plugin. In that workspace, the tools can:

- **Publish:** put posts on your connected social accounts right away, schedule them, repeat them, move them or take them off the schedule.
- **Send:** where auto-replies are available, set up rules that send private Instagram messages to people who comment. They can also ask teammates to review a post, comment on posts, and send a problem report to the Postfast team.
- **Change:** write and edit posts and notes, upload media, approve a post when you are its reviewer, and manage reviewers, collaborators, campaigns, tags, channel groups and posting goals.
- **Delete:** remove posts, comments, campaigns, tags and channel groups in Postfast.
- **Connect:** start adding a social account. You approve it yourself on that network's page.

They can't make payments or change who belongs to your workspace.

This plugin is configuration and one skill. It runs no code, reads no files, stores no credentials and sends no telemetry. Hermes stores the sign-in. To disconnect, open **Settings → Security → Connected assistants** in Postfast.

## Help

Write to [hello@post.fast](mailto:hello@post.fast) or read [post.fast/support](https://post.fast/support). [Privacy policy](https://post.fast/privacy) · [Terms](https://post.fast/terms)
