<template>
  <input
    :value="modelValue"
    @input="updateValue"
    :placeholder="placeholder"
    class="custom-input"
  />
</template>

<script setup lang="ts">
// Props
interface Props {
  modelValue: string
  placeholder?: string
}

const props = defineProps<Props>()

// Emits
const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

// 方法
const updateValue = (event: Event) => {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}
</script>

<style scoped>
.custom-input {
  padding: 8px 12px;
  border: 2px solid #409eff;
  border-radius: 4px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.3s;
}

.custom-input:focus {
  border-color: #67c23a;
  box-shadow: 0 0 0 2px rgba(103, 194, 58, 0.2);
}
</style>
