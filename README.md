# CCC Marketplace (demo website)

A static mock website for CCC (Content Creators' Community): creator roster behind a subscription lock, campaign management, and an AI marketing consultant chat.

No build step or server is needed. It is plain HTML, CSS and JavaScript.

## Deploy on GitHub Pages

1. Create a new repository on GitHub (for example `ccc-marketplace`), set to Public.
2. Unzip this folder, then upload the **contents** of the folder (not the zip itself) to the repository root, so `index.html` sits at the top level.
   - On GitHub: **Add file > Upload files**, drag everything in, then **Commit changes**.
3. Go to **Settings > Pages**.
4. Under **Build and deployment**, set **Source** to `Deploy from a branch`, pick branch `main` and folder `/ (root)`, then **Save**.
5. After a minute or two your site is live at `https://<your-username>.github.io/<repo-name>/`.

## Pages

| File | What it is |
|---|---|
| `index.html` | Home: hero, blurred and locked roster preview, plans, FAQ, contact |
| `plans.html` | Three subscription plans with comparison table |
| `roster.html` | Full creator roster with search and filters (unlocks after subscribing) |
| `creator.html` | Creator profile and booking request form |
| `campaign-management.html` | Campaign management services, packages, sample report, brief form |
| `ai-consultant.html` | AI chat interface with regional suggestions (1 free chat, then paywall) |
| `dashboard.html` | Plan, remaining bookings, booking and campaign requests |

## How the demo behaves

- Clicking **Subscribe Now** activates a plan instantly (no payment) and unlocks the roster.
- **Book Now** on a creator sends a demo request and uses one booking from the plan.
- Data is saved in your browser only (localStorage). Use **Reset demo** in the footer to start over.
- All creators, rates and AI responses are sample data.

## Editing content

- Creators: `js/creators.js`
- Plans and AI sample answers: `js/content.js`
- Colours and styling: `css/styles.css` (brand colours are CSS variables at the top)
