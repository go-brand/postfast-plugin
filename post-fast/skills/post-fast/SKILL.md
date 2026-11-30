---
name: post-fast
description: Use when working on social posts, drafts, media, channel previews or publishing schedules through Postfast in Codex or Claude.
---

# Postfast

Use Postfast tools for social account/workspace discovery, drafts and validated changes. Resolve workspace and channel IDs from tool results; do not ask the user to enter internal IDs or platform JSON.

When the user wants to view or edit a post, call get_post to show the inline editor. It is the same post editor as post.fast: channels, formats, captions, media uploads, platform settings, previews, notes, comments, activity and the schedule and publish buttons all work inline and autosave like the website. Editing in it never publishes or schedules; only its own Schedule and Publish buttons do, and the user clicks those themselves. Its actions menu also has Refresh and Open in Postfast.

If the user asks for a larger view, construct `https://post.fast/{post.teamId}/posts/{post.id}` from the returned post and open it beside the conversation using `open_in_codex` when available:

```
placement: right
target:
  type: browser
  url: https://post.fast/{post.teamId}/posts/{post.id}
```

Reuse an existing matching editor tab rather than opening duplicates. Other hosts may use their browser-opening capability or a normal editor link. Do not build a second form or send credentials in URLs. After changing a post through tools, call get_post again so the editor shows the new state.

To see what goes out when (the queue or calendar), call list_schedule: one row per post and time, with its channels. Each channel of a post can go out at its own time: before queueing, call schedule_post with when: "next_slot" and dry_run: true and show the user each channel's time; to move one channel of a scheduled post, call schedule_post with just that channel in channels.

Opening or previewing a draft does not authorize scheduling or publishing. Follow the user's content, channel and timing instructions before those actions. Respect any prohibition on public test posts.

Read-only account, channel and analytics checks do not need an editor tab. Report those results directly. To check how posts and channels turned out, call list_events: it lists what happened in a workspace, oldest first, including failures and channels that need a reconnect that you did not start. Pass the id of the last event you saw as cursor to get only what is new.

When `manage_auto_replies` is listed, Instagram comment-to-DM rules are available: "comment GUIDE and I'll DM you the link". Read `settings` with `get_auto_replies` first (it also lists rules and runs); a channel must be `enabled`, and one showing `permission-required` needs the user to reconnect it with auto-replies in Postfast. Put the links behind `opener.buttonLabel`: Instagram allows one private reply per comment and later messages only after the person taps. To attach a rule to a post being scheduled, create the post, then pass its Instagram variant id as `postVariantId` with `postScope: "post"`; the rule starts when the post publishes. Confirm the keywords, messages and links with the user before creating or enabling a rule, since it messages real people.
