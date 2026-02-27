<template>
  <div class="auth-page">
    <div class="auth-box">
      <div class="auth-logo">FitTrack</div>
      <p class="auth-sub">Track your workouts. Own your progress.</p>

      <div v-if="error" class="alert alert-fiterror mb-3">{{ error }}</div>

      <div class="mb-3">
        <label class="form-label">Email</label>
        <input
          v-model="form.email"
          type="email"
          class="form-control"
          placeholder="you@example.com"
          @keyup.enter="handleLogin"
        />
      </div>

      <div class="mb-4">
        <label class="form-label">Password</label>
        <input
          v-model="form.password"
          type="password"
          class="form-control"
          placeholder="••••••••"
          @keyup.enter="handleLogin"
        />
      </div>

      <button
        class="btn btn-fitprimary w-100 py-2"
        @click="handleLogin"
        :disabled="loading"
      >
        <span v-if="loading" class="spinner-border spinner-border-sm me-2" />
        {{ loading ? 'Signing in…' : 'Sign In' }}
      </button>

      <p class="auth-switch mt-4">
        Don't have an account?
        <RouterLink to="/register">Register</RouterLink>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const auth = useAuthStore()

const form = reactive({ email: '', password: '' })
const loading = ref(false)
const error = ref('')

async function handleLogin() {
  error.value = ''
  if (!form.email || !form.password) {
    error.value = 'Please fill in all fields.'
    return
  }
  loading.value = true
  try {
    await auth.login(form.email, form.password)
    router.push('/workouts')
  } catch (e) {
    error.value = e.response?.data?.message || e.response?.data?.error || 'Login failed. Please try again.'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.auth-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(ellipse at 20% 50%, #1a1a2e 0%, var(--bg) 60%);
  padding: 1.5rem;
}

.auth-box {
  width: 100%;
  max-width: 420px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 2.5rem 2rem;
}

.auth-logo {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 2.8rem;
  letter-spacing: 2px;
  color: var(--accent);
  text-align: center;
  margin-bottom: 0.25rem;
}

.auth-sub {
  text-align: center;
  color: var(--muted);
  font-size: 0.87rem;
  margin-bottom: 1.75rem;
}

.auth-switch {
  text-align: center;
  color: var(--muted);
  font-size: 0.87rem;
}

.auth-switch a {
  color: var(--accent);
  font-weight: 600;
  text-decoration: none;
}

.auth-switch a:hover {
  text-decoration: underline;
}
</style>
