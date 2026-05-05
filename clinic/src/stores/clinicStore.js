import { defineStore } from 'pinia'

export const useClinicStore = defineStore('clinic', {
  state: () => ({
    patients: [],
    nextQueueNumber: 1,
    symptomsList: ['Fever', 'Cough', 'Headache', 'Fatigue', 'Sore throat']
  }),
  actions: {
    loadFromLocalStorage() {
      const stored = localStorage.getItem('clinicPatients')
      if (stored) {
        this.patients = JSON.parse(stored)
        const max = this.patients.reduce((max, p) => Math.max(max, p.queueNumber), 0)
        this.nextQueueNumber = max + 1
      }
    },
    saveToLocalStorage() {
      localStorage.setItem('clinicPatients', JSON.stringify(this.patients))
    },
    addPatient(patientData) {
      const newPatient = {
        id: Date.now(),
        queueNumber: this.nextQueueNumber++,
        registeredAt: new Date().toLocaleString(),
        status: 'Checked_in',
        ...patientData
      }
      this.patients.push(newPatient)
      this.saveToLocalStorage()
      return newPatient.queueNumber
    },
    cancelRegistration(patientId) {
      this.patients = this.patients.filter(p => p.id !== patientId)
      this.saveToLocalStorage()
    },
    updatePatientStatus(patientId, newStatus) {
      const patient = this.patients.find(p => p.id === patientId)
      if (patient) patient.status = newStatus
      this.saveToLocalStorage()
    }
  }
})