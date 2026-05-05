import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '../components/Dashboard.vue'
import PatientTable from '../components/PatientTable.vue'
import QueueStatus from '../components/QueueStatus.vue'
import HealthGuide from '../components/HealthGuide.vue'

const routes = [
  { path: '/', name: 'Dashboard', component: Dashboard },
  { path: '/patients', name: 'Patients', component: PatientTable },
  { path: '/queue', name: 'Queue', component: QueueStatus },
  { path: '/game', name: 'Game', component: HealthGuide }
]

const router = createRouter({ history: createWebHistory(), routes })
export default router