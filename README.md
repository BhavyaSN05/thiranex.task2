# Personal Portfolio Website

A full-stack personal portfolio website built with Node.js, Express, MongoDB, and plain HTML/CSS/JavaScript.

## What is included

- Backend: `Node.js` + `Express`
- Database: `MongoDB` with `Mongoose`
- Frontend: static HTML/CSS/JavaScript served from Express
- API endpoints for projects and skills
- Seeded sample data on startup

## Installation

1. Install Node.js (version 18 or later):
   - https://nodejs.org/

2. Install MongoDB locally or use MongoDB Atlas:
   - Local: https://www.mongodb.com/try/download/community
   - Atlas: https://www.mongodb.com/cloud/atlas

3. Open the project folder in your terminal:
   ```bash
   cd c:\Users\UZER\OneDrive\Desktop\thiranex.task2
   ```

4. Install dependencies:
   ```bash
   npm install
   ```

5. Create a `.env` file from `.env.example` and update the MongoDB connection string if needed.

6. Start the project:
   ```bash
   npm start
   ```

7. Open the website in your browser:
   ```
   http://localhost:4000
   ```

## Development

To run with automatic restart during development:

```bash
npm run dev
```

## Deployment

### Deploy to Heroku

1. Create a Heroku app.
2. Set the `MONGO_URI` environment variable in Heroku.
3. Deploy the repository.
4. Set the Node version if needed and use the `start` script.

### Deploy to Vercel or Netlify

This project uses a full Express backend, so Heroku or Render is easiest for deployment.

If you want a static-only deployment, move the frontend files from `public/` to a separate static site and consume a separate API deployed on a Node hosting platform.

## Project structure

- `server.js` - Express server and API logic
- `models/` - Mongoose data models
- `public/` - static frontend files
- `.env.example` - environment variable sample
- `README.md` - setup and deployment instructions

## Customize your portfolio

- Edit sample projects in the database by connecting to MongoDB and updating the `projects` collection.
- Edit `public/index.html`, `public/styles.css`, and `public/app.js` for design changes.
- Replace sample images, descriptions, and links with your own work.
