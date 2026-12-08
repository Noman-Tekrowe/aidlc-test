# Architecture Decision Records

## ADR-001: Keep task rules and persistence behind the view

**Context.** FR1 through FR6 define a small browser-local list with several mutation paths. NFR2 requires deliberate recovery from load and save failures. NFR3 and NFR4 constrain where task data and logic run.

**Decision.** TaskList is the single owner of Task and updates state synchronously in response to view actions. BrowserTaskStorage isolates snapshot decoding and persistence. TaskTrackerView owns presentation and transient inputs.

**Consequences.** Task and storage behavior can be exercised independently. The view must handle loading, available and unsaved states explicitly. Task text stays browser-local and is rendered as text.

**Alternatives Rejected.** An all-in-one view would couple browser storage, state changes and presentation in the same tests. A remote API would require a running service and send task data outside the browser.

## ADR-002: Preserve stored data after a load error

**Context.** An unreadable record may contain recoverable data, and a read error leaves the app unable to determine what a subsequent write would replace.

**Decision.** After a load error, disable persistence for the session and retain new edits in memory with an unsaved-state message. A missing record is a normal empty list. After a successful load, track failed writes and retry saving through subsequent user actions.

**Consequences.** The first edit after a load failure cannot silently erase a stored record. Edits made in that condition last for the current session. The normal path still preserves successful writes after reload.

**Alternatives Rejected.** Initializing a new persistent list on the first edit can overwrite unreadable data. Blocking all edits prevents someone from using the tracker temporarily when storage is unavailable.

## ADR-003: Edit tasks inline

**Context.** FR3 requires edits and NFR1 requires a usable mobile layout. The user chose inline editing and wants to keep the current filter visible.

**Decision.** Replace the chosen row with a labelled inline editor. A draft becomes a task change only when saved successfully. Use stable task IDs and restore focus after Save or Cancel.

**Consequences.** The filter and surrounding task list remain visible. The row expands on mobile, so field and button layout must reflow.

**Alternatives Rejected.** A separate screen would devote more space to the form at the cost of navigation for a two-field edit. A modal would preserve visual context but add focus trapping and mobile keyboard handling.
