<template>
  <div class="bars">
    <div
      v-for="(value, index) in array"
      :key="index"
      class="bar"
      :class="{
        comparing: comparing.includes(index),
        fixed: fixed.includes(index)
      }"
      :style="{ height: value + 'px' }"
    />
  </div>
</template>

<script setup>
/* eslint-disable */
defineProps({
  array: {
    type: Array,
    default: () => []
  },
  comparing: {
    type: Array,
    default: () => []
  },
  fixed: {
    type: Array,
    default: () => []
  }
})
</script>

<style scoped>
.bars {
  display: flex;
  align-items: flex-end;
  height: 300px;
  gap: 4px;
}

.bar {
  width: 10px;
  background: #f1c40f;
  transition: height 0.3s ease, background 0.2s ease;
}

.bar.fixed {
  background: #2ecc71;
}

.bar.comparing {
  background: #ff6b6b;
}
</style>