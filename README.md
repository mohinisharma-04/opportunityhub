# OpportunityHub – AI-Powered Career & Scholarship Tracker

A full-stack web app where students discover internships, scholarships, hackathons, research programs and jobs, track their applications, and improve them with AI.

**Live demo:** https://opportunityhub-la6m.netlify.app
(The backend runs on a free server, so the first request can take about a minute.)

## Features

- Registration and login with bcrypt password hashing and JWT
- Role-based access: only admins can add opportunities
- Search and filter by type, category, location and deadline
- Application tracker with status, deadline, notes and counts
- PDF resume upload with text extraction
- AI resume analysis, opportunity match score, cover letter and email drafts

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, Tailwind CSS, React Router, Axios |
| Backend | Node.js, Express, Mongoose, Multer, pdf-parse |
| Database | MongoDB Atlas |
| AI | Google Gemini API |
| Hosting | Netlify (frontend), Render (backend) |

## Architecture

```mermaid
flowchart LR
  A[React app on Netlify] -->|HTTPS + JWT| B[Express API on Render]
  B --> C[(MongoDB Atlas)]
  B --> D[Gemini API]
```

The backend follows an MVC-style structure. React is the view layer.

```
client/src/   components, pages, services
server/       config, models, controllers, routes, middleware, services, tests
```

## Database Models

- **User:** name, email, password (hashed), role, resumeName, resumeText
- **Opportunity:** title, organization, type, category, location, description, deadline, link, createdBy
- **Application:** user, opportunity, status, notes, deadline (one per user and opportunity)

## API

All routes start with `/api`. Protected routes need `Authorization: Bearer <token>`.

| Method | Route | Access | Purpose |
|---|---|---|---|
| GET | /health | Public | Server status |
| POST | /auth/register | Public | Create account |
| POST | /auth/login | Public | Get token |
| GET | /auth/me | User | Current user |
| GET | /opportunities | User | List, search, filter |
| GET | /opportunities/:id | User | Details |
| POST | /opportunities | Admin | Add opportunity |
| GET, POST | /applications | User | List or save |
| PATCH, DELETE | /applications/:id | User | Update or remove |
| GET, POST, DELETE | /resume | User | View, upload or delete resume |
| POST | /ai/analyze | User | Analyze resume |
| POST | /ai/match/:id | User | Match score |
| POST | /ai/write | User | Cover letter, email, improve text |

## Run Locally

```bash
git clone https://github.com/mohinisharma-04/opportunityhub.git
cd opportunityhub
```

Create `server/.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=a_long_random_string
JWT_EXPIRES_IN=7d
GEMINI_API_KEY=your_gemini_key
GEMINI_MODEL=gemini-3.5-flash-lite
CLIENT_URL=http://localhost:5173
```

Backend:

```bash
cd server
npm install
npm run dev
```

Frontend (second terminal):

```bash
cd client
npm install
npm run dev
```

## Tests

With the backend running, from the project root:

```bash
node --test server/tests/api.test.js
```

## Security

Helmet headers, CORS limited to the frontend, rate limits on login, registration and AI routes, file type and size checks on uploads, and secrets kept in environment variables.

## Deployment

- **Render:** root directory `server`, build `npm install`, start `npm start`, add the variables above (except `PORT`), and set `CLIENT_URL` to the frontend URL.
- **Netlify:** settings are in `netlify.toml`.
- **MongoDB Atlas:** allow Render's outbound IP ranges under Network Access.

## Known Limitations

- The token is stored in localStorage.
- Scanned (image-only) PDFs are not supported.
- Resume text is sent to Google Gemini when AI features are used.

## Author

Mohini Sharma, BCA student, Mangalayatan University

## Screenshots

![Login](screenshots/login.png)
![Opportunities](screenshots/opportunities.png)
![Tracker](screenshots/tracker.png)
![AI Match](screenshots/ai-match.png)
