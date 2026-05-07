<template>
 <div class="container">
    <button @click="generateArray">Új tömb</button>
    <button @click="startSort" :disabled="isSorting">Start Bubble Sort</button>
    <button @click="stopSort" :disabled="!isSorting">Stop</button>
    
    <div>Sebesség: {{ speed }}ms</div>
    <input v-model.number="speed" type="range" min="10" max="500" />

    <ArrayVisualizer :array="array" :comparing="comparing" :fixed="fixed" />
  </div>
</template>

<script setup>
import { ref } from "vue"
import ArrayVisualizer from "./components/ArrayVisualizer.vue"
import { bubbleSort } from "./components/algorithms/bubbleSort.js"

const array = ref([])
const size = 30
const speed = ref(100)
const isSorting = ref(false)
const comparing = ref([])
const fixed = ref([])



function generateArray() {
  array.value = Array.from({ length: size }, () =>
    Math.floor(Math.random() * 100) + 5
  )
  comparing.value = []
  fixed.value = []
}

async function startSort() {
  if (isSorting.value) return
  
  isSorting.value = true
  const steps = bubbleSort(array.value)
  
  for (let i = 0; i < steps.length; i++) {
    await new Promise(resolve => setTimeout(resolve, speed.value))
    
    if (!isSorting.value) break 
    
    array.value = steps[i].array
    comparing.value = steps[i].comparing
    fixed.value = steps[i].fixed || []
  }

  if (isSorting.value) {
    comparing.value = []
  }

  isSorting.value = false
  
}

function stopSort() {
  isSorting.value = false
}

generateArray()
</script>


<style>
.container {
  padding: 20px;
  font-family: Arial, sans-serif;
}

button {
  padding: 10px 20px;
  margin: 5px;
  font-size: 14px;
  background: #42b883;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background 0.2s;
}

button:hover:not(:disabled) {
  background: #369070;
}

button:disabled {
  background: #ccc;
  cursor: not-allowed;
}

input[type="range"] {
  margin: 10px;
}

div {
  margin: 10px 0;
}
</style>
