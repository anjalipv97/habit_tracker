# Figma alignment – Habitt

Reference: the nine original user-supplied exports, 393 × 852 pixels. The revised mobile layouts are constrained to a 393-point width and scale proportionately on smaller viewports, with scrolling for longer content. Colors were sampled directly from the supplied PNGs. They include white #FFFFFF, gray #D9D9D9, purple #8B5CF6, lavender #B18AF5, accent #A476F3, pale pink #F6EDED and favorites background #FFFBEB.

| Original frame | Implemented route | Alignment |
|---|---|---|
| Login | src/app/login.tsx | White, mono heading, circular H mark, grey flat inputs, purple flat button and register link |
| Register | src/app/signup.tsx | Original left-aligned heading and stacked rectangular inputs, register button |
| Home | src/app/index.tsx | Wordmark, greeting, progress card, square checkboxes, pink list, purple add button, bottom navigation |
| Details | src/app/detail.tsx | Back link, habit title, goal card, progress, completion, notes, reminder and delete button |
| Favourites | src/app/favorites.tsx | Cream panel, white outlined favorite rows, heart controls and navigation |
| Settings Menu | src/app/settings-menu.tsx | Pink panel, outlined menu and logout |
| Settings | src/app/settings.tsx | Outlined rows for notifications, theme, language, daily reminders and privacy |
| Notifications | src/app/notifications.tsx | Compact four-row switch design with time control |
| External API Integration | src/app/api.tsx | Original quote panel, purple refresh button, bottom navigation |

Intentional functional differences:
- Progress is actual saved completion. The reference's 25% home display and 2/8 water count are illustrative examples, not hardcoded. A habit is binary complete/incomplete in the current data model, so detail progress shows 0/1 or 1/1 daily goal.
- A small menu button on Home is necessary to reach the settings menu. A detail heart sets favorites, and a Save action saves notes. The reminder card opens existing habit editing.
- A link below the settings menu opens Daily Inspiration. Notification apply/test controls and time editing remain usable.
- The reference says ZenQuotes API. The existing implementation really uses DummyJSON; the runtime label accurately identifies the live endpoint. No false data or source is displayed.
- The dark theme and Malayalam controls remain available; the supplied images are English light-theme references. User-entered content is never automatically translated.
- A registration-to-login link and local-account disclosure are retained. Other screens without Figma references (profile, privacy, add/edit habit) retain functional layouts with the shared palette.
- Exact source font families were not exported; generic sans and monospace are approximations. The supplied PNG screenshots are reference designs, not evidence of UI runtime execution.

Verification executed: all 16 existing pure domain tests passed after applying the patch to a temporary project copy. Relative imports resolve. Domain, registration, account storage and notification scheduling code are unchanged. Full Metro/TypeScript compile, native execution and visual screenshot comparison remain pending in the owner's Windows environment; no pixel-perfect/runtime claim is made.
