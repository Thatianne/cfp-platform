# Design

## Context

See `proposal.md` for the motivation and `specs/` for the required behavior. The API currently stores `SpeakerDTO` values in a process-local `SpeakersService`; `SpeakersController` handles `POST /speakers`. The Angular app is standalone, already provides `HttpClient` and routing, and currently renders the submission form directly alongside an empty router outlet. The form's palette and component styling are defined as literal CSS values rather than centralized token variables.

## Goals / Non-Goals

**Goals:**

- Add a read endpoint that exposes the existing in-memory submissions without introducing a second store.
- Load and render the complete `SpeakerDTO` list on a routed Angular dashboard, with visible loading, empty, and error states.
- Keep the form as the initial view and provide a styled path from it to the dashboard.
- Match the established form appearance while keeping the dashboard usable on narrow screens.

**Non-Goals:**

- Persist submissions across API restarts or add filtering, editing, or deletion.
- Replace or change the existing `POST /api/speakers` submission contract.
- Introduce a new design-token system or add UI dependencies.

## Decisions

- Add `CfpController` at `/cfp` and inject the existing singleton `SpeakersService`. A `GET` handler returns its registered submissions as `SpeakerDTO[]`; this avoids duplicate in-memory state. The API's existing global `api` prefix makes the public path `/api/cfp`. A service accessor should return the current collection without allowing the dashboard endpoint to mutate it.
- Implement `CfpDashboardComponent` as a standalone routed view. Inject `HttpClient` to request `/api/cfp`, and keep the returned submissions in a `WritableSignal<SpeakerDTO[]>`; use separate signal state for loading and request errors so an error is not represented as an empty result.
- Render the list as a semantic table with a caption and column headers for speaker, e-mail, talk title, and GDE status. Place it in a horizontally scrollable region at small widths rather than changing the tabular information hierarchy.
- Route the empty path to the existing submission form and `dashboard` to the new component. Make the root template render only the router outlet; this prevents the form from remaining visible when the dashboard route is active. The form's navigation control uses `routerLink` and the existing button treatment.
- Reuse the form's current colors, font stack, surface, border, radius, and shadow values in dashboard styles. Since the repository does not currently define shared CSS custom properties for these values, match the established values directly instead of adding a token refactor.

## Risks / Trade-offs

- The new endpoint uses `/api/cfp` while submissions are created at `/api/speakers` → This follows the requested `CfpController` and `/cfp` route; both handlers use the same service instance so the list reflects the created submissions.
- In-memory submissions are lost when the API process restarts → This matches the existing persistence contract; durable storage is out of scope.
- A table may need horizontal scrolling on a narrow viewport → Keep the table semantics and make its containing region responsive and keyboard-accessible.
