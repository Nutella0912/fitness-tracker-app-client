<template>
  <div
    class="modal fade"
    id="addWorkoutModal"
    tabindex="-1"
    aria-labelledby="addWorkoutModalLabel"
    aria-hidden="true"
    ref="modalEl"
  >
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content">
        <div class="modal-header border-0 pb-0">
          <h5 class="modal-title" id="addWorkoutModalLabel">Log Workout</h5>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" />
        </div>

        <div class="modal-body pt-3">
          <div v-if="error" class="alert alert-fiterror mb-3">{{ error }}</div>

          <div class="mb-3">
            <label class="form-label">Workout Name</label>
            <input
              v-model="form.name"
              type="text"
              class="form-control"
              placeholder="e.g. Morning Run"
              @keyup.enter="handleSubmit"
            />
          </div>

          <div class="mb-1">
            <label class="form-label">Duration (minutes)</label>
            <input
              v-model="form.duration"
              type="number"
              min="1"
              class="form-control"
              placeholder="45"
              @keyup.enter="handleSubmit"
            />
          </div>
         
        </div>

        <div class="modal-footer border-0 pt-0">
          <button type="button" class="btn btn-secondary btn-sm" data-bs-dismiss="modal">
            Cancel
          </button>
          <button
            type="button"
            class="btn btn-fitprimary btn-sm px-4"
            @click="handleSubmit"
            :disabled="loading"
          >
            <span v-if="loading" class="spinner-border spinner-border-sm me-2" />
            {{ loading ? 'Saving…' : 'Save Workout' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { Modal } from 'bootstrap'
import { useWorkoutsStore } from '../stores/workouts'

const workoutsStore = useWorkoutsStore()
const emit = defineEmits(['saved'])

const modalEl = ref(null)
const form = reactive({ name: '', duration: '' })
const loading = ref(false)
const error = ref('')

function resetForm() {
  form.name = ''
  form.duration = ''
  error.value = ''
}

function open() {
  resetForm()
  Modal.getOrCreateInstance(modalEl.value).show()
}

function close() {
  Modal.getInstance(modalEl.value)?.hide()
}

async function handleSubmit() {
  error.value = ''
  if (!form.name.trim()) { error.value = 'Workout name is required.'; return }
  if (!form.duration) { error.value = 'Duration is required.'; return }

  loading.value = true
  try {
    await workoutsStore.addWorkout({
      name: form.name.trim(),
      duration: form.duration
    })
    close()
    emit('saved')
  } catch (e) {
    error.value = e.response?.data?.message || e.message || 'Failed to save workout.'
  } finally {
    loading.value = false
  }
}

defineExpose({ open })
</script>
