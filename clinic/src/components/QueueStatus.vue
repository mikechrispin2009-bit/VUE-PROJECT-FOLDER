<template>
  <div class="dashboard">
    <h2>Queue Status</h2>
    <input type="text" v-model="searchPhone" placeholder="Enter phone number">
    <button @click="findPatient">Search</button>
    <div v-if="foundPatient">
      <p><strong>Name:</strong> {{ foundPatient.name }}</p>
      <p><strong>Queue Number:</strong> {{ foundPatient.queueNumber }}</p>
      <p><strong>Status:</strong> {{ foundPatient.status }}</p>
    </div>
    <div v-else-if="searched" class="alert-failure">No patient found with that phone number</div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useClinicStore } from '../stores/clinicStore'
const store = useClinicStore()
const searchPhone = ref('')
const foundPatient = ref(null)
const searched = ref(false)

const findPatient = () => {
  searched.value = true
  foundPatient.value = store.patients.find(p => p.phone === searchPhone.value) || null
}
</script>