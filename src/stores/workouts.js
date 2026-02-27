import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '../services/api'

export const useWorkoutsStore = defineStore('workouts', () => {
  const workouts = ref([])
  const loading = ref(false)
  const error = ref('')

  const totalWorkouts = computed(() => workouts.value.length)
  // Status defaults to 'Pending' in backend model
  const pendingCount = computed(() => workouts.value.filter(w => w.status === 'Pending').length)
  const completedCount = computed(() => workouts.value.filter(w => w.status === 'completed').length)
  const avgDuration = computed(() => {
    if (!workouts.value.length) return 0
    const sum = workouts.value.reduce((acc, w) => acc + (Number(w.duration) || 0), 0)
    return Math.round(sum / workouts.value.length)
  })

  async function fetchWorkouts() {
    loading.value = true
    error.value = ''
    try {
      const { data } = await api.get('/workouts/getMyWorkouts')
      
      workouts.value = data.workouts || []
    } catch (e) {
      if (e.response?.status === 404) {
  
        workouts.value = []
      } else {
        error.value = e.response?.data?.message || e.message || 'Failed to load workouts'
      }
    } finally {
      loading.value = false
    }
  }

  async function addWorkout(payload) {
    
    const { data } = await api.post('/workouts/addWorkout', {
      name: payload.name,
      duration: payload.duration
    })
   
    workouts.value.unshift(data)
    return data
  }

  async function completeWorkout(workoutId) {
  
    const { data } = await api.patch(`/workouts/completeWorkoutStatus/${workoutId}`)
    const updated = data.updatedWorkout
    const idx = workouts.value.findIndex(w => w._id === workoutId)
    if (idx !== -1) workouts.value[idx] = updated
    return updated
  }

  async function deleteWorkout(workoutId) {
  
    await api.delete(`/workouts/deleteWorkout/${workoutId}`)
    workouts.value = workouts.value.filter(w => w._id !== workoutId)
  }

  function clearWorkouts() {
    workouts.value = []
    error.value = ''
  }

  return {
    workouts, loading, error,
    totalWorkouts, pendingCount, completedCount, avgDuration,
    fetchWorkouts, addWorkout, completeWorkout, deleteWorkout, clearWorkouts
  }
})
