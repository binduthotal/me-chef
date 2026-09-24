# Me Chef

Me Chef is a personal recipe vault built with React, Vite, Tailwind CSS, and Firebase. It helps users save recipes with ingredients, prep time, instructions, and personal stories, then browse, favorite, share, and manage those recipes from a private dashboard.

## Features

- Firebase authentication with email/password and Google sign-in
- Protected app routes for signed-in users
- Recipe creation with title, story/origin, prep time, ingredients, units, and instructions
- Recipe list sorted by newest first
- Detailed recipe view with ingredients and cooking instructions
- Favorite recipes and a dedicated favorites view
- Recipe sharing through the Web Share API, WhatsApp, Gmail, or email fallback
- Recipe deletion
- Editable user profile with name, email, bio, signature cuisine, and member date
- Responsive navigation for desktop and mobile
- Firebase Hosting configuration

> Note: The shopping list page currently exists as a coming-soon placeholder.

## Tech Stack

- React 19
- Vite 8
- React Router
- Tailwind CSS
- Firebase Authentication
- Firebase Realtime Database
- Firebase Hosting
- ESLint

## Project Structure

```text
me-chef/
|-- public/                 # Static assets, app icons, manifest, images
|-- src/
|   |-- components/         # Pages and UI components
|   |-- App.jsx             # Routes and auth guards
|   |-- firebaseConfig.js   # Firebase app, auth, database, Google provider
|   |-- index.css           # Global styles
|   `-- main.jsx            # React entry point
|-- firebase.json           # Firebase Hosting config
|-- package.json            # Scripts and dependencies
`-- vite.config.js          # Vite + Tailwind config
```

## Getting Started

### Prerequisites

- Node.js
- npm
- A Firebase project with Authentication and Realtime Database enabled

### Installation

```bash
npm install
```

### Environment Variables

Create a `.env` file in the project root and add your Firebase web app settings:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_DATABASE_URL=https://your_project-default-rtdb.firebaseio.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_API_ID=your_app_id
```

### Run Locally

```bash
npm run dev
```

Vite will start the development server and print a local URL in the terminal.

## Available Scripts

```bash
npm run dev
```

Start the local development server.

```bash
npm run build
```

Create a production build in `dist/`.

```bash
npm run preview
```

Preview the production build locally.

```bash
npm run lint
```

Run ESLint across the project.

## Firebase Notes

This app stores user data under each authenticated user's UID:

```text
users/{uid}
users/{uid}/recipes/{recipeId}
```

The Firebase Hosting setup serves the Vite build from `dist/` and rewrites all routes to `index.html`, which supports client-side routing.

## Deployment

Build the app:

```bash
npm run build
```

Then deploy with Firebase CLI:

```bash
firebase deploy
```

## Current Routes

- `/login` - public landing/login modal
- `/loginPage` - login page component
- `/register` - account creation
- `/about` - app information page
- `/` - protected dashboard
- `/recipes` - saved recipes
- `/favorites` - favorite recipes
- `/shopping-list` - coming-soon shopping list
- `/profile` - user profile
