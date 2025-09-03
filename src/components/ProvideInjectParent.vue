<template>
  <div class="provide-inject-parent">
    <h5>中间层组件 (Parent)</h5>
    <p>这个组件不直接使用inject的数据，只是传递</p>
    <ProvideInjectChild />
  </div>
</template>

<script setup lang="ts">
import ProvideInjectChild from './ProvideInjectChild.vue'
</script>

<style scoped>
.provide-inject-parent {
  padding: 15px;
  border: 2px dashed #67c23a;
  border-radius: 8px;
  margin: 15px 0;
  background-color: #f0f9ff;
}

h5 {
  color: #67c23a;
  margin-bottom: 10px;
}
</style>
