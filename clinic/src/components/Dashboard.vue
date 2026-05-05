<template>
  <div class="dashboard">
    <h1>Dashboard</h1>
    <p>Quick overview of today's info</p>

    <div class="cards">
      <div class="card">Checked in<span>{{ checkedInCount }}</span></div>
      <div class="card">Waiting<span>{{ waitingCount }}</span></div>
      <div class="card">Total Patients<span>{{ store.patients.length }}</span></div>
    </div>

    <div class="form-box">
      <h3 v-if="!registered">Quick check‑in</h3>
      <h3 v-else>✅ Registration complete</h3>

      <div v-if="!registered">
        <div class="form-grid">
          <div><label>Full name</label><input type="text" v-model="fullName" placeholder="Enter full name"></div>
          <div><label>Phone number</label><input type="text" v-model="phone" placeholder="Enter phone number"></div>
          <div><label>Date of birth</label><input type="date" v-model="dob"></div>
          <div><label>Gender</label><select v-model="gender"><option>Male</option><option>Female</option></select></div>
          <div><label>Reason to visit</label><select v-model="reason"><option>Consultation</option><option>Checkup</option></select></div>
          <div>
            <label>Symptoms</label>
            <div class="status">
              <label v-for="symptom in store.symptomsList" :key="symptom">
                <input type="checkbox" :value="symptom" v-model="selectedSymptoms"> {{ symptom }}
              </label>
            </div>
          </div>
        </div>
        <div class="actions">
          <button class="btn primary" @click="submitCheckIn">Check_in patient</button>
          <button class="btn secondary" @click="clearForm">Clear</button>
        </div>
        <div v-if="errorMsg" class="alert-failure">{{ errorMsg }}</div>
      </div>

      <div v-else>
        <p>Your queue number is: <strong>{{ latestQueueNumber }}</strong></p>
        <button class="btn secondary" @click="resetForm">New Check‑in</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useClinicStore } from '../stores/clinicStore'

const store = useClinicStore()
const registered = ref(false)
const latestQueueNumber = ref(null)
const errorMsg = ref('')

const fullName = ref('')
const phone = ref('')
const dob = ref('')
const gender = ref('Male')
const reason = ref('Consultation')
const selectedSymptoms = ref([])

const checkedInCount = computed(() => store.patients.filter(p => p.status === 'Checked_in').length)
const waitingCount = computed(() => store.patients.filter(p => p.status === 'Waiting').length)

const validateForm = () => {
  if (!fullName.value.trim()) return 'Full name is required'
  if (!phone.value.trim()) return 'Phone number is required'
  if (!/^\d{10,}$/.test(phone.value.replace(/\D/g, ''))) return 'Enter a valid phone number (at least 10 digits)'
  return null
}

const submitCheckIn = () => {
  errorMsg.value = ''
  const err = validateForm()
  if (err) {
    errorMsg.value = err
    return
  }
  const newPatient = {
    name: fullName.value,
    phone: phone.value,
    dob: dob.value,
    gender: gender.value,
    reason: reason.value,
    symptoms: [...selectedSymptoms.value]
  }
  const queueNum = store.addPatient(newPatient)
  latestQueueNumber.value = queueNum
  registered.value = true
}

const clearForm = () => {
  fullName.value = ''
  phone.value = ''
  dob.value = ''
  gender.value = 'Male'
  reason.value = 'Consultation'
  selectedSymptoms.value = []
  errorMsg.value = ''
}

const resetForm = () => {
  registered.value = false
  clearForm()
}
</script>