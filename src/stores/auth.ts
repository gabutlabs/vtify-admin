import { defineStore } from "pinia";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    // Kita asumsikan token disimpan di localStorage saat login
    token: localStorage.getItem("token") || null,
    user: null, // Bisa diisi data user setelah login
  }),
  getters: {
    // Getter ini akan menjadi "pengecek status" utama kita
    isLoggedIn: (state) => !!state.token,
  },
  actions: {
    login(token: string) {
      this.token = token;
      localStorage.setItem("token", token);
    },
    logout() {
      this.token = null;
      localStorage.removeItem("token");
      // Arahkan ke halaman login
      // this.router.push('/login')
    },
  },
});
