<template>
  <div class="dashboard">
    <h2>🏥 Health Guide – Help the Nurse reach the patient</h2>
    <div class="game-grid">
      <div v-for="(cell, idx) in flatGrid" :key="idx" 
           class="game-cell" 
           :class="{ npc: cell === 'N', 'patient-game': cell === 'P' }">
        {{ cell }}
      </div>
    </div>
    <div>
      <button @click="move('up')">▲ Up</button>
      <button @click="move('down')">▼ Down</button>
      <button @click="move('left')">◀ Left</button>
      <button @click="move('right')">▶ Right</button>
    </div>
    <div v-if="gameMessage" :class="gameMessageClass">{{ gameMessage }}</div>
  </div>
</template>

<script setup>
import { reactive, computed, ref } from 'vue'

const size = 5
let npc = { x: 0, y: 0 }
let patient = { x: 4, y: 4 }
const grid = reactive(Array(size).fill().map(() => Array(size).fill('')))

const updateGrid = () => {
  for (let i = 0; i < size; i++)
    for (let j = 0; j < size; j++)
      grid[i][j] = ''
  grid[npc.y][npc.x] = 'N'
  grid[patient.y][patient.x] = 'P'
}
updateGrid()

const flatGrid = computed(() => grid.flat())

const gameMessage = ref('')
const gameMessageClass = ref('')

const move = (direction) => {
  let newX = npc.x, newY = npc.y
  if (direction === 'up') newY--
  if (direction === 'down') newY++
  if (direction === 'left') newX--
  if (direction === 'right') newX++

  if (newX < 0 || newX >= size || newY < 0 || newY >= size) {
    gameMessage.value = '❌ You hit the wall! Game over.'
    gameMessageClass.value = 'alert-failure'
    return
  }
  npc = { x: newX, y: newY }
  updateGrid()

  if (npc.x === patient.x && npc.y === patient.y) {
    gameMessage.value = '🎉 SUCCESS! You reached the patient!'
    gameMessageClass.value = 'alert-success'
  } else {
    gameMessage.value = ''
  }
}
</script>