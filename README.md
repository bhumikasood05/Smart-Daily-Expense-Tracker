# Smart Daily Expense Tracker

A clean, responsive, local-first web application for tracking daily expenses by **amount**, **category**, **date**, and optional **note**. Built with pure **HTML5**, **CSS3**, and **Vanilla JavaScript** — zero frameworks, no backend, and no login required.

---

## Key Features

- **Add Expenses with Validation:** Enter amount (`₹`), category (`Food`, `Travel`, `Study`, `Shopping`, `Bills`, `Health`, `Other`), date, and optional note with inline error messages.
- **Instant Totals & Entry Count:** Summary card updates automatically as expenses are added, filtered, or deleted.
- **Category Breakdown:** Visual horizontal bars showing each category's share and total spending.
- **Category Filter & Delete:** Filter the history list by category, remove individual entries, or clear all data with confirmation.
- **Browser Persistence (`localStorage`):** Entries stay saved across refreshes privately in your browser.
- **XSS-Safe DOM Rendering:** Uses `document.createElement()` and `textContent` rather than `innerHTML`.
- **Responsive Layout:** Adapts cleanly across desktop, tablet, and mobile screens.

## Tech Stack

- Semantic HTML5
- CSS3 (custom properties, CSS Grid, Flexbox, media queries)
- Vanilla JavaScript (ES6+, `localStorage`)

## Project Structure

```text
Smart-Daily-Expense-Tracker/
├── index.html   # Page markup and accessible form/history structure
├── style.css    # Responsive sage/editorial personal-finance styling
├── script.js    # Expense state, validation, breakdown, filtering & localStorage
├── .gitignore
├── LICENSE
└── README.md
```

## Run Locally

No installation or build step is required.

```bash
git clone https://github.com/bhumikasood05/Smart-Daily-Expense-Tracker.git
cd Smart-Daily-Expense-Tracker
```

Open `index.html` directly in your browser (or serve it with `python -m http.server 8000`).

## Limitations & Future Improvements

- Data is stored per-browser in `localStorage` and does not sync across devices.
- Future additions could include monthly budget limits, CSV export, and date-range filtering.

## License

MIT License — see [LICENSE](LICENSE).
