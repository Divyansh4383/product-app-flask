# Inventory Manager — React + Flask + SQLite

A full-stack CRUD app for managing product inventory:

- **Frontend:** React (Vite)
- **Backend:** Flask REST API
- **Database:** SQLite (SQL)

Features: **Create, Read, Update, Delete**, **Pagination**, **Search**, **Sort**, **Filter**, and a clean responsive UI.

```
product-app/
├── backend/            # Flask REST API
│   ├── app.py            # app entry point, DB setup, seed data
│   ├── models.py          # SQLAlchemy Product model
│   ├── routes.py           # API endpoints (CRUD + search/sort/filter/pagination)
│   ├── requirements.txt
│   └── instance/database.db  # SQLite DB (auto-created on first run)
│
└── frontend/            # React (Vite) app
    ├── src/
    │   ├── App.jsx           # main component, holds all state
    │   ├── api.js             # fetch helpers for calling the Flask API
    │   └── components/
    │       ├── SearchFilterBar.jsx
    │       ├── ProductTable.jsx
    │       ├── Pagination.jsx
    │       ├── ProductForm.jsx     # add/edit modal
    │       └── ProductView.jsx     # view-details modal
    ├── index.html
    └── package.json
```

---

## Prerequisites

- **Python 3.9+**
- **Node.js 18+** and npm
- VS Code (recommended, with the Python and ES7+ React extensions)

---

## How to Start the Project

You run **two servers** at the same time: the Flask API (port 5000) and the
React dev server (port 5173). Open **two terminals** in VS Code
(`` Ctrl+` `` then click the `+` to split).

### Terminal 1 — Backend (Flask API)

```bash
cd backend
python -m venv venv

# activate the virtual environment:
source venv/bin/activate       # macOS / Linux
venv\Scripts\activate          # Windows

pip install -r requirements.txt
python app.py
```

The API will start at **http://127.0.0.1:5000**. On first run it automatically
creates the SQLite database (`instance/database.db`) and seeds it with 12
sample products.

### Terminal 2 — Frontend (React)

```bash
cd frontend
npm install
npm run dev
```

The app will start at **http://127.0.0.1:5173** — open that URL in your
browser. The React app talks to the Flask API at `http://127.0.0.1:5000/api`
(configured in `frontend/src/api.js`).

### That's it
With both servers running, go to **http://127.0.0.1:5173**, and you should
see the product list with search, filter, sort, and pagination all working.

---

## Using the App

- **Search:** type in the search box — filters by product name as you type.
- **Filter:** pick a category from the dropdown.
- **Sort:** click any column header; click again to reverse the order.
- **Paginate:** use the Prev/Next/page-number buttons at the bottom.
- **Add:** click "+ Add Product", fill the form, click Save.
- **Edit / View / Delete:** use the icons (✏️ / 👁 / 🗑️) in each row.

To reset the sample data, stop the backend, delete
`backend/instance/database.db`, and start the backend again.

---
