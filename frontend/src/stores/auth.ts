import { defineStore } from 'pinia'

interface User {
  id: number
  name: string
  email: string
}

interface AuthState {
  token: string | null
  user: User | null
}

export const useAuthStore =
defineStore('auth', {

  state: (): AuthState => ({

    token:
      localStorage.getItem('token'),

    user:
      JSON.parse(
        localStorage.getItem('user')
        || 'null',
      ),

  }),

  getters: {

    isAuthenticated: (state) =>
      !!state.token,

    currentUser: (state) =>
      state.user,

  },

  actions: {

    setToken(token: string) {

      this.token = token

      localStorage.setItem(
        'token',
        token,
      )
    },

    setUser(user: User) {

      this.user = user

      localStorage.setItem(
        'user',
        JSON.stringify(user),
      )
    },

    login(
      token: string,
      user: User,
    ) {

      this.setToken(token)

      this.setUser(user)
    },

    logout() {

      this.token = null

      this.user = null

      localStorage.removeItem(
        'token',
      )

      localStorage.removeItem(
        'user',
      )
    },
  },
})