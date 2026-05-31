<template>
  <div class="auth-page d-flex align-items-center justify-content-center">

    <div class="auth-card shadow-lg">

      <h2 class="text-primary text-center fw-bold">Forgot Password</h2>
      <p class="text-muted text-center mb-3">
        Enter your email to reset password
      </p>

      <form @submit.prevent="sendReset">

        <input
          v-model="email"
          class="form-control mb-2"
          placeholder="Email"
        />

        <small v-if="error" class="text-danger">{{ error }}</small>

        <div v-if="success" class="alert alert-success mt-2">
          {{ success }}
        </div>

        <button class="btn btn-primary w-100 mt-3" :disabled="loading">
          <span v-if="loading">Sending...</span>
          <span v-else>Send Reset Link</span>
        </button>

      </form>

      <div class="text-center mt-3">
        <router-link to="/login">Back to Login</router-link>
      </div>

    </div>

  </div>
</template>

<script setup lang="ts">
import { ref } from "vue"
import api from "../services/api"

const email = ref("")
const loading = ref(false)
const error = ref("")
const success = ref("")

const sendReset = async () => {
  error.value = ""
  success.value = ""

  if (!email.value) {
    error.value = "Email is required"
    return
  }

  try {
    loading.value = true

    await api.post("/auth/forgot-password", {
      email: email.value,
    })

    success.value = "Reset link sent to your email"

  } catch (err: any) {
    error.value =
      err.response?.data?.message || "Failed to send email"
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
}
</style>