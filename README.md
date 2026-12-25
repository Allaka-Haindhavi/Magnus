# Magnus — JALA Technologies Website Recreation

A complete full-stack recreation of the **JALA Technologies Magnus** web application (`https://magnus.jalatechnologies.com/`), preserving its classic AdminLTE `skin-blue` layout, dark charcoal sidebar, blue tabs and controls, and interactive modules with persistent MySQL storage.

---

## Project Overview

This application provides a realistic QA automation and full-stack training dashboard with an Employee Management CRUD system, persistent image upload/download gallery, and all eleven interactive practice modules under **More** (`Multiple Tabs`, `Menu`, `Autocomplete`, `Collapsible Content`, `Images`, `Slider`, `Tooltips`, `Popups`, `Links`, `CSS Properties`, and `iFrames`). Guest users can explore every module immediately without mandatory registration or login.

---

## Features

- **Dashboard Layout (`skin-blue`)**
  - Fixed blue header with **Magnus** branding, collapsible sidebar toggle, and **Logout** confirmation overlay (no login wall).
  - Dark charcoal sidebar with **Guest User** profile (`User` role + avatar), scrollable navigation, active state highlighting, and expandable/collapsible **Employee** and **More** menus.
  - **Settings** appears in the sidebar with no submenu or additional pages, matching the reference application.
  - Responsive design for desktop, tablet, and mobile viewports with pinned footer: `Copyright © 2026 JALA Technologies. All rights reserved.`
- **Home & Multiple Tabs**
  - Three interactive tabs (`Plan to Succeed`, `UnLearning`, `Ways of Unlearning`) with client-side switching.
- **Employee Management (MySQL-backed CRUD)**
  - **Create / Edit**: Validated form for First Name, Last Name, Email, Mobile Number, Date of Birth (real calendar date validation), Gender, Address, dependent Country/City dropdowns, **Other City** manual entry toggle, Skills checkboxes (`AWS`, `DevOps`, `Full Stack Developer`, `Middleware`, `QA-Automation`, `WebServices`), Save, Reset, and Cancel actions.
  - **Search**: Search by employee name (including full name) and mobile number, column sorting (ASC/DESC), pagination (10 per page), View details modal, Edit navigation, Delete confirmation modal, and Add Employee shortcut.
- **More Interactive Modules**
  - **Menu**: `Single Menus` (`Testing`, `Java`, `.Net`, `Data Base`) and hierarchical `Sub Menus` with right-side selection message.
  - **Autocomplete**: `Single Values` and `Multiple Values` (removable tag pills + Up/Down/Enter/Escape/Backspace keyboard support).
  - **Collapsible Content**: `Single Collapse` (one panel open at a time) and `Multiple Collapse` (multiple panels open simultaneously) with smooth animated `+`/`-` accordions.
  - **Images**: Persistent upload (JPG/JPEG/PNG/GIF/WebP, max 5 MB) with custom name, responsive preview grid, download endpoint, and delete with confirmation modal.
  - **Slider**: Interactive horizontal range slider (`0`–`10`, default `5`) with mouse drag and keyboard arrow controls.
  - **Tooltips**: Top, Bottom, Left, and Right hover/focus tooltips on buttons, links, icons, and input fields, plus the click-reactive Magnus tooltip button.
  - **Popups**: Three-column grid with `Popup One`, `Popup Two`, `Popup Three`, `Popup Duplicate`, `Duplicate Tab`, `In Window Popup` modal, `Alert Box`, `Confirm Box`, and `Prompt Box`, with graceful popup-blocker handling.
  - **Links**: `Working Links`, `Broken Links` (real HTTP 404 endpoints), `Image Links` (Google, LinkedIn, JALA Technologies SVG badges), and HTTP `Status Codes` (`200`, `301`, `404`, `500`).
  - **CSS Properties**: `Links`, `Labels`, `Buttons`, dismissible `Alerts`, and `Progress Bars` (including multi-color segmented bar).
  - **iFrames**: Centered `Frame One`, `Frame Two` (embedded Magnus dashboard), and `Frame Three` with independent scrolling and no cross-origin frame blocking.

---

## Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 18, Vite 6, React Router 7, Bootstrap 5, custom AdminLTE-style CSS, Lucide Icons |
| **Backend** | Node.js, Express 4, Multer (file uploads), CORS, dotenv |
| **Database** | MySQL 8.x / MariaDB 10.6+ (`mysql2/promise` connection pool) |

---

## Folder Structure

