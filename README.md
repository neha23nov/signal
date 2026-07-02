# Signal — Creator Scouting

A reworked version of the Wobb frontend assignment: a search tool for finding and shortlisting creators across Instagram, YouTube, and TikTok.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:5173. `npm run build` produces a production build; `npm run lint` runs ESLint.

## What changed

### Bug fixes
- **Broken install** — `react-beautiful-dnd` was listed as a dependency but unused anywhere in the code, and its peer-dependency range doesn't support React 19, so `npm install` failed outright. Removed it.
- **Case-sensitive username search** — `filterProfiles` lowercased the query for full-name matching but not for username matching, so searching "MrBeast" wouldn't match `mrbeast`. Both fields now compare lowercased, trimmed strings.
- **Wrong engagement rate math** — the profile detail page multiplied `engagement_rate` by `10000` instead of `100`, showing numbers 100x too large and inconsistent with the search results (which used the correct `formatEngagementRate` helper). Both views now share one formatter.
- **Mislabeled stat** — the "Engagements" card on the profile page was rendering the engagement *rate* a second time instead of the raw `engagements` count. Fixed to show the actual count.
- **Unsafe external link** — `target="_blank"` on the "View on platform" link had no `rel="noopener noreferrer"`, a reverse-tabnabbing risk. Added.
- **Dead code** — removed an unused `SearchBar` component that duplicated (and diverged from) the real search input in `PlatformFilter`.

### Replaced React Context with Zustand
The starter didn't yet have shared list-selection state wired up (the "Add to List" buttons were disabled placeholders), so there was no Context to literally swap out. I implemented the required state as a Zustand store from the start (`src/store/listStore.ts`), using `zustand/middleware`'s `persist` for localStorage-backed persistence, plus a small second store (`src/store/uiStore.ts`) for the shortlist drawer's open/closed state — kept separate so drawer UI state doesn't trigger re-renders in components that only care about list contents.

### "Select Profile & Add to List" feature
- `AddToListButton` toggles a profile in/out of the shortlist from both the search card (icon variant) and the profile detail page (labeled variant).
- Duplicate entries are prevented by keying items as `` `${platform}:${user_id}` ``, so the same person found on two platforms is tracked separately but the same person added twice from search is a no-op.
- The shortlist lives in a slide-over drawer (`ListDrawer`), reachable from the header badge, with per-item removal and a "Clear shortlist" action.
- Persisted via `zustand/middleware/persist` → `localStorage`, so it survives a refresh.

### UI/UX redesign
Redesigned as a dark, data-forward "scouting" tool rather than a generic light-mode dashboard: a coral signal accent used only for verified marks and active/saved states, Space Grotesk for display type, Inter for body copy, and JetBrains Mono with tabular figures for every stat (followers, engagement rate) so numbers read like a consistent ticker rather than ad-hoc formatting. Responsive grid (1/2/3 columns), visible focus rings, `aria-pressed`/`aria-label` on interactive controls, keyboard-operable profile cards, skeleton loading states instead of a bare "Loading…" string, and an avatar fallback (initials) for the many external profile-picture URLs that 404.

### Code quality / structure
Reorganized into a feature-oriented layout:
```
src/
  components/ui/       reusable primitives (Button, Avatar, Skeleton, EmptyState, VerifiedBadge)
  components/layout/   AppShell, Header
  features/search/     PlatformTabs, SearchInput, ProfileCard, ProfileGrid
  features/profile/    StatCard
  features/list/       AddToListButton, ListDrawer
  store/                listStore (Zustand+persist), uiStore
  pages/                thin route-level compositions
  hooks/                useDebouncedValue
  utils/                dataHelpers, formatters, profileLoader
  types/
```
Pages are now thin compositions of feature components rather than owning all the markup and formatting logic themselves.

### Performance
- Search input is debounced (200ms) before filtering runs, so large lists aren't re-filtered on every keystroke.
- `extractProfiles`/`filterProfiles` results are memoized with `useMemo`, keyed on platform and the debounced query.
- `ProfileCard` is wrapped in `React.memo`.
- Routes are code-split with `React.lazy`/`Suspense`; each profile's detail JSON is already loaded lazily per-profile via `import.meta.glob`, confirmed in the production build output (separate chunk per profile).
- Images use `loading="lazy"` and fall back to a lightweight initials avatar on error instead of a broken-image icon.

## Libraries added
- **zustand** — required state-management replacement; also used for the drawer UI state.
- **lucide-react** — icon set (verified badge, platform icons, bookmark/trash/etc.) instead of hand-rolled inline SVGs.
- **clsx** — conditional className composition.

Kept deliberately lean otherwise — no animation library, form library, or data-fetching library, since the data is static local JSON and interactions are simple enough for plain CSS transitions and React state.

## Assumptions
- "Add to List" means a single, unnamed shortlist (not multiple named lists) — the brief describes one list with add/remove/duplicate-prevention/persistence, which is what's implemented.
- `platform` isn't present in `UserProfileSummary`, so the shortlist stores it alongside each entry (passed in at add-time from whichever screen the user added from) rather than assuming it's derivable from the profile data.
- Analytics-style click logging (`onProfileClick`) was preserved as a no-op console log rather than removed, since it's a plausible hook for future instrumentation, not obviously a bug.

## Trade-offs
- No test suite was added given the timeline — see "Remaining improvements."
- The shortlist drawer is a single global overlay rather than a route (`/shortlist`), which felt right for a "keep browsing while you shortlist" workflow, but it's a straightforward extraction into a page if a shareable/bookmarkable shortlist URL is wanted later.
- Search is client-side only over the static sample JSON; there's no pagination or virtualization, which is fine at the current dataset size but would need addressing before scaling to a real API-backed dataset.

## Remaining improvements
- Unit tests for `filterProfiles`, the list store's dedup logic, and the formatters would be the highest-value next addition.
- Virtualizing the profile grid if the dataset grows significantly.
- A "compare" view for shortlisted profiles.
- Server-side/API-backed search instead of bundled JSON.
