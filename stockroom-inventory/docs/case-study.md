# Stockroom / Inventory without the noise

## Context and scope

**Concept:** a responsive dashboard for a fictional retail workspace.  
**Deliverables:** responsive React prototype, design boards, API adapter and optional REST API.  
**Project type:** Self-directed learning project, built with AI assistance. The design is hypothesis-driven, not based on real interviews.

## 1. Problem

Small retail teams may use spreadsheets to monitor products. When stock, price and reorder thresholds sit in a long grid, it can be difficult to identify urgent shortages, find a product or reliably update the right item.

**How might we help a small-store operator identify low-stock products and make updates quickly, without losing context?**

### Target user hypothesis

A store owner or assistant checks inventory before opening, updates quantities after a delivery and wants to know which products must be reordered. This is a hypothetical proto-persona; its assumptions require validation.

### Tasks and requirements

- See inventory health immediately: product count, total units, low/out-of-stock count and value.
- Find a product by name or SKU, even with a growing catalogue.
- Add or update the product and validate inputs before saving.
- See a clear indicator for in-stock, low-stock and out-of-stock states.
- Use the same workflow on a phone without horizontal table scrolling.

## 2. Information architecture and task flow

The main navigation has three views: Inventory, Stock insights and Activity. Inventory is the default because managing products is the central task. Stock insights prioritizes the reorder list. Activity provides recent local changes.

**Core task:** Inventory → filter/search → choose product → edit → validate → save → updated status and confirmation.  
**Add flow:** Inventory → Add product → enter name, SKU, category, stock, price, reorder point → validate → add → updated table and metrics.

The wireframe board in `figma/02-wireframes.svg` shows hierarchy before visual detail. The desktop grid prioritizes scanning; mobile switches to cards with visible stock and price.

## 3. Visual system

- Ink: #20273A; sidebar: #192138; canvas: #F4F6FA; white panels.
- Primary action: #4D48C9; healthy stock: #16734F on #E6F5ED; low stock: #935B08 on #FFF2D9; out of stock: #B9384B on #FCE7E9.
- The interface uses Inter when available and system sans-serif as fallback; spacing uses consistent small increments and 8–12px corner radii.
- Status badges combine written labels with color. Form labels and native modal dialogs support keyboard use. This is a design goal, not a certified accessibility audit.

## 4. Design decisions

| Need | Decision | Why |
|---|---|---|
| Identify shortages fast | Four summary cards and reorder list | Surface urgent items without sorting the whole table. |
| Locate a product | Search + category/status filters | Multiple retrieval paths for incomplete recall. |
| Prevent incorrect entries | SKU uniqueness, non-negative integer stock, validation | Reduce duplicate and invalid records. |
| Protect against mistakes | Delete confirmation and neutral cancel action | Make destructive changes deliberate. |
| Support mobile | Replace wide table with compact cards | Keep core fields and actions visible at smaller widths. |
| Enable learning and reliable demos | Fictional seed data, local demo mode, optional API | Allow recruiters to explore safely, and make the API architecture inspectable. |

## 5. Prototype

- Desktop implementation: `screenshots/dashboard.jpg`
- New product form: `screenshots/add-product.jpg`
- Stock insights: `screenshots/insights.jpg`

Import the SVG frames into Figma to make a visual case study. The implemented React application is the interactive prototype; SVG mockups are static and do not contain native Figma prototype links. Connect the frames in Figma using the instructions in `figma/IMPORT.md`.

## 6. Evaluation and limitations

Technical checks performed: REST API integration test; TypeScript build; desktop browser checks of filtering, search, creating an item, editing stock and status, deletion, opening insights and restoring demo data. Responsive layouts are implemented through CSS media queries; mobile-device usability testing has not been performed.

No interviews or measured usability improvements were conducted. To validate the design, invite 3–5 independent participants who manage products, give them three tasks (find a low-stock item, add a new product, update inventory), and record completion, errors and feedback. Revise the UI based on observed obstacles.

## 7. Iteration from a self-review

| Found | Change |
|---|---|
| Below 1050 px the table becomes cards, so sorting was lost | Added a sort menu |
| "Estimated cost of stock" was calculated from unit price | Relabelled "Stock valued at unit price" |
| The closed mobile menu could still receive keyboard focus | Hidden until opened; Escape closes it |
