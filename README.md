# ZenTask - Premium Task Management Application

ZenTask is a production-ready, premium, full-stack Task Management application built using **React**, **Vite**, **Tailwind CSS (v4)**, **Firebase Authentication**, and **Cloud Firestore**. 

It features a responsive, modern glassmorphic UI, real-time cloud database synchronization, comprehensive search and multi-criteria filters, dark mode, toast notifications, loading skeletons, and an automatic fallback **Local Demo Mode** (storing data in LocalStorage) if Firebase configuration is not supplied.

---

## 🚀 Key Features

* **Secure Authentication**
  * Register with full name, email, and password.
  * Login page with password-visibility toggles.
  * Forgot Password / Password Reset workflow (recovery emails).
* **Intuitive Dashboard**
  * Time-based greeting ("Good morning, John!") and current calendar day.
  * Real-time metrics counters: Total Tasks, Completed Tasks, Pending Tasks, and Overdue Tasks (re-calculated in real-time).
  * Interactive Productivity progress bar reflecting task completion rates.
* **Full Task CRUD Operations**
  * **Create** and **Update** tasks via clean modal overlays.
  * **Read** tasks dynamically with responsive layout adjustments.
  * **Delete** tasks with confirmation prompts to prevent accidental loss.
* **Rich Task Fields**
  * Title (capped at 80 characters).
  * Description (optional, text area, capped at 500 characters).
  * Due Date (automatic "Due Today" / "Due Tomorrow" / "Overdue" indicator tags).
  * Priority (`low`, `medium`, `high` with distinct visual badges).
  * Category (`Work`, `Personal`, `Shopping`, `Health`, `Other` with custom icons).
  * Status (`pending`, `completed` with quick circular click-to-complete checkbox).
* **Search & Filters**
  * Live search filtering through titles and descriptions (robust against empty values).
  * Filter task lists by Status, Category, and Priority.
  * Sort task lists by Due Date (soonest/latest) or Priority level (high-to-low/low-to-high).
  * One-click "Reset Filters" to restore standard list views.
* **Premium UX/UI Elements**
  * Sleek glassmorphism theme (`glass-panel` and `glass-card`).
  * Dark Mode syncs with the system's preferred color scheme by default and can be toggled manually.
  * Custom scrollbars and micro-animations (`fade-in`, `slide-up`, `scale-up`).
  * Dynamic loading skeletons for stats and list view placeholders.
  * Self-dismissing toast notifications (`success`, `warning`, `error`, `info`) built without heavy external libraries.
* **Robust Multi-mode Backend Sync**
  * **Cloud Sync Mode**: Real-time Firestore synchronization utilizing `onSnapshot` subscriptions.
  * **Local Demo Mode**: Seamless fallback using `localStorage` and custom system events if Firebase settings are omitted, allowing immediate offline/demo evaluation out-of-the-box.

---

## 📁 Project Folder Structure

```text
project_2/
├── public/                  # Static assets (favicons, manifest, etc.)
├── src/
│   ├── assets/              # Static media files
│   ├── components/          # Reusable UI components
│   │   ├── DashboardStats.jsx   # Metrics cards and productivity progress bar
│   │   ├── Layout.jsx           # App shell (header, sidebar, footer, profile menu, dark mode toggle)
│   │   ├── LoadingSkeleton.jsx  # Pulse loading indicators for dashboard elements
│   │   ├── TaskCard.jsx         # Card item displaying task details, badges, and quick actions
│   │   ├── TaskForm.jsx         # Add/Edit task modal with client-side validation
│   ├── contexts/            # Global application state contexts
│   │   ├── AuthContext.jsx      # Firebase Auth state & Local Storage session fallback
│   │   ├── RouterContext.jsx    # Hash-based single page router with automatic auth route guards
│   │   ├── ThemeContext.jsx     # Light/Dark mode state and body class injection
│   │   ├── ToastContext.jsx     # Dynamic notification trigger and container
│   ├── hooks/               # Custom hooks
│   │   └── useTasks.js          # Firestore CRUD / LocalStorage sync hook with real-time updates
│   ├── App.css              # Legacy styles (can be ignored)
│   ├── App.jsx              # Main routing and provider wrapper
│   ├── firebase.js          # Firebase SDK initialization and fallback determination
│   ├── index.css            # Tailwind CSS v4 import, custom theme variables, and keyframe animations
│   ├── main.jsx             # React DOM entry point
├── .env.example             # Template file for Firebase credentials
├── eslint.config.js         # ESLint styling and compilation check configurations
├── index.html               # Main index template
├── package.json             # Core dependencies (React 19, Vite 8, Tailwind v4, Firebase 12)
├── vite.config.js           # Vite server and tailwind plugins definition
└── README.md                # Documentation (this file)
```

