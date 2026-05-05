<template>
  <div class="dashboard">
    <h2>Patient List</h2>
    <table>
      <thead><tr><th>Queue#</th><th>Name</th><th>Phone</th><th>Reason</th><th>Symptoms</th><th>Status</th><th>Action</th></tr></thead>
      <tbody>
        <tr v-for="p in store.patients" :key="p.id">
          <td>{{ p.queueNumber }}</td>
          <td>{{ p.name }}</td>
          <td>{{ p.phone }}</td>
          <td>{{ p.reason }}</td>
          <td>{{ p.symptoms.join(', ') || '-' }}</td>
          <td>
            <select :value="p.status" @change="updateStatus(p.id, $event.target.value)">
              <option>Checked_in</option><option>Waiting</option><option>Completed</option>
            </select>
           </td>
          <td><button @click="cancel(p.id)" style="background:#dc3545;">Cancel</button></td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { useClinicStore } from '../stores/clinicStore'
const store = useClinicStore()
const cancel = (id) => { if (confirm('Cancel registration?')) store.cancelRegistration(id) }
const updateStatus = (id, newStatus) => store.updatePatientStatus(id, newStatus)
</script>