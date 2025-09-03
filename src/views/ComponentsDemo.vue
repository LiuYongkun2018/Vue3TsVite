<template>
  <div class="components-demo">
    <div class="demo-section">
      <h2 class="demo-title">组件通信 Demo</h2>
      
      <!-- Props 和 Emits -->
      <div class="demo-content">
        <h3>1. Props 和 Emits (父子组件通信)</h3>
        <div class="parent-component">
          <h4>父组件</h4>
          <p>父组件的消息: {{ parentMessage }}</p>
          <p>来自子组件的消息: {{ messageFromChild }}</p>
          <input v-model="parentMessage" placeholder="修改传递给子组件的消息" />
          
          <PropsEmitsChild
            :message="parentMessage"
            :count="parentCount"
            @update-message="handleChildMessage"
            @increment="handleIncrement"
          />
        </div>
      </div>
    </div>

    <div class="demo-section">
      <!-- v-model 组件 -->
      <div class="demo-content">
        <h3>2. v-model 双向绑定</h3>
        <p>当前值: {{ modelValue }}</p>
        <CustomInput v-model="modelValue" placeholder="自定义输入组件" />
        
        <p>用户信息:</p>
        <p>姓名: {{ userForm.name }}, 邮箱: {{ userForm.email }}</p>
        <UserForm v-model:name="userForm.name" v-model:email="userForm.email" />
      </div>
    </div>

    <div class="demo-section">
      <!-- Provide/Inject -->
      <div class="demo-content">
        <h3>3. Provide/Inject (跨层级组件通信)</h3>
        <div class="provider-component">
          <h4>Provider 组件 (祖父)</h4>
          <p>主题: {{ providerTheme }}</p>
          <p>用户: {{ providerUser.name }}</p>
          <button @click="toggleProviderTheme">切换主题</button>
          <input v-model="providerUser.name" placeholder="修改用户名" />
          
          <ProvideInjectParent />
        </div>
      </div>
    </div>

    <div class="demo-section">
      <!-- 插槽 -->
      <div class="demo-content">
        <h3>4. 插槽 (Slots)</h3>
        
        <h4>默认插槽:</h4>
        <SlotCard>
          <p>这是插入到默认插槽的内容</p>
          <button>插槽中的按钮</button>
        </SlotCard>

        <h4>具名插槽:</h4>
        <SlotCard>
          <template #header>
            <h3 style="color: #409eff;">自定义标题</h3>
          </template>
          
          <p>这是主要内容区域</p>
          
          <template #footer>
            <button>确定</button>
            <button>取消</button>
          </template>
        </SlotCard>

        <h4>作用域插槽:</h4>
        <UserList>
          <template #user="{ user, index }">
            <div class="custom-user-item">
              <strong>{{ index + 1 }}. {{ user.name }}</strong>
              <span>({{ user.role }})</span>
              <small>{{ user.email }}</small>
            </div>
          </template>
        </UserList>
      </div>
    </div>

    <div class="demo-section">
      <!-- 事件总线模拟 -->
      <div class="demo-content">
        <h3>5. 事件通信 (兄弟组件)</h3>
        <div class="siblings-container">
          <EventSibling1 />
          <EventSibling2 />
        </div>
      </div>
    </div>

    <div class="demo-section">
      <!-- Ref 和 expose -->
      <div class="demo-content">
        <h3>6. 组件引用 (ref 和 defineExpose)</h3>
        <p>通过ref直接调用子组件方法:</p>
        <button @click="callChildMethod">调用子组件的方法</button>
        <button @click="getChildData">获取子组件的数据</button>
        <p v-if="childData">子组件数据: {{ childData }}</p>
        
        <RefExposeChild ref="childRef" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, provide } from 'vue'
import PropsEmitsChild from '@/components/PropsEmitsChild.vue'
import CustomInput from '@/components/CustomInput.vue'
import UserForm from '@/components/UserForm.vue'
import ProvideInjectParent from '@/components/ProvideInjectParent.vue'
import SlotCard from '@/components/SlotCard.vue'
import UserList from '@/components/UserList.vue'
import EventSibling1 from '@/components/EventSibling1.vue'
import EventSibling2 from '@/components/EventSibling2.vue'
import RefExposeChild from '@/components/RefExposeChild.vue'

// Props/Emits 示例数据
const parentMessage = ref('来自父组件的消息')
const parentCount = ref(0)
const messageFromChild = ref('')

// v-model 示例数据
const modelValue = ref('')
const userForm = reactive({
  name: '张三',
  email: 'zhangsan@example.com'
})

// Provide/Inject 示例数据
const providerTheme = ref<'light' | 'dark'>('light')
const providerUser = reactive({
  name: '管理员',
  role: 'admin'
})

// Ref 示例
const childRef = ref()
const childData = ref('')

// 方法
const handleChildMessage = (message: string) => {
  messageFromChild.value = message
}

const handleIncrement = () => {
  parentCount.value++
}

const toggleProviderTheme = () => {
  providerTheme.value = providerTheme.value === 'light' ? 'dark' : 'light'
}

const callChildMethod = () => {
  if (childRef.value) {
    childRef.value.doSomething()
  }
}

const getChildData = () => {
  if (childRef.value) {
    childData.value = JSON.stringify(childRef.value.getData())
  }
}

// 提供数据给后代组件
provide('theme', providerTheme)
provide('user', providerUser)
</script>

<style scoped>
h3 {
  color: #409eff;
  margin-bottom: 15px;
}

h4 {
  color: #666;
  margin: 15px 0 10px 0;
}

.parent-component,
.provider-component {
  padding: 15px;
  background-color: #f9f9f9;
  border-radius: 8px;
  margin: 15px 0;
}

.siblings-container {
  display: flex;
  gap: 20px;
  margin: 15px 0;
}

.custom-user-item {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 10px;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  background-color: #f9f9f9;
  margin-bottom: 10px;
}

.custom-user-item strong {
  color: #2c3e50;
}

.custom-user-item span {
  color: #409eff;
  font-size: 14px;
}

.custom-user-item small {
  color: #666;
  font-size: 12px;
}

button {
  margin: 5px;
}

input {
  margin: 5px;
  display: block;
  margin-bottom: 15px;
}
</style>
