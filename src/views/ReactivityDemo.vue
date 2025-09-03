<template>
  <div class="reactivity-demo">
    <div class="demo-section">
      <h2 class="demo-title">响应式系统 Demo</h2>
      
      <!-- ref 示例 -->
      <div class="demo-content">
        <h3>1. ref() - 基本数据类型响应式</h3>
        <p>计数器: {{ count }}</p>
        <p>消息: {{ message }}</p>
        <button @click="increment">增加计数</button>
        <button @click="updateMessage">更新消息</button>
        <input v-model="message" placeholder="输入新消息" />
      </div>
    </div>

    <div class="demo-section">
      <!-- reactive 示例 -->
      <div class="demo-content">
        <h3>2. reactive() - 对象响应式</h3>
        <p>用户信息:</p>
        <ul>
          <li>姓名: {{ user.name }}</li>
          <li>年龄: {{ user.age }}</li>
          <li>邮箱: {{ user.email }}</li>
        </ul>
        <div>
          <input v-model="user.name" placeholder="姓名" />
          <input v-model.number="user.age" type="number" placeholder="年龄" />
          <input v-model="user.email" placeholder="邮箱" />
        </div>
      </div>
    </div>

    <div class="demo-section">
      <!-- toRefs 示例 -->
      <div class="demo-content">
        <h3>3. toRefs() - 解构响应式对象</h3>
        <p>产品信息 (使用toRefs解构):</p>
        <ul>
          <li>名称: {{ name }}</li>
          <li>价格: ¥{{ price }}</li>
          <li>库存: {{ stock }}</li>
        </ul>
        <div>
          <button @click="updateProduct">更新产品信息</button>
          <button @click="increaseStock">增加库存</button>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <!-- readonly 示例 -->
      <div class="demo-content">
        <h3>4. readonly() - 只读响应式</h3>
        <p>只读配置:</p>
        <ul>
          <li>应用名称: {{ readonlyConfig.appName }}</li>
          <li>版本: {{ readonlyConfig.version }}</li>
          <li>环境: {{ readonlyConfig.env }}</li>
        </ul>
        <p style="color: red;">注意: 这些值是只读的，不能直接修改</p>
        <button @click="tryModifyReadonly">尝试修改只读数据</button>
      </div>
    </div>

    <div class="demo-section">
      <!-- shallowRef 和 shallowReactive 示例 -->
      <div class="demo-content">
        <h3>5. 浅层响应式 - shallowRef & shallowReactive</h3>
        <div style="display: flex; gap: 20px;">
          <div>
            <h4>shallowRef示例:</h4>
            <p>深层对象: {{ JSON.stringify(shallowRefObj.value) }}</p>
            <button @click="updateShallowRef">更新整个对象 (触发响应)</button>
            <button @click="updateShallowRefDeep">更新对象属性 (不触发响应)</button>
          </div>
          <div>
            <h4>shallowReactive示例:</h4>
            <p>用户: {{ shallowUser.name }} - {{ shallowUser.profile.bio }}</p>
            <button @click="updateShallowUserName">更新姓名 (触发响应)</button>
            <button @click="updateShallowUserBio">更新简介 (不触发响应)</button>
          </div>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <!-- isRef, isReactive 等工具函数 -->
      <div class="demo-content">
        <h3>6. 响应式工具函数</h3>
        <ul>
          <li>isRef(count): {{ isRef(count) }}</li>
          <li>isReactive(user): {{ isReactive(user) }}</li>
          <li>isReadonly(readonlyConfig): {{ isReadonly(readonlyConfig) }}</li>
          <li>isProxy(user): {{ isProxy(user) }}</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { 
  ref, 
  reactive, 
  toRefs, 
  readonly, 
  shallowRef, 
  shallowReactive,
  isRef,
  isReactive,
  isReadonly,
  isProxy
} from 'vue'

// ref 示例
const count = ref(0)
const message = ref('Hello Vue3!')

const increment = () => {
  count.value++
}

const updateMessage = () => {
  message.value = `更新时间: ${new Date().toLocaleTimeString()}`
}

// reactive 示例
const user = reactive({
  name: '张三',
  age: 25,
  email: 'zhangsan@example.com'
})

// toRefs 示例
const product = reactive({
  name: 'iPhone 15',
  price: 6999,
  stock: 100
})

const { name, price, stock } = toRefs(product)

const updateProduct = () => {
  product.name = 'iPhone 15 Pro'
  product.price = 8999
}

const increaseStock = () => {
  stock.value += 10
}

// readonly 示例
const config = reactive({
  appName: 'Vue3学习应用',
  version: '1.0.0',
  env: 'development'
})

const readonlyConfig = readonly(config)

const tryModifyReadonly = () => {
  try {
    // 这会在开发环境中发出警告
    // readonlyConfig.appName = '修改后的名称'
    console.warn('Cannot modify readonly data')
    alert('只读数据不能被修改!')
  } catch (error) {
    console.error(error)
  }
}

// shallowRef 示例
const shallowRefObj = shallowRef({
  name: '浅层对象',
  nested: {
    value: 1
  }
})

const updateShallowRef = () => {
  // 替换整个对象会触发响应式
  shallowRefObj.value = {
    name: '新的浅层对象',
    nested: {
      value: 100
    }
  }
}

const updateShallowRefDeep = () => {
  // 修改深层属性不会触发响应式
  shallowRefObj.value.nested.value++
  console.log('深层属性已修改，但视图不会更新')
}

// shallowReactive 示例
const shallowUser = shallowReactive({
  name: '李四',
  profile: {
    bio: '这是个人简介'
  }
})

const updateShallowUserName = () => {
  // 修改第一层属性会触发响应式
  shallowUser.name = '李四-' + Date.now()
}

const updateShallowUserBio = () => {
  // 修改深层属性不会触发响应式
  shallowUser.profile.bio = '更新的简介-' + Date.now()
  console.log('深层属性已修改，但视图不会更新')
}
</script>

<style scoped>
h3 {
  color: #409eff;
  margin-bottom: 15px;
}

h4 {
  color: #666;
  margin-bottom: 10px;
}

ul {
  margin: 10px 0;
}

li {
  margin-bottom: 5px;
}

input {
  margin: 5px;
  width: 150px;
}

button {
  margin: 5px;
}

.demo-content > div {
  margin: 15px 0;
}
</style>