---

## 🛠️ Installation & Setup

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (version 18+ is recommended).

### 1. Clone the repository and install dependencies
Navigate to your project directory and run:
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to a new file named `.env`:
```bash
cp .env.example .env
```
Open `.env` and enter your Firebase web app credentials (see the **Firebase Configuration Guide** below).
*Note: If you skip this step, ZenTask will launch in **Local Demo Mode** automatically, storing all data in your browser's local storage.*

### 3. Run the Development Server
Start the Vite local development server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 4. Create a Production Build
Compile and bundle the code for production deployment:
```bash
npm run build
```
This outputs optimized, minified assets into the `dist/` directory.

---

## 🔗 Firebase Configuration Guide

Follow these steps to connect the application to your own Firebase cloud database:

### Step 1: Create a Firebase Project
1. Go to the [Firebase Console](https://console.firebase.google.com/).
2. Click **Add Project** and give it a name (e.g., `zentask-manager`).
3. Click **Continue** (you can optionally disable Google Analytics for testing).
4. Click **Create Project** and wait for initialization.

### Step 2: Register a Web App
1. In your Firebase Project overview, click the **Web icon** (`</>`) to add an app.
2. Enter an App nickname (e.g., `ZenTask Web`).
3. (Optional) Check the box for *Firebase Hosting* if you plan to deploy there later.
4. Click **Register App**.
5. Copy the configuration object keys (under `const firebaseConfig = { ... }`).
6. Paste these credentials into your `.env` file matching the keys:
   ```env
   VITE_FIREBASE_API_KEY=your-api-key
   VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your-project-id
   VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=your-messaging-id
   VITE_FIREBASE_APP_ID=your-app-id
   ```

### Step 3: Enable Email/Password Authentication
1. In the Firebase Console left-sidebar, click on **Build** -> **Authentication**.
2. Click **Get Started**.
3. Under the **Sign-in method** tab, select **Email/Password**.
4. Toggle **Email/Password** to **Enabled** (keep passwordless login disabled).
5. Click **Save**.

### Step 4: Create the Firestore Database
1. In the left-sidebar, click **Build** -> **Firestore Database**.
2. Click **Create Database**.
3. Select your Database Location and click **Next**.
4. Select **Start in test mode** for immediate setup (rules can be tightened later) and click **Create**.
5. Create a collection named `tasks` (optional; the app will create it automatically upon creating the first task).

### Step 5: Configure Firestore Rules
To allow users to read and write only their own tasks, apply the following security rules under the **Rules** tab of your Firestore Database:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /tasks/{taskId} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
      allow create: if request.auth != null && request.auth.uid == request.resource.data.userId;
    }
  }
}
```

---

## 🌐 Production Deployment Guide

### Option 1: Firebase Hosting (Recommended)
1. Install the Firebase CLI tool globally:
   ```bash
   npm install -g firebase-tools
   ```
2. Log in to your Firebase account:
   ```bash
   firebase login
   ```
3. Initialize hosting in your project root:
   ```bash
   firebase init hosting
   ```
   * Choose **Use an existing project** and select your project.
   * Specify `dist` as your public directory (since we use Vite).
   * Configure as a **single-page app** (reply **Yes**).
   * Set up automatic builds and deploys with GitHub (reply **No** unless desired).
   * Overwrite existing `index.html` (reply **No**).
4. Build the application:
   ```bash
   npm run build
   ```
5. Deploy to Firebase:
   ```bash
   firebase deploy --only hosting
   ```
   *The CLI will output your live URL (e.g., `https://your-project.web.app`).*

### Option 2: Vercel Deployment
1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```
2. Log in and deploy:
   ```bash
   vercel
   ```
3. Follow the prompts (use default project settings, override output directory if prompted, but Vercel automatically detects Vite and configures output to `dist`).
4. Set up Environment Variables:
   * Go to your **Vercel Dashboard** -> **Project Settings** -> **Environment Variables**.
   * Add all keys from your `.env` file.
5. Re-deploy to production:
   ```bash
   vercel --prod
   ```

### Option 3: Netlify Deployment
1. Build the project locally (`npm run build`).
2. Run Netlify CLI or drag-and-drop the generated `dist/` directory onto the Netlify App dashboard.
3. In the Netlify project settings, add the environment variables defined in `.env` under **Site configuration** -> **Environment variables**.
4. Set up a redirect rule for SPA routing by creating a file named `_redirects` inside the `public/` directory with the content `/* /index.html 200`. (Note: since ZenTask uses hash routing `#/dashboard`, standard routing redirects are generally not required, but this is a good practice for HTML5 pushState routers).
