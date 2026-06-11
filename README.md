# Canvas Assignment Sync — Super Productivity plugin

Pulls your upcoming **Canvas** assignments into **Super Productivity** as scheduled
tasks, one project per course. Click a button, get your homework on your task list with
due dates.

## What it does

- Adds a **Canvas** button to the header and side panel. Click it to open the panel.
- Enter your Canvas URL + access token once, then hit **Sync now**.
- Fetches assignments from each of your active courses (configurable filters below).
- Creates one Super Productivity **project per course** and adds each assignment as a
  task **scheduled on its due date/time** (or unscheduled, if it has no due date).
- Re-running is safe: already-imported assignments are tracked and updated (e.g. if a
  due date changes), not duplicated. If you delete a task in SP, the next sync re-adds it.

## No duplicates — how it works

Each assignment is identified by its **Canvas assignment id**, and dedup uses two
independent layers so a re-sync never creates a second copy:

1. A saved map (`canvasId → task id`) in the plugin's data updates existing tasks
   instead of recreating them.
2. Every imported task also carries a hidden marker in its notes
   (`[canvas-sync:<id>]`). On each sync the plugin scans your **active and archived**
   tasks for these markers — so even if the saved map is lost (reinstall, cleared data,
   sync glitch), it still recognises tasks you already have and won't duplicate them.

Consequences:

- Assignments you **completed and archived** stay gone — they're detected in the archive
  and reported as `archived` (skipped), never re-added.
- **Don't delete the marker line** from a task's notes if you want dedup to keep working
  for that task. (You can edit the rest of the notes freely.)
- If you genuinely want a fresh import, delete the tasks and they'll come back on the
  next sync.

## Requirements

> [!IMPORTANT]
> **Desktop app only.** Canvas requires an authenticated request that browsers block via
> CORS. The plugin uses Super Productivity's Node execution (`executeNodeScript`), which
> only exists in the **desktop (Electron)** app. The web/PWA version cannot sync.
> Super Productivity **v13+**.

## Install

1. Download/clone this folder (must contain `manifest.json`, `index.html`, `plugin.js`,
   `icon.svg`).
2. In Super Productivity: **Settings → Plugins → Load Plugin from Folder** and select
   this folder. (Or zip the folder's contents and use "Load from file".)
3. Enable the plugin. The first sync will prompt you to **allow Node execution** — accept it.

## Get a Canvas access token

1. In Canvas, go to **Account → Settings**.
2. Scroll to **Approved Integrations** → **+ New Access Token**.
3. Give it a purpose (e.g. "Super Productivity"), optionally an expiry, and **Generate**.
4. Copy the token immediately (Canvas only shows it once).

## Use

1. Click the **Canvas** button (header or side panel) to open the panel.
2. Fill in your **Canvas URL** (e.g. `https://yourschool.instructure.com`) and **access
   token**, then set the options below.
3. **Save settings**, then **Sync now**. A summary lists what was imported / updated /
   skipped.

## Options

| Option | What it does |
| --- | --- |
| **Which assignments** | `Only with a due date` (default), `Only without a due date`, or `All`. No-due-date assignments are added unscheduled. |
| **Only courses in session** | Skip courses whose term/start–end dates don't bracket today (on by default). Keeps old/future classes out and makes sync much faster. Ignored when you've explicitly picked courses below. |
| **Days ahead** | For dated assignments, only import those due within this many days (default 60). |
| **Default time estimate** | Optional minutes pre-filled on each task. Blank = none. |
| **Include overdue** | Also import dated assignments already past due (off by default). |
| **Skip submitted** | Don't import assignments you've already turned in (on by default). |
| **Schedule at exact due time** | On = task is scheduled at the due time (with reminder). Off = whole-day due date, no reminder. |
| **Tag with "Canvas"** | Add a shared `Canvas` tag to every imported task so you can filter across all course projects. |

> The plugin pulls from each active course's **assignments** list, so it covers graded
> quizzes and graded discussions too. Ungraded practice quizzes aren't included.

### Picking specific courses

Under **Courses**, click **Refresh courses** to load your class list, then check the ones
you want to sync (use the **All / None / In-session** shortcuts to set them quickly).
Courses not currently in session are labelled. Your picks are saved.

- If you've checked one or more courses, sync imports **only those**.
- If you check none, the **Only courses in session** option decides instead.

## Notes & trade-offs

- **Token storage:** the token is saved via `persistDataSynced`, the same mechanism SP
  uses for plugin data. If you have SP sync enabled, it syncs across your devices — the
  same trust model as the rest of your SP data. To keep it local-only instead, this can
  be switched to `localStorage`; ask and it's a small change.
- **What counts as an assignment:** entries from each active course's gradebook
  assignment list (this includes graded quizzes and graded discussions). What gets
  imported is then narrowed by the options above (due-date mode, window, submitted, etc.).
- **Projects:** matched to existing same-named projects when possible; otherwise created.
  Renaming a course in Canvas will create a new project on next sync.

## Files

| File            | Purpose                                                            |
| --------------- | ----------------------------------------------------------------- |
| `manifest.json` | Plugin metadata, permissions (`nodeExecution`, task/project ops). |
| `index.html`    | Settings + sync UI and all Canvas/sync logic.                     |
| `plugin.js`     | Registers the header/side-panel buttons that open the panel.      |
| `icon.svg`      | Plugin icon.                                                      |

## Troubleshooting

- **"Syncing requires the desktop app"** — you're on web/PWA; open the desktop app.
- **HTTP 401 / request failed** — token is wrong/expired, or the Canvas URL is off (it
  should be the base address, no trailing path).
- **0 imported** — no due-dated assignments in your window; try a larger "days ahead".
- Open DevTools (**F12** / Ctrl+Shift+I) → Console for detailed errors.
