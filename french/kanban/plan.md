# Shared Kanban for local agents

## Goal

Build a public, mobile-friendly board at `https://stmiller.me/kanban/` for creating and ordering development tasks for this repository. The existing French app stays at `/french/`.

GitHub Issues hold each ticket's title and description. A GitHub Project linked to this repository keeps tickets in a shared manual order. The board is a view and control surface over those same records, not a second local-only queue. Local agents use the GitHub CLI (`gh`) to inspect and update issues and project order.

The board does not start agents. When the user asks an agent to take work, the agent claims the top Ready ticket and implements it. This avoids background agent dispatch and keeps the user in control of when work begins.

## Decisions

- Public repository and public tickets are acceptable.
- Creating a ticket requires only a title and description.
- New tickets start at the bottom of **Ready**. Issues created directly on GitHub also appear on the board and start Ready.
- The columns are **To do**, **Ready**, **In progress**, **Blocked**, **Review**, and **Done**. The first column may also be labeled Backlog if that fits better in the UI.
- Dragging a card changes its workflow status and its position in the destination column. The user can also change status from the GitHub Issue page; the board reflects that change.
- Moving a ticket into To do puts it at the bottom. Moving a ticket from Blocked back to In progress puts it at the top.
- Closing an issue moves it to Done. Agents do not merge pull requests; the user reviews and merges.
- At most three issues may be In progress concurrently.
- When asked to take the next task, an agent selects the top Ready issue, claims it, and implements it unless it becomes unsure. If unsure, it stops, moves the issue to Blocked, and asks the user. Once the user replies, it resumes at the top of In progress.
- Up to three agents may work in parallel, each on a different issue and branch.
- Sign-in should be a simple, persistent GitHub session on each device. A one-time GitHub App setup is acceptable. Grant only the issue and project permissions needed for this repository and board.

## Staged implementation

### Stage 1 — Verify GitHub integration and access

- Confirm the repository's GitHub Project ownership and choose or create the project used for the board.
- Prototype the least-privilege GitHub App permissions needed to read issues, create/update issues, link issues to the project, and update project item positions.
- Confirm a browser-friendly sign-in flow can persist and refresh a session without a backend. Keep credentials out of source, query strings, logs, and shared storage.
- Decide how issues opened directly on GitHub are added to the Project and assigned the Ready status.
- Record the one-time app setup and local `gh` prerequisites.

**Exit criteria:** a signed-in test client can list issues, create an issue, link it to the Project, update its status, and move its Project position; an unauthenticated visitor cannot mutate the board.

### Stage 2 — Define the shared ticket and ordering model

- Use GitHub Issue title and description as the ticket content. The create form contains only those two fields.
- Represent workflow status with a single issue status label so status edits on the GitHub Issue page are reflected on the board:
  - `kanban:todo`
  - `kanban:ready`
  - `kanban:in-progress`
  - `kanban:blocked`
  - `kanban:review`
  - Closed issue = Done
- Use the linked GitHub Project's item position to persist priority/order across devices. Define how items are placed at the top or bottom when their status changes.
- Ensure direct issue creation also adds the issue to the Project and applies Ready, including issues created from GitHub's normal issue form.
- Define a claim operation that avoids two agents taking the same Ready issue and enforces the three-issue In progress limit, including simultaneous claims.

**Exit criteria:** the rules are documented and can be applied consistently from the board, GitHub's issue interface, and local agents.

### Stage 3 — Build the hosted board

- Add a dedicated `/kanban/` web entry that works on desktop and phone and links back to `/french/`.
- Read issue status from the Issue labels and card ordering from the linked Project.
- Render the six columns and issue cards with title, issue number, labels, and links to the GitHub Issue.
- Add a create-ticket dialog with required title and description fields.
- Support drag-and-drop between and within columns. Persist status to the issue and position to the Project; show pending, success, and recoverable failure states.
- Support status edits made on GitHub and refresh/poll so other devices see changes without creating duplicate records.
- Keep access tokens on the signed-in device and handle sign-out, expired sessions, rate limits, network errors, and permission errors clearly.

**Exit criteria:** create a ticket on a phone and see it on another device; reorder cards and see the same order on both; status changes from either interface stay in sync.

### Stage 4 — Add the local-agent workflow

- Add repository agent instructions pointing to this plan and describing how to take the next Ready issue with `gh`.
- On an explicit request to take the next task, list Ready issues in Project order and claim the top one, unless three issues are already In progress.
- Move a claimed issue to In progress before editing. Work in an isolated branch/worktree and reference the issue in the pull request.
- On uncertainty, stop, move the issue to Blocked, and ask the user a focused question. After the user replies, resume at the top of In progress.
- Move work to Review when the PR is ready. Leave merging and closing to the user; merging closes the issue and moves it to Done.
- Never auto-start an agent just because a ticket is created or moved to Ready.

**Exit criteria:** an agent can claim the correct top issue, concurrent agents do not exceed three active tasks or duplicate a claim, and issue status remains accurate through PR review and merge.

### Stage 5 — Publish at the domain root

- Update the GitHub Pages artifact to include `/kanban/` while preserving the existing `/french/` app and custom-domain configuration.
- Add a public-issue workflow for issues created outside the board: initialize the status and add the issue to the linked Project using a narrowly scoped GitHub App credential.
- Document required repository secrets and the one-time GitHub App setup without committing credentials.
- Confirm the board route and issue links resolve under `stmiller.me/kanban/` on desktop and mobile.

**Exit criteria:** Pages deployment serves both `/kanban/` and `/french/`; direct GitHub issue creation and board creation converge on the same issue and Project card.

### Stage 6 — Verify end-to-end behavior

- Check issue creation and initial Ready-at-bottom ordering.
- Check drag-and-drop status and order, including To do at bottom and Blocked-to-In progress at top.
- Change status directly on GitHub and confirm the board updates.
- Check top-of-Ready selection, claim conflicts, and the three-in-progress cap.
- Check the Blocked → user guidance → In progress flow and Review → user merge → Done flow.
- Test login persistence, sign-out, expired/revoked access, offline/network errors, and mobile layout.
- Run the repository's existing type-check, unit suite, browser checks, and production build before publishing.

## Not in scope

- Automatically starting or scheduling agents when an issue is created or marked Ready.
- Letting agents merge pull requests or deploy the site.
- Storing a separate local copy of tickets as the source of truth.
- Private tickets; this board and its issue descriptions are public with the repository.
