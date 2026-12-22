# Student Management

A simple web app to add, view, edit and delete students.

**Live site:** https://student-managementt.web.app

## How it works

```text
React  →  Cloudflare Worker  →  Drizzle ORM  →  D1 database
```

- **React** shows the page.
- **Cloudflare Worker** receives requests from the page.
- **Drizzle ORM** reads and changes the data using JavaScript.
- **D1 (SQLite)** stores the students.

## Folders

- `frontend` - the React website
- `backend` - the Worker API and database code

## Run it on your computer

You need [Node.js](https://nodejs.org).

**1. Start the backend**

```bash
cd backend
npm install
npx wrangler d1 execute student-db --local --command "CREATE TABLE IF NOT EXISTS students (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, email TEXT NOT NULL, course TEXT NOT NULL DEFAULT '');"
npx wrangler dev
```

**2. Start the frontend** in a second terminal

```bash
cd frontend
npm install
npm run dev
```

**3.** Open http://localhost:5173

## Put it online

Log in first with `npx wrangler login` and `firebase login`.

**Backend** (in the `backend` folder)

```bash
npx wrangler deploy
```

**Frontend** (in the `frontend` folder)

```bash
npm run build
firebase deploy --only hosting
```

## Note

This is a class project with no login, so please use made-up student details only.
