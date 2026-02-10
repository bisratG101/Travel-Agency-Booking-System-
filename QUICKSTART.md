# Quick Start Guide

Get the Abyssinia Adventures application running in 5 minutes!

## Prerequisites Check

- ✅ Node.js installed (check with `node --version`)
- ✅ MongoDB installed and running (local) OR MongoDB Atlas account (cloud)

## Step-by-Step Setup

### 1. Backend Setup (Terminal 1)

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file (copy the content below)
# For Windows PowerShell:
New-Item -Path .env -ItemType File

# For Mac/Linux:
touch .env
```

**Add this to `.env` file (copy from `.env.example`):**
```
MONGO_URI=mongodb://localhost:27017/abyssinia-adventures
# or MONGODB_URI=...
PORT=5000
JWT_SECRET=your-secret-key-change-in-production
```

**First run:** The server auto-seeds when the database is empty (destinations, packages, and test users). No manual seed step required.

**Test users (after first run):**
- **user@test.com** / **TestUser123!** (user)
- **admin@test.com** / **Admin123!** (admin)

**Optional – create another admin when running manual seed:** Add to `.env`:
```
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=YourStrongPassword123!
```
Then run `npm run seed`. Manual seed clears destinations and packages and repopulates them.

**For MongoDB Atlas, replace MONGODB_URI with your connection string:**
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/abyssinia-adventures
```

```bash
# Seed the database (adds sample data)
node src/scripts/seed.js

# Start the backend server
npm run dev
```

You should see:
```
MongoDB connected: ...
[seed] Inserted 6 destinations   (only on first run when DB is empty)
[seed] Inserted 6 packages
[seed] Database ready with test users and bookable items
Server running on http://localhost:5000
```

### 2. Frontend Setup (Terminal 2)

```bash
# Navigate to frontend (in a NEW terminal)
cd frontend

# Install dependencies
npm install

# Start the React app
npm start
```

The browser will automatically open at `http://localhost:3000`

## That's It! 🎉

Your application is now running:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## Troubleshooting

**Backend won't start?**
- Check MongoDB is running: `mongod --version`
- Verify `.env` file exists and has correct MONGODB_URI

**Frontend can't connect to backend?**
- Make sure backend is running on port 5000
- Check browser console for CORS errors

**No data showing?**
- Run the seed script: `node src/scripts/seed.js` (from backend directory)

## Features

- **Auth**: Sign up, login, change password, delete account (Profile).
- **Bookings**: Logged-in users can book a destination or package at `/book` and view/cancel/delete their bookings.
- **Admin**: Users with role `admin` can open the Admin dashboard at `/admin` to manage Destinations, Packages, Users, and Bookings (CRUD). Create an admin user via seed (see `.env` options above) or set `role: 'admin'` in MongoDB for a user.

## Next Steps

- Read the full [README.md](README.md) for detailed documentation
- Explore the code structure
- Customize destinations and packages
- Add your own features!
