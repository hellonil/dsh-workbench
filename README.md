# Workbench

English · [简体中文](./README.zh.md)

Workbench is a DeepSeek Harness plugin. Plan must-do and optional work on a daily board, then check off today’s priorities from the DeepSeek Harness sidebar.

![Workbench illustration: a daily board and a matching sidebar checklist](./docs/assets/hero.svg)

## Quick example

![Daily task board in DeepSeek Harness with sample must-do and optional tasks](./docs/assets/screenshots/app-window.webp)

![Task editor showing the title, dates, time, and recurrence](./docs/assets/screenshots/feature-closeup.webp)

1. Select **Workbench** in the left sidebar to open the dated board.
2. Add a task. Open its details to add a next step, acceptance criteria, a blocker, or a progress entry.
3. Use the right-sidebar checklist to add or complete today’s must-do tasks. Both views share the same board.
4. Select **Bot** in the left sidebar, beside Workbench. Set OKRs, review task todos and execution progress, and decide the approval queue.

**Today's tasks** are scoped to the selected date; the **Inbox** is shared across dates and collapsed by default. Sync brings forward unfinished daily tasks only, and Clear only affects the displayed date's daily tasks. Click a task to open the right-side editor and set P1–P4 priority (P3 by default).

To run a task, click its play button, select a workspace, edit the opening message if needed, and confirm. The plugin starts a new session and shows its status on the task. Right-click the row and choose **Open session** to jump there. Ending the session does not mark the task complete.

## Installation

**Workbench has not had its first release yet.** The GitHub repository name for Workbench is [hellonil/dsh-workbench](https://github.com/hellonil/dsh-workbench), and its planned npm package is `@hellonil/dsh-workbench`. That package is not installable yet.

The legacy [`dsh-auto-todo` npm package](https://www.npmjs.com/package/dsh-auto-todo) and [historical GitHub Releases](https://github.com/hellonil/dsh-auto-todo/releases) remain available. To install the legacy build in DSH’s `web` profile:

```sh
dsh plugin --profile web add dsh-auto-todo@0.1.2
```

You can also install a historical Release tarball, such as [v0.1.1](https://github.com/hellonil/dsh-auto-todo/releases/download/v0.1.1/dsh-auto-todo-0.1.1.tgz), by passing its URL to `dsh plugin --profile web add`. Use the version you previously ran if you’re reinstalling for rollback. The legacy package declares support for DeepSeek Harness `0.2.2-rc.5` and `0.2.3-alpha.2`. In DSH Web, enable the legacy bundle under **Plugins** if needed, then refresh.

### Switch from Auto Todo after the first Workbench release

1. **Back up.** Record the installed legacy version and stop editing tasks. On the DSH Host, copy the active profile’s `data/auto-todo/` directory (if present) to a safe location outside the profile. It contains `board.json` and, if used, `preferences.md`. If you use Hindsight for preference memory, back up that bank separately; it is not in this directory.
2. **Disable the legacy bundle.** In DSH Web → **Plugins**, turn off Auto Todo without uninstalling it or deleting its data. Keep only one of the two bundles enabled in the same profile.
3. **Install and verify.** Once the first Workbench release is available, check its DSH requirements and follow its installation instructions for `@hellonil/dsh-workbench`. Use the same `web` profile, enable Workbench, and refresh. Verify that your existing tasks, sidebar checklist, and preference source are present before making changes. If anything is missing, stop and roll back rather than starting with an empty board.
4. **Roll back if needed.** Disable Workbench first. If you need to restore the backup, stop the DSH Host, save a separate copy of the current data (restoring replaces changes made since the backup), and copy the backup to its original location before restarting the Host. Re-enable Auto Todo, or reinstall the exact legacy version if removed, then refresh and check your board.

## Data and compatibility

The board is stored on the DSH Host in `data/auto-todo/board.json`, shared by workspaces in the same profile. New profiles start empty unless an existing browser board is imported. If the Host already has a board, its data takes priority.

The Bot name, OKRs, and approval queue are stored beside the board in `bot.json`. Task todos and execution progress still come from the Workbench board. Tasks whose execution is waiting for confirmation appear on the approvals page and can be queued, then approved or rejected.

New tasks use one JSON response from the configured model for the title, start date (today in Asia/Shanghai by default), and priority, with optional notes, existing tags, due date, and an existing DSH session workspace. A title rewrite requires a note and preserves the original wording. An unspecified workspace uses the default. Model failures do not prevent task creation. Manual classification still only adds tags. Automatic suggestions in JEV mode require an endpoint that supports `chat/completions`.

With preference memory enabled, manual changes to a task’s title, notes, tags, start date, due date, priority, workspace, or completion enter one Host queue after a successful save. The first edit opens a fixed five-minute window. Each window produces one background model request, and batches run in order across workspaces. Pending learning is not replayed after a restart.

In **Settings → Memory**, preference memory is enabled by default and uses Markdown at `data/auto-todo/preferences.md` in the Host profile. You can select Hindsight instead to use the existing AutoToDo bank at http://127.0.0.1:9077. All workspaces in the profile use the selected source. Each source keeps its own distilled rules. Turning memory off stops learning and recall and keeps the stored preferences. New tasks read the selected source before enrichment when memory is enabled. Memory errors do not block ordinary enrichment.

<details>
<summary>Agent tools</summary>

Manually prompted main agents can use `auto_todo_list`, `auto_todo_get`, `auto_todo_create`, `auto_todo_update`, and `auto_todo_set_completion`. New tasks default to the global Inbox. Completion updates require a date for daily tasks; Inbox tasks have one shared completion state.

</details>

## Development and license

Install dependencies with `npm install --no-package-lock`, then run `npm run bundle`. No DSH source checkout is required.

[MIT](./LICENSE).
