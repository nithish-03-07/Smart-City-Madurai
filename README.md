# Smart City Madurai — Information Portal

A no-database Smart City Information Portal for **Madurai, Tamil Nadu**, built with React (frontend) and Node.js + Express (backend), storing all data in JSON files instead of a database. Good fit for a college mini/final-year project.

## Tech stack
- **Frontend:** React 18 + React Router (Vite)
- **Backend:** Node.js + Express
- **Data storage:** JSON files in `server/data/`
- **Images:** All `image` fields in `server/data/*.json` are left empty. Every page shows a dashed "Add photo" box in that spot — paste a real photo URL (or a local path under `client/public/`) into the matching `image` field to fill it in.

## Project structure
```
smart-city-madurai/
├── client/                 # React frontend (Vite)
│   └── src/
│       ├── components/     # Navbar, Footer, Card, SearchBar, GopuramMark
│       ├── pages/           # Home, About, Places, Hospitals, Schools, Emergency, Events, Complaints
│       ├── api.js           # fetch helpers for the Express API
│       └── index.css
└── server/                 # Express backend
    ├── data/                # places.json, hospitals.json, schools.json, emergency.json, events.json, about.json
    ├── routes/api.js         # REST endpoints (read JSON, write complaints.json)
    └── server.js
```

## Features
- Home page with sitewide search
- About City (Madurai profile)
- Tourist Places (Meenakshi Amman Temple, Thirumalai Nayakkar Mahal, Vaigai Dam, etc.)
- Hospitals (government + private, real addresses/phone numbers)
- Schools & Colleges
- Emergency Contacts (national + Madurai-specific numbers)
- City Events (Chithirai Festival, Float Festival, Jallikattu, etc.)
- Citizen Complaints — a bonus page that **writes to `server/data/complaints.json`**, so submissions persist across restarts without a real database
- Per-section search + a combined search bar on the home page
- Responsive, temple-city-themed UI (tiered "gopuram" mark as the signature visual motif)

## Running locally

### 1. Backend
```bash
cd server
npm install
npm start        # runs on http://localhost:5000
```

### 2. Frontend
In a second terminal:
```bash
cd client
npm install
npm run dev       # runs on http://localhost:5173
```

The Vite dev server proxies `/api/*` requests to `http://localhost:5000`, so just open **http://localhost:5173**.

### 3. Build for production
```bash
cd client
npm run build      # outputs client/dist
```
Serve `client/dist` with any static host, and deploy `server/` separately (or point Express at the built files with `express.static`).

## API endpoints
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/about` | City profile |
| GET | `/api/places?q=` | Tourist places (optional search) |
| GET | `/api/hospitals?q=` | Hospitals |
| GET | `/api/schools?q=` | Schools & colleges |
| GET | `/api/emergency?q=` | Emergency contacts |
| GET | `/api/events?q=` | City events |
| GET | `/api/search?q=` | Search across all categories |
| GET | `/api/complaints` | List submitted complaints |
| POST | `/api/complaints` | Submit a complaint `{ name, category, description }` |

## Data accuracy note
Landmark descriptions, hospital/college names and addresses, and emergency numbers were compiled from public sources for this demo. Double-check phone numbers and timings against official sources before using this for anything beyond a project demo, since local contact details change over time.

## Upgrading later
To move from JSON files to a real database:
1. Replace `fs.readFileSync`/`writeFileSync` calls in `server/routes/api.js` with MySQL/MongoDB queries.
2. Keep the same route paths and response shapes — the React frontend won't need to change.
3. Add an admin panel/auth if you need to manage data through the UI instead of editing JSON files directly.
