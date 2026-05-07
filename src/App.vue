<template>
 <div class="container">
    <button @click="generateArray">Új tömb</button>
    <select v-model="algorithm">
      <option value="bubble">Bubble Sort</option>
      <option value="insertion">Insertion Sort</option>
      <option value="selection">Selection Sort</option>
      <option value="merge">Merge Sort</option>
      <option value="quick">Quick Sort</option>
      <option value="tim">TimSort</option>
    </select>
    <button @click="startSort" :disabled="isSorting">Start {{ algorithmLabel }}</button>
    <button @click="stopSort" :disabled="!isSorting">Stop</button>
    
    <div>Sebesség: {{ speed }}ms</div>
    <input v-model.number="speed" type="range" min="10" max="500" />

    <ArrayVisualizer :array="array" :comparing="comparing" :fixed="fixed" :swapped="swapped" />
  </div>
</template>

<script setup>
import { ref, computed } from "vue"
import ArrayVisualizer from "./components/ArrayVisualizer.vue"
import { bubbleSort } from "./components/algorithms/bubbleSort.js"
import { insertionSort } from "./components/algorithms/insertionSort.js"
import { selectionSort } from "./components/algorithms/selectionSort.js"
import { mergeSort } from "./components/algorithms/mergeSort.js"
import { quickSort } from "./components/algorithms/quickSort.js"
import { timSort } from "./components/algorithms/timSort.js"

const array = ref([])
const size = 30
const speed = ref(100)
const isSorting = ref(false)
const comparing = ref([])
const fixed = ref([])
const swapped = ref(false)
const algorithm = ref("bubble")

const algorithmLabel = computed(() => {
  if (algorithm.value === "insertion") return "Insertion Sort"
  if (algorithm.value === "selection") return "Selection Sort"
  if (algorithm.value === "merge") return "Merge Sort"
  if (algorithm.value === "quick") return "Quick Sort"
  if (algorithm.value === "tim") return "TimSort"
  return "Bubble Sort"
})



function generateArray() {
  array.value = Array.from({ length: size }, () =>
    Math.floor(Math.random() * 100) + 5
  )
  comparing.value = []
  fixed.value = []
  swapped.value = false
}

async function startSort() {
  if (isSorting.value) return
  
  isSorting.value = true
  const steps = algorithm.value === "insertion"
    ? insertionSort(array.value)
    : algorithm.value === "selection"
    ? selectionSort(array.value)
    : algorithm.value === "merge"
    ? mergeSort(array.value)
    : algorithm.value === "quick"
    ? quickSort(array.value)
    : algorithm.value === "tim"
    ? timSort(array.value)
    : bubbleSort(array.value)
  
  for (let i = 0; i < steps.length; i++) {
    await new Promise(resolve => setTimeout(resolve, speed.value))
    
    if (!isSorting.value) break 
    
    array.value = steps[i].array
    comparing.value = steps[i].comparing
    fixed.value = steps[i].fixed || []
    swapped.value = !!steps[i].swapped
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
