<template>
 <div class="container">
    <button @click="generateArray">Új tömb</button>

    <div class="bars">
      <div
        v-for="(value, index) in array"
        :key="index"
        class="bar"
        :style="{ height: value + 'px' }"
      />
    </div>
  </div>
</template>


<script setup>
import { ref } from "vue"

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

.bars {
  display: flex;
  align-items: flex-end;
  height: 300px;
  gap: 4px;
}

.bar {
  width: 10px;
  background: #42b883;
}
</style>