```text
Magnus/
├── .gitignore
├── package.json
├── README.md
├── backend/
│   ├── .env.example          # Placeholder environment config (copy to .env)
│   ├── package.json
│   ├── package-lock.json
│   ├── server.js             # Express entry point & health/broken-link routes
│   ├── config/
│   │   └── db.js             # MySQL connection pool
│   ├── controllers/
│   │   ├── employeeController.js
│   │   └── imageController.js
│   ├── database/
│   │   ├── init.js           # Safe schema creation & one-time seed script
│   │   ├── schema.sql        # MySQL table definitions (employees, images)
│   │   └── seed.sql          # Initial 8 sample employee records
│   ├── middleware/
│   │   ├── errorHandler.js   # Centralized HTTP error mapping
│   │   └── uploadMiddleware.js
│   ├── models/
│   │   ├── employeeModel.js
│   │   └── imageModel.js
│   ├── routes/
│   │   ├── employeeRoutes.js
│   │   └── imageRoutes.js
│   └── uploads/
│       └── .gitkeep          # Uploaded images stored here at runtime (ignored by Git)
└── frontend/
    ├── .env.example          # Optional API base URL override
    ├── index.html
    ├── package.json
    ├── package-lock.json
    ├── vite.config.js        # Dev server + /api and /uploads proxy to port 5000
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── components/       # AlertBanner, ConfirmModal, ContentHeader, MultipleTabsCard, TooltipWrapper
        ├── layouts/          # MainLayout (header, sidebar, footer, logout modal)
        ├── pages/
        │   ├── HomePage.jsx
        │   ├── employee/     # EmployeeCreatePage (Create/Edit), EmployeeSearchPage
        │   └── more/         # All 11 More modules + EmbedPages
        ├── routes/
        │   └── AppRoutes.jsx
        ├── services/         # api.js, employeeService.js, imageService.js
        └── styles/
            └── magnus.css    # AdminLTE skin-blue theme
```

---

## Prerequisites

- **Node.js** v20 or higher (v22 LTS recommended) with `npm`
- **MySQL** 8.x **or** **MariaDB** 10.6+ running locally or remotely

---

## Database Setup

1. Ensure your MySQL / MariaDB server is running (default port `3306`).
2. Configure `backend/.env` with your local database credentials (see **Environment Configuration** below).
3. Initialize the database schema and seed the initial 8 sample employees:

   ```bash
   cd backend
   npm run db:init
   ```

   *(Alternatively, run `backend/database/schema.sql` and `backend/database/seed.sql` manually in MySQL Workbench or the `mysql` CLI.)*

   The backend server also automatically runs `initDatabase` on startup and skips seeding when records already exist.

---

## Installation Commands

Clone the repository and install dependencies for both backend and frontend:

```bash
git clone <your-repository-url>
cd Magnus
npm --prefix backend install
npm --prefix frontend install
```

*(On Windows PowerShell with restricted script execution policies, use `npm.cmd` instead of `npm`.)*

---

## Environment Configuration

Copy the placeholder template files to local `.env` files (**never commit `.env` files to Git**):

```bash
# macOS / Linux
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env

# Windows PowerShell
Copy-Item backend/.env.example backend/.env
Copy-Item frontend/.env.example frontend/.env
```

Edit `backend/.env` with your local database credentials:

```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173

DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password   # Leave empty if your local MySQL root user has no password
DB_NAME=magnus_db

MAX_FILE_SIZE_MB=5
UPLOAD_DIR=uploads
```

Leave `VITE_API_BASE_URL` blank in `frontend/.env` during local development so Vite proxies `/api` and `/uploads` requests directly to `http://localhost:5000`.

---

## Steps to Run Frontend and Backend

Open **two terminals** from the project root:

**Terminal 1 — Backend API (`http://localhost:5000`)**
```bash
cd backend
npm run dev
```

**Terminal 2 — Frontend App (`http://localhost:5173`)**
```bash
cd frontend
npm run dev
```

### Local URLs
- **Application:** `http://localhost:5173`
- **API Base:** `http://localhost:5000/api`
- **Health Check:** `http://localhost:5000/api/health`

### Optional Production Build
```bash
cd frontend
npm run build
```
To serve the built frontend from Express, set `NODE_ENV=production` in `backend/.env` and run `npm start` inside `backend/`.

---

## REST API Endpoints

### Employees
- `GET /api/employees?name=&mobile=&sortBy=&sortOrder=` — List, search (including full name), and sort employees
- `GET /api/employees/:id` — Get employee by ID
- `POST /api/employees` — Create employee (validated)
- `PUT /api/employees/:id` — Update employee (validated)
- `DELETE /api/employees/:id` — Delete employee

### Images
- `GET /api/images` — List uploaded images
- `POST /api/images/upload` — Upload image (`multipart/form-data`: `image`, optional `fileName`)
- `GET /api/images/:id/download` — Download image file
- `DELETE /api/images/:id` — Delete image record and stored file

### Utility
- `GET /api/health` — Database connectivity check
- `GET /api/links/broken/:id` — Intentionally returns HTTP `404` HTML for Broken Links testing

---

## Notes for GitHub / Bitbucket Submission

- `.gitignore` excludes `node_modules/`, `.env` files, `frontend/dist/`, runtime uploads (`backend/uploads/*`, preserving `.gitkeep`), logs, and OS/editor files.
- No hardcoded passwords, API keys, or secrets exist in the repository; `backend/.env.example` and `frontend/.env.example` contain placeholders only.
