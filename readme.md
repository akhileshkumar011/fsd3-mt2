# Campus Lost and Found Portal

Students report lost or found items, browse and search reports, and update their status.

**Stack:** React (Vite), Node.js, Express, MongoDB, Mongoose
**Student:** Akhlesh Kumar, 2500320100131
**Live URL** https://fsd3-mt2-2-2pgy.onrender.com

## Run locally
Needs Node.js 18+ and MongoDB (local or Atlas).

```bash
cd backend
cp .env.example .env      # set MONGO_URI
npm install
npm start                 # http://localhost:5000
```

In a second terminal:

```bash
cd frontend
cp .env.example .env      # set your name and roll number
npm install
npm run dev               # http://localhost:5173
```
On Windows Command Prompt use `copy` instead of `cp`.

## API
| Method | Endpoint | Description |
|---|---|---|
| POST | /api/items | Create a report |
| GET | /api/items | List reports (`search`, `reportType`, `category`, `status`) |
| GET | /api/items/:id | Report details |
| PUT | /api/items/:id | Update details or status |
| DELETE | /api/items/:id | Delete a report |
| GET | /api/dashboard | total, lost, found, open, returned |

## Deploy on Render
1. MongoDB Atlas: create a free cluster and a database user, allow access from `0.0.0.0/0` for the demo, copy the connection string.
2. Backend: New > Web Service. Root directory `backend`, build `npm install`, start `npm start`.
   Environment: `MONGO_URI`, and `CLIENT_URL` (the frontend URL, no trailing slash, added after step 3).
3. Frontend: New > Static Site. Root directory `frontend`, build `npm install && npm run build`, publish `dist`.
   Environment: `VITE_API_URL` (backend URL), `VITE_STUDENT_NAME`, `VITE_ROLL_NUMBER`.
4. In the Static Site, Redirects/Rewrites: source `/*`, destination `/index.html`, action **Rewrite**.

## Push to GitHub
Create an empty repository named `fsd3-mt2`, then from the project root:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<username>/fsd3-mt2.git
git push -u origin main
```
