# Project Instructions

## Overview
This project is a combined frontend/backend authentication flow using Express, MongoDB, and static HTML pages.

### What is included
- `server.js`: Express server that serves static frontend pages and API routes
- `db.js`: Mongoose connection helper using `MONGO_URI`
- `models/User.js`: User schema with unique username/email and hashed password
- `controllers/authController.js`: signup/login controller logic
- `routes/authRoutes.js`: auth API routes
- `middleware/authMiddleware.js`: JWT bearer token authentication middleware
- `public/`: static sign-up, login, and protected dummy pages
- `src/`: React components for signup/login/dashboard (not currently wired into a build)
- `.env`: environment variables for `MONGO_URI` and `JWT_SECRET`

## Requirements covered
1. Sign-Up page and endpoint
2. Login page and endpoint
3. Protected dashboard page
4. MongoDB persistence for user records
5. JWT token generation on login
6. Protected route middleware

## Setup
1. Install dependencies:
   ```bash
   npm install express mongoose bcryptjs jsonwebtoken cors dotenv
   npm install --save-dev nodemon
   ```
2. Create `.env` in the project root if it is not already present:
   ```text
   MONGO_URI=mongodb://127.0.0.1:27017/db1
   JWT_SECRET=your_secret_here
   ```
3. Start the application:
   ```bash
   npm start
   ```

## Running the app
- Open `http://localhost:5000/` for the sign-up page
- Open `http://localhost:5000/login` for the login page
- After login, the app redirects to `http://localhost:5000/dashboard`

## API endpoints
- `POST /api/auth/signup`
  - body: `{ username, email, password }`
  - saves the user to MongoDB and returns `201`
- `POST /api/auth/login`
  - body: `{ email, password }`
  - returns JWT token and user info

## Notes
- The app uses the `db1` database by default when `MONGO_URI` is set as shown above.
- The MongoDB collection name is `users` by convention.
- A JWT token is stored in `localStorage` on the static login page and used for protected access.
- If you want to use VS Code Copilot, install the Copilot extension and open this folder in VS Code.
