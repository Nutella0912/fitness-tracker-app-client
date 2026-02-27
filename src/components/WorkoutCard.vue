<template>
  <div class="workout-card">
    <div class="d-flex align-items-start justify-content-between mb-2">
      <h6 class="workout-name mb-0">{{ workout.name }}</h6>
      <span class="badge ms-2" :class="statusClass">{{ workout.status }}</span>
    </div>

    <div class="workout-meta">
      <span>⏱ {{ workout.duration }} min</span>
      <span class="ms-3">📅 {{ formattedDate }}</span>
    </div>

    <div class="d-flex justify-content-end gap-2 mt-3">
      
      <button
        v-if="workout.status !== 'completed'"
        class="btn btn-fitcomplete btn-sm"
        :disabled="completing"
        @click="$emit('complete', workout._id)"
      >
        <span v-if="completing" class="spinner-border spinner-border-sm me-1" />
        ✓ Complete
      </button>
      <button
        class="btn btn-fitdanger btn-sm"
        @click="$emit('delete', workout._id)"
      >
        Remove
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  workout: { type: Object, required: true },
  completing: { type: Boolean, default: false }
})

defineEmits(['delete', 'complete'])

const statusClass = computed(() => {
  switch (props.workout.status) {
    case 'completed': return 'badge-completed'
    case 'Pending':   return 'badge-pending'
    default:          return 'badge-pending'
  }
})

const formattedDate = computed(() => {
  if (!props.workout.dateAdded) return '—'
  return new Date(props.workout.dateAdded).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric'
  })
})
</script>

<style scoped>
.workout-card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 1.4rem;
  transition: border-color 0.2s, transform 0.2s;
  height: 100%;
}
.workout-card:hover {
  border-color: var(--accent);
  transform: translateY(-2px);
}
.workout-name {
  font-weight: 600;
  font-size: 1.05rem;
  color: var(--text);
  flex: 1;
  word-break: break-word;
}
.workout-meta {
  color: var(--muted);
  font-size: 0.83rem;
}

.badge {
  font-size: 0.72rem;
  font-weight: 600;
  padding: 0.25rem 0.6rem;
  border-radius: 20px;
  white-space: nowrap;
}
.badge-completed {
  background: rgba(232,255,58,0.12);
  color: var(--accent);
  border: 1px solid rgba(232,255,58,0.25);
}
.badge-pending {
  background: rgba(58,255,212,0.12);
  color: var(--accent2);
  border: 1px solid rgba(58,255,212,0.25);
}

.btn-fitcomplete {
  background: transparent;
  color: var(--success);
  border: 1px solid var(--success);
  font-size: 0.8rem;
  font-family: 'DM Sans', sans-serif;
  transition: all 0.2s;
}
.btn-fitcomplete:hover:not(:disabled) {
  background: var(--success);
  color: #0a0a0f;
}
.btn-fitcomplete:disabled { opacity: 0.5; }
</style>
