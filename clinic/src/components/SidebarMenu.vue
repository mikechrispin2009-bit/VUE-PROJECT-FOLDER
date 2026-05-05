<template>
  <div class="sidebar">
    <div class="logo">GREEN FIELD CLINIC</div>
    <div class="menu">
      <button v-for="item in menuItems" :key="item.route"
              :class="{ active: $route.path === item.route }"
              @click="$router.push(item.route)">
        {{ item.label }}
      </button>
    </div>
    <button class="sync-btn" @click="syncOffline">Sync (offline)</button>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const menuItems = [
  { label: 'Dashboard', route: '/' },
  { label: 'Patients', route: '/patients' },
  { label: 'Queue Status', route: '/queue' },
  { label: 'Health Guide', route: '/game' }
]
const syncOffline = () => alert('Demo: data already saved locally')
</script>