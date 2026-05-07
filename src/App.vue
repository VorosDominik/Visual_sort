<template>
 <div class="container">
    <button @click="generateArray">Új tömb</button>

    <ArrayVisualizer :array="array" />
  </div>
</template>

<script setup>
import { ref } from "vue"
import ArrayVisualizer from "./components/ArrayVisualizer.vue"

const array = ref([])
const size = 30

function generateArray() {
  array.value = Array.from({ length: size }, () =>
    Math.floor(Math.random() * 100) + 5
  )
}

generateArray()
</script>


<style>
.container {
  padding: 20px;
}
</style>
