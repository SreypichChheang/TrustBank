<template>
  <div class="auth-page d-flex align-items-center justify-content-center">

    <div class="auth-card shadow-lg">

      <h2 class="text-primary text-center fw-bold">
        Reset Password
      </h2>

      <form @submit.prevent="resetPassword">

        <input
          v-model="password"
          type="password"
          class="form-control mb-2"
          placeholder="New Password"
        />

        <input
          v-model="confirmPassword"
          type="password"
          class="form-control mb-2"
          placeholder="Confirm Password"
        />

        <small v-if="error" class="text-danger">{{ error }}</small>

        <button class="btn btn-primary w-100 mt-3" :disabled="loading">
          Reset Password
        </button>

      </form>

    </div>

  </div>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { useRoute, useRouter } from "vue-router"
import api from "../services/api"

const route = useRoute()
const router = useRouter()

const token = route.query.token

const password = ref("")
const confirmPassword = ref("")
const loading = ref(false)
const error = ref("")

const resetPassword = async () => {
  error.value = ""

  if (password.value !== confirmPassword.value) {
    error.value = "Passwords do not match"
    return
  }

  try {
    loading.value = true

    await api.post("/auth/reset-password", {
      token,
      password: password.value,
    })

    alert("Password reset successful")

    router.push("/login")

  } catch (err: any) {
    error.value =
      err.response?.data?.message || "Reset failed"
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