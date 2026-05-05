<template>
  <div class="container">
    <SidebarMenu />
    <div class="main">
      <div class="topbar">
        <div>{{ onlineStatus }}</div>
        <div>{{ currentDateTime }}</div>
        <div>Receptionist</div>
      </div>
      <router-view />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import SidebarMenu from './components/SidebarMenu.vue'
import { useClinicStore } from './stores/clinicStore'

const onlineStatus = ref('Offline mode')
const currentDateTime = ref('')
const store = useClinicStore()

let interval
const updateDateTime = () => {
  const now = new Date()
  currentDateTime.value = `${now.getDate()}/${now.getMonth()+1}/${now.getFullYear()} , ${now.getHours()}:${now.getMinutes()}`
}
onMounted(() => {
  updateDateTime()
  interval = setInterval(updateDateTime, 60000)
  store.loadFromLocalStorage()
})
onUnmounted(() => clearInterval(interval))
</script>