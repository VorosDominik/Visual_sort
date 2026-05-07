<template>
  <div class="bars">
    <div
      v-for="(value, index) in array"
      :key="index"
      class="bar"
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
  background: #42b883;
  transition: height 0.3s ease;
}

</style>