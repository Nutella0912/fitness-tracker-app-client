# FitTrack — Vue 3 Fitness Tracker

A full-stack Vue 3 frontend connected to the hosted fitness API.

## Project Structure

```
src/
├── main.js                   # App entry point
├── App.vue                   # Root component + global styles
├── services/
│   └── api.js                # Axios instance (reads VITE_API_BASE_URL)
├── stores/
│   ├── auth.js               # Pinia store: login, register, logout
│   └── workouts.js           # Pinia store: fetch, add, delete workouts
├── router/
│   └── index.js              # Vue Router with auth guards
├── views/
│   ├── LoginView.vue         # /login page
│   ├── RegisterView.vue      # /register page
│   └── WorkoutsView.vue      # /workouts dashboard
└── components/
    ├── WorkoutCard.vue        # Individual workout card
    └── AddWorkoutModal.vue    # Bootstrap modal with add-workout form
```

## Setup

```bash
npm install
npm run dev
```

## Environment

The `.env` file already contains:
```
VITE_API_BASE_URL=https://fitnessapi-clavaton.onrender.com
```

## Routes

| Path         | View              | Guard       |
|-------------|-------------------|-------------|
| `/login`    | LoginView.vue     | Guest only  |
| `/register` | RegisterView.vue  | Guest only  |
| `/workouts` | WorkoutsView.vue  | Auth required |

## Features

- ✅ Register & Login with JWT auth
- ✅ Auto-redirect based on login state
- ✅ View all your workouts in a responsive card grid
- ✅ Each card shows: name, duration, dateAdded, status badge
- ✅ Add Workout button (`id="addWorkout"`) opens a Bootstrap modal
- ✅ Delete workouts
- ✅ Stats row: total, active, completed, avg duration
- ✅ Token persisted in localStorage
