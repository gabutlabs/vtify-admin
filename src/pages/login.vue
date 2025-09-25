<route lang="yaml">
meta:
  layout: auth-layout
  guestOnly: true
</route>
<style scoped>
a {
  text-decoration: none;
}
</style>
<template>
  <v-card class="pa-4">
    <v-card-text class="pt-2">
      <h4 class="text-h4 mb-1">Welcome to Vtify! 👋🏻</h4>
      <p class="mb-0">Please sign-in to your account and start the adventure</p>
    </v-card-text>

    <v-card-text>
      <v-form>
        <v-row>
          <v-col cols="12">
            <v-text-field label="Email" class="mb-2"></v-text-field>
          </v-col>
          <v-col cols="12">
            <v-text-field
              label="Password"
              :type="isPasswordVisible ? 'text' : 'password'"
              autocomplete="password"
              :append-inner-icon="isPasswordVisible ? 'mdi-eye-off' : 'mdi-eye'"
              @click:append-inner="isPasswordVisible = !isPasswordVisible"
            ></v-text-field>
            <div class="d-flex justify-end my-6">
              <router-link class="text-primary" to="/forgot-password">
                Forgot Password?
              </router-link>
            </div>
            <v-btn
              block
              color="primary"
              class="mt-4"
              rounded="lg"
              @click="() => state.login('token')"
              >Masuk</v-btn
            >
          </v-col>
          <v-col cols="12" class="text-center text-base">
            <span>New on our platform?</span>
            <router-link class="text-primary ms-2" to="/register">
              Create an account
            </router-link>
          </v-col>
        </v-row>
      </v-form>
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
import { useAuthStore } from "@/stores/auth";
const isPasswordVisible = ref(false);
// Script untuk halaman login Anda
const form = ref({
  email: "",
  password: "",
  remember: false,
});

const state = useAuthStore();
</script>
