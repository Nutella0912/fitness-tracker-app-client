<template>
  <div class="workouts-page">
    <!-- Navbar -->
    <nav class="navbar navbar-dark px-4">
      <span class="navbar-brand nav-logo mb-0">FitTrack</span>
      <div class="d-flex align-items-center gap-3">
        <span class="nav-user d-none d-sm-block">{{ auth.userEmail }}</span>
        <button class="btn btn-sm btn-fitoutline" @click="handleLogout">Logout</button>
      </div>
    </nav>

    <!-- Main content -->
    <div class="container py-4" style="max-width: 1000px;">

      <!-- Page header -->
      <div class="d-flex align-items-center justify-content-between mb-4">
        <h1 class="page-title mb-0">My Workouts</h1>
        <button id="addWorkout" class="btn btn-fitoutline" @click="openAddModal">
          + Add Workout
        </button>
      </div>

      <!-- Stats row — only show when there are workouts -->
      <div v-if="workoutsStore.totalWorkouts > 0" class="row g-3 mb-4">
        <div class="col-6 col-md-3">
          <div class="stat-card">
            <div class="stat-label">Total</div>
            <div class="stat-value">{{ workoutsStore.totalWorkouts }}</div>
          </div>
        </div>
        <div class="col-6 col-md-3">
          <div class="stat-card">
            <div class="stat-label">Pending</div>
            <div class="stat-value">{{ workoutsStore.pendingCount }}</div>
          </div>
        </div>
        <div class="col-6 col-md-3">
          <div class="stat-card">
            <div class="stat-label">Completed</div>
            <div class="stat-value">{{ workoutsStore.completedCount }}</div>
          </div>
        </div>
        <div class="col-6 col-md-3">
          <div class="stat-card">
            <div class="stat-label">Avg Duration</div>
            <div class="stat-value">
              {{ workoutsStore.avgDuration }}<span class="stat-unit"> min</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Loading -->
      <div v-if="workoutsStore.loading" class="loading-screen">
        <div class="spinner-border" style="color: var(--accent);" role="status" />
        <span class="mt-3 text-muted">Loading workouts…</span>
      </div>

      <!-- Error -->
      <div v-else-if="workoutsStore.error" class="alert alert-fiterror">
        {{ workoutsStore.error }}
        <button class="btn btn-sm btn-fitprimary ms-3" @click="workoutsStore.fetchWorkouts()">
          Retry
        </button>
      </div>

      <!-- Empty state -->
      <div v-else-if="workoutsStore.totalWorkouts === 0" class="empty-state">
        <div class="empty-icon">🏋️</div>
        <h5 class="mt-3 mb-1">No workouts yet</h5>
        <p class="text-muted">Hit <strong>+ Add Workout</strong> to log your first session.</p>
      </div>

      <!-- Workout Grid -->
      <div v-else class="row g-3">
        <div
          v-for="workout in workoutsStore.workouts"
          :key="workout._id"
          class="col-12 col-sm-6 col-lg-4"
        >
          <WorkoutCard
            :workout="workout"
            :completing="completingId === workout._id"
            @delete="handleDelete"
            @complete="handleComplete"
          />
        </div>
      </div>
    </div>

    <!-- Add Workout Modal -->
    <AddWorkoutModal ref="addModalRef" />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useWorkoutsStore } from '../stores/workouts'
import WorkoutCard from '../components/WorkoutCard.vue'
import AddWorkoutModal from '../components/AddWorkoutModal.vue'

const router = useRouter()
const auth = useAuthStore()
const workoutsStore = useWorkoutsStore()

const addModalRef = ref(null)
const completingId = ref(null)

onMounted(() => {
  workoutsStore.fetchWorkouts()
})

function openAddModal() {
  addModalRef.value.open()
}

async function handleComplete(workoutId) {
  completingId.value = workoutId
  try {
    await workoutsStore.completeWorkout(workoutId)
  } catch (e) {
    alert(e.response?.data?.message || 'Failed to update workout.')
  } finally {
    completingId.value = null
  }
}

async function handleDelete(workoutId) {
  if (!confirm('Remove this workout?')) return
  try {
    await workoutsStore.deleteWorkout(workoutId)
  } catch (e) {
    alert(e.response?.data?.message || 'Failed to delete workout.')
  }
}

function handleLogout() {
  auth.logout()
  workoutsStore.clearWorkouts()
  router.push('/login')
}
</script>

<style scoped>
.workouts-page { min-height: 100vh; background: var(--bg); }

.navbar {
  background: var(--surface);
  border-bottom: 1px solid var(--border);
  height: 60px;
  position: sticky;
  top: 0;
  z-index: 50;
}
.nav-logo {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 1.8rem;
  letter-spacing: 2px;
  color: var(--accent) !important;
}
.nav-user { color: var(--muted); font-size: 0.87rem; }

.page-title {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 2.2rem;
  letter-spacing: 1.5px;
  color: var(--text);
}

.stat-card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 1.1rem 1.3rem;
}
.stat-label {
  font-size: 0.72rem;
  color: var(--muted);
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 0.3rem;
}
.stat-value {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 2rem;
  color: var(--accent);
  line-height: 1;
}
.stat-unit { font-size: 0.95rem; color: var(--muted); font-family: 'DM Sans', sans-serif; }

.loading-screen {
  min-height: 40vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.empty-state {
  text-align: center;
  padding: 4rem 1rem;
  color: var(--muted);
}
.empty-icon { font-size: 3.5rem; opacity: 0.4; }
</style>
