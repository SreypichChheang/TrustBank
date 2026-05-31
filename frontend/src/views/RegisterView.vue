<template>
  <div class="container-fluid min-vh-100 d-flex align-items-center justify-content-center bg-light">

    <div class="row shadow-lg rounded overflow-hidden register-box">

      <!-- Image -->
      <div class="col-md-6 d-none d-md-block p-0">
        <div class="register-image h-100"></div>
      </div>

      <!-- Form -->
      <div class="col-md-6 bg-white p-5 d-flex align-items-center">

        <div class="w-100">

          <h2 class="text-primary fw-bold">Create Account</h2>
          <p class="text-muted mb-4">Fill in your details to register</p>

          <form @submit.prevent="register">

            <!-- Name -->
            <input
              v-model="form.name"
              class="form-control mb-1 input-style"
              placeholder="Full Name"
            />
            <small v-if="errors.name" class="text-danger">{{ errors.name }}</small>

            <!-- Email -->
            <input
              v-model="form.email"
              class="form-control mt-3 mb-1 input-style"
              placeholder="Email"
            />
            <small v-if="errors.email" class="text-danger">{{ errors.email }}</small>

            <!-- Password -->
            <input
              v-model="form.password"
              type="password"
              class="form-control mt-3 mb-1 input-style"
              placeholder="Password"
            />
            <small v-if="errors.password" class="text-danger">{{ errors.password }}</small>

            <!-- Confirm Password -->
            <input
              v-model="form.confirmPassword"
              type="password"
              class="form-control mt-3 mb-1 input-style"
              placeholder="Confirm Password"
            />
            <small v-if="errors.confirmPassword" class="text-danger">
              {{ errors.confirmPassword }}
            </small>

            <!-- API Error -->
            <div v-if="apiError" class="alert alert-danger mt-3">
              {{ apiError }}
            </div>

            <!-- Button -->
            <button
              class="btn btn-primary w-100 btn-lg mt-4"
              :disabled="loading"
            >
              <span v-if="loading">Creating account...</span>
              <span v-else>Register</span>
            </button>

          </form>

        </div>

      </div>

    </div>

  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import api from '../services/api'

const form = reactive({
  name: '',
  email: '',
  password: '',
  confirmPassword: ''
})

const errors = reactive({
  name: '',
  email: '',
  password: '',
  confirmPassword: ''
})

const apiError = ref('')
const loading = ref(false)

/* ---------------- VALIDATION ---------------- */
const validate = () => {
  let valid = true

  errors.name = ''
  errors.email = ''
  errors.password = ''
  errors.confirmPassword = ''
  apiError.value = ''

  if (!form.name || form.name.length < 3) {
    errors.name = 'Name must be at least 3 characters'
    valid = false
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!form.email || !emailRegex.test(form.email)) {
    errors.email = 'Please enter a valid email'
    valid = false
  }

  if (!form.password || form.password.length < 6) {
    errors.password = 'Password must be at least 6 characters'
    valid = false
  }

  if (form.confirmPassword !== form.password) {
    errors.confirmPassword = 'Passwords do not match'
    valid = false
  }

  return valid
}

/* ---------------- REGISTER ---------------- */
const register = async () => {
  if (!validate()) return

  loading.value = true

  try {
    await api.post('/auth/register', {
      name: form.name,
      email: form.email,
      password: form.password
    })

    alert('Account created successfully!')

    // reset form
    form.name = ''
    form.email = ''
    form.password = ''
    form.confirmPassword = ''

  } catch (err: any) {
    apiError.value =
      err?.response?.data?.message || 'Registration failed. Please try again.'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.register-box {
  max-width: 900px;
  width: 100%;
}

.register-image {
  background: url("https://images.unsplash.com/photo-1521791136064-7986c2920216")
    center/cover no-repeat;
}

.input-style {
  border: 1px solid #cfe2ff;
  padding: 12px;
  border-radius: 10px;
}

.input-style:focus {
  border-color: #0d6efd;
  box-shadow: 0 0 0 0.2rem rgba(13,110,253,.25);
}
</style>