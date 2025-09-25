<template>
  <v-toolbar
    density="comfortable"
    :color="state.theme == 'light' ? 'white' : '#2C303A'"
    :title="title"
    elevation="1"
    rounded
  >
    <template v-slot:append>
      <slot name="append" />
    </template>
  </v-toolbar>
  <v-sheet width="100%">
    <slot />
  </v-sheet>
</template>
<script setup lang="ts">
import { useAppStore } from "@/stores/app";

defineProps<{
  title: string; // Optional string prop
}>();
const state = useAppStore();
</script>
