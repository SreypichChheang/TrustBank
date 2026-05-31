<template>
  <div class="auth-page d-flex align-items-center justify-content-center">

    <div class="auth-card shadow-lg">

      <h2 class="text-primary text-center fw-bold">TrustBank</h2>
      <p class="text-muted text-center mb-4">Secure Login</p>

      <form @submit.prevent="login">

        <input
          v-model="email"
          type="email"
          class="form-control mb-2"
          placeholder="Email"
        />

        <input
          v-model="password"
          type="password"
          class="form-control mb-2"
          placeholder="Password"
        />

        <!-- Forgot Password -->
        <div class="text-end mb-3">
          <router-link to="/forgot-password" class="small text-primary">
            Forgot password?
          </router-link>
        </div>

        <!-- Error -->
        <div v-if="error" class="alert alert-danger py-2">
          {{ error }}
        </div>

        <!-- Button -->
        <button class="btn btn-primary w-100" :disabled="loading">
          <span v-if="loading">Logging in...</span>
          <span v-else>Login</span>
        </button>

      </form>

    </div>

  </div>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { useRouter } from "vue-router"
import api from "../services/api"
import { useAuthStore } from "../stores/auth"

const email = ref("")
const password = ref("")
const loading = ref(false)
const error = ref("")

const router = useRouter()
const authStore = useAuthStore()

const login = async () => {
  try {
    loading.value = true
    error.value = ""

    const res = await api.post("/auth/login", {
      email: email.value,
      password: password.value,
    })

    authStore.login(res.data.access_token, res.data.user)

    router.push("/dashboard")

  } catch (err: any) {
    error.value = err.response?.data?.message || "Login failed"
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.auth-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #0d6efd, #0b5ed7);
}

.auth-card {
  width: 100%;
  max-width: 420px;
  background: white;
  padding: 40px;
  border-radius: 20px;
}

.form-control {
  border-radius: 12px;
  padding: 12px;
}
</style>