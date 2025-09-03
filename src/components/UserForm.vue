<template>
  <div class="user-form">
    <div class="form-group">
      <label>姓名:</label>
      <input :value="name" @input="updateName" placeholder="输入姓名" />
    </div>
    <div class="form-group">
      <label>邮箱:</label>
      <input :value="email" @input="updateEmail" placeholder="输入邮箱" />
    </div>
  </div>
</template>

<script setup lang="ts">
// Props
interface Props {
  name: string
  email: string
}

const props = defineProps<Props>()

// Emits
const emit = defineEmits<{
  'update:name': [value: string]
  'update:email': [value: string]
}>()

// 方法
const updateName = (event: Event) => {
  const target = event.target as HTMLInputElement
  emit('update:name', target.value)
}

const updateEmail = (event: Event) => {
  const target = event.target as HTMLInputElement
  emit('update:email', target.value)
}
</script>

<style scoped>
.user-form {
  padding: 15px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  background-color: #f9f9f9;
  margin: 10px 0;
}

.form-group {
  margin-bottom: 10px;
}

.form-group label {
  display: inline-block;
  width: 60px;
  font-weight: bold;
  margin-right: 10px;
}

.form-group input {
  padding: 6px 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  width: 200px;
}
</style>
