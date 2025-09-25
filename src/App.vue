<template>
  <v-app :theme="state.theme">
    <router-view />
  </v-app>
</template>

<script lang="ts" setup>
import { useAppStore } from "./stores/app";

const state = useAppStore();
</script>
