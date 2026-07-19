# Modern Full-Stack Portfolio 🎮

This is a complete migration of a static HTML/CSS personal portfolio website into a modern, production-ready, full-stack architecture built with **React 19**, **Node.js**, **Express**, **Tailwind CSS**, and **Framer Motion**.

All layout properties, fonts, animations (including rising bubble layers and 3D flip cards), and exact design palettes have been preserved, with major improvements to code structure, modularity, responsiveness, and email submission functionality.

---

## Folder Structure

```text
portfolio/
├── client/                     # React Frontend (Vite)
│   ├── src/
│   │   ├── assets/             # Images, certificates, and PDF resume
│   │   ├── components/         # Modular React components
│   │   │   ├── Navbar/         # Sticky navigation with mobile hamburger toggle
│   │   │   ├── Hero/           # Glowing pulsating introduction screen
│   │   │   ├── About/          # Profile summary with resume download
│   │   │   ├── Skills/         # Categorized skills grid
│   │   │   ├── Experience/     # Interactive journey timeline (HCL, AI/ML Hub, etc.)
│   │   │   ├── Projects/       # Reusable 3D flip project cards
│   │   │   ├── Achievements/   # Certificate grid with lightbox image modal zoom
│   │   │   ├── Contact/        # controlled contact form with validation & API hooks
│   │   │   ├── Footer/         # Copyright footer
│   │   │   └── Background/     # Global rising bubble backdrop
│   │   ├── App.jsx             # SPA routing mapping index/about/projects/certificates/contact
│   │   └── main.jsx            # Entry react mounter
│   ├── index.html              # HTML base configuration (Poppins/FontAwesome cdns)
│   ├── tailwind.config.js      # Tailwind configurations
│   ├── vite.config.js          # Vite config (Tailwind & React plugins loaded)
│   └── vercel.json             # Vercel fallback router redirect config
│
├── server/                     # Node.js Express Backend
│   ├── routes/
│   │   └── contact.js          # REST routes for contact submission
│   ├── controllers/
│   │   └── contactController.js# Nodemailer transport execution & mailing
│   ├── middleware/
│   │   └── validator.js        # Input sanity checks (name, email format, body lengths)
│   ├── .env                    # Local environment variables
│   ├── .env.example            # Environment template config
│   └── server.js               # Express application startup, error bounds, CORS policy
│
└── README.md                   # This instruction manual
```

---

## Technology Stack

* **Frontend**: React 19, Vite, Tailwind CSS v4, Framer Motion, React Icons.
* **Backend**: Node.js, Express.js, Nodemailer.
* **Deployment targets**:
  * **Frontend**: Vercel
  * **Backend**: Render

---

## Local Installation & Setup

Ensure you have **Node.js** (v18+) and **npm** installed.

### 1. Backend Server Setup
Navigate into the `server/` directory, install packages, copy `.env.example` configurations, and run development server:
```bash
# Move to server folder
cd server

# Install dependencies
npm install

# Build .env file (if not done already)
cp .env.example .env

# Start dev server (uses nodemon)
npm run dev
```

Update your `server/.env` file with your SMTP email settings to enable contact message deliveries:
```env
PORT=5000
CLIENT_URL=http://localhost:5173
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-gmail-app-password
EMAIL_RECEIVER=shreya.g6654@gmail.com
```
*Note: If using Gmail, you MUST generate a 16-character App Password rather than using your regular account password.*

---

### 2. Frontend React Setup
Navigate into the `client/` directory, install dependencies, and start the local Vite development server:
```bash
# Move to client folder
cd ../client

# Install dependencies
npm install

# Start Vite server
npm run dev
```

The React frontend will start running at [http://localhost:5173](http://localhost:5173) and will call the API endpoints hosted by the Node server at [http://localhost:5000](http://localhost:5000).

---

## Deployment Guide

### Backend: Hosting on Render

1. Create a free account at [Render](https://render.com/).
2. Click **New** -> **Web Service**.
3. Connect your GitHub repository containing the code.
4. Set the following fields:
   * **Root Directory**: `server`
   * **Build Command**: `npm install`
   * **Start Command**: `npm start`
5. Under **Environment Variables**, add the variables defined in your `.env`:
   * `PORT` = `10000` (or leave empty, Render overrides this)
   * `CLIENT_URL` = `https://your-portfolio-vercel-url.vercel.app`
   * `EMAIL_SERVICE` = `gmail`
   * `EMAIL_USER` = `your-email@gmail.com`
   * `EMAIL_PASS` = `your-gmail-app-password`
   * `EMAIL_RECEIVER` = `shreya.g6654@gmail.com`
6. Click **Deploy Web Service** and copy your deployment URL (e.g. `https://portfolio-backend.onrender.com`).

---

### Frontend: Hosting on Vercel

1. Create an account at [Vercel](https://vercel.com/).
2. Create a **New Project** and import your GitHub repository.
3. In the project settings, set:
   * **Framework Preset**: `Vite`
   * **Root Directory**: `client`
   * **Build Command**: `npm run build`
   * **Output Directory**: `dist`
4. Under **Environment Variables**, add:
   * `VITE_API_URL` = `https://portfolio-backend.onrender.com` (Your Render deployment URL)
5. Click **Deploy**. Vercel will build the frontend, utilize the routing rewrites defined in `client/vercel.json`, and connect securely to your Render API.
