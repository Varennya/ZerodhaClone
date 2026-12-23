# ZerodhaClone

A MERN stack project inspired by Zerodha, with a landing website and a trading dashboard, deployed on Render.

> This is an educational project and is not affiliated with Zerodha. It uses sample data. No real trading or money is involved.

## Live demo

- **Landing site:** https://zerodhaclone-1-thhu.onrender.com/
- **Dashboard:** https://zerodhaclone-2-9ev6.onrender.com/

The backend runs on a free Render instance, so dashboard data may take about a minute to appear on the first visit.

## Features

**Landing site**
- Home, About, Products, Pricing and Support pages
- Signup page (interface only)
- Custom "not found" page

**Dashboard**
- Watchlist with a doughnut chart
- Holdings table and bar chart, loaded from the database
- Positions table, loaded from the database
- Buy window that saves orders to the database
- Summary, Funds and Apps sections

## Tech stack

- **Frontend:** React, React Router, Axios
- **Dashboard UI:** Material UI, Chart.js
- **Backend:** Node.js, Express
- **Database:** MongoDB with Mongoose
- **Hosting:** Render

## How it works

The project has three parts:

| Folder | What it does |
|---|---|
| `frontend` | React landing site |
| `dashboard` | React trading dashboard |
| `backend` | Express API connected to MongoDB |

The dashboard sends requests to the Express API, which reads from and writes to MongoDB.

| Method | Route | Purpose |
|---|---|---|
| GET | `/allHoldings` | Fetch holdings |
| GET | `/allPositions` | Fetch positions |
| POST | `/newOrder` | Save an order |

## Run locally

You need Node.js 20.19 or later and a MongoDB database.

```bash
git clone https://github.com/Varennya/ZerodhaClone.git
cd ZerodhaClone
```

**Backend** (runs on port 3002)

Create `backend/.env`:

```
MONGO_URL=your_mongodb_connection_string
```

```bash
cd backend
npm install
npm start
```

**Landing site** (in a new terminal, from the project root)

```bash
cd frontend
npm install
npm start
```

**Dashboard** (in another terminal, from the project root)

```bash
cd dashboard
npm install
npm start
```

If port 3000 is already in use, accept the prompt to use another port.

Both React apps use `http://localhost:3002` as the API address by default. To change it, set `REACT_APP_API_URL`.

## Current limitations and next steps

- Signup and login are not yet implemented on the backend
- Selling and order history are not yet implemented
- Watchlist, summary and funds use fixed sample values
- There is no live market data
