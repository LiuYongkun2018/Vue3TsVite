<template>
  <div class="typescript-practice-demo">
    <div class="demo-section">
      <h2 class="demo-title">TypeScript 实践练习 Demo</h2>
      
      <!-- 项目练习1: 任务管理系统 -->
      <div class="demo-content">
        <h3>1. 任务管理系统 (Task Management System)</h3>
        <div class="code-demo">
          <h4>实践目标: 使用接口、枚举、泛型构建任务管理系统</h4>
          <div class="task-management">
            <div class="task-input">
              <h5>添加新任务:</h5>
              <div class="input-group">
                <input v-model="newTask.title" placeholder="任务标题" />
                <textarea v-model="newTask.description" placeholder="任务描述"></textarea>
                <select v-model="newTask.priority">
                  <option v-for="priority in Object.values(TaskPriority)" :key="priority" :value="priority">
                    {{ priority }}
                  </option>
                </select>
                <select v-model="newTask.category">
                  <option v-for="category in categories" :key="category.id" :value="category.id">
                    {{ category.name }}
                  </option>
                </select>
                <button @click="addTask">添加任务</button>
              </div>
            </div>

            <div class="task-filters">
              <h5>筛选任务:</h5>
              <div class="filter-group">
                <select v-model="taskFilter.status">
                  <option value="">所有状态</option>
                  <option v-for="status in Object.values(TaskStatus)" :key="status" :value="status">
                    {{ status }}
                  </option>
                </select>
                <select v-model="taskFilter.priority">
                  <option value="">所有优先级</option>
                  <option v-for="priority in Object.values(TaskPriority)" :key="priority" :value="priority">
                    {{ priority }}
                  </option>
                </select>
                <button @click="resetFilters">重置筛选</button>
              </div>
            </div>

            <div class="task-list">
              <h5>任务列表 ({{ filteredTasks.length }} 个任务):</h5>
              <div v-for="task in filteredTasks" :key="task.id" class="task-item">
                <div class="task-header">
                  <h6>{{ task.title }}</h6>
                  <div class="task-badges">
                    <span :class="['priority-badge', task.priority.toLowerCase()]">{{ task.priority }}</span>
                    <span :class="['status-badge', task.status.toLowerCase()]">{{ task.status }}</span>
                  </div>
                </div>
                <p class="task-description">{{ task.description }}</p>
                <div class="task-meta">
                  <span>分类: {{ getCategoryName(task.category) }}</span>
                  <span>创建时间: {{ formatDate(task.createdAt) }}</span>
                  <span v-if="task.completedAt">完成时间: {{ formatDate(task.completedAt) }}</span>
                </div>
                <div class="task-actions">
                  <button v-if="task.status !== TaskStatus.COMPLETED" @click="completeTask(task.id)">
                    完成任务
                  </button>
                  <button v-if="task.status === TaskStatus.COMPLETED" @click="reopenTask(task.id)">
                    重新打开
                  </button>
                  <button @click="deleteTask(task.id)" class="delete-btn">删除</button>
                </div>
              </div>
            </div>

            <div class="task-stats">
              <h5>任务统计:</h5>
              <div class="stats-grid">
                <div class="stat-item">
                  <span class="stat-label">总任务数:</span>
                  <span class="stat-value">{{ taskStats.total }}</span>
                </div>
                <div class="stat-item">
                  <span class="stat-label">已完成:</span>
                  <span class="stat-value completed">{{ taskStats.completed }}</span>
                </div>
                <div class="stat-item">
                  <span class="stat-label">进行中:</span>
                  <span class="stat-value in-progress">{{ taskStats.inProgress }}</span>
                </div>
                <div class="stat-item">
                  <span class="stat-label">待处理:</span>
                  <span class="stat-value pending">{{ taskStats.pending }}</span>
                </div>
              </div>
            </div>
          </div>
          
          <div class="code-preview">
            <h4>任务管理系统代码:</h4>
            <pre><code>{{ taskManagementCode }}</code></pre>
          </div>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <!-- 项目练习2: API客户端 -->
      <div class="demo-content">
        <h3>2. 类型安全的API客户端 (Type-Safe API Client)</h3>
        <div class="code-demo">
          <h4>实践目标: 使用泛型和类型守卫构建API客户端</h4>
          <div class="api-client">
            <div class="api-controls">
              <h5>API 请求测试:</h5>
              <div class="api-buttons">
                <button @click="fetchUsers">获取用户列表</button>
                <button @click="fetchUserById">获取用户详情</button>
                <button @click="createUser">创建新用户</button>
                <button @click="simulateError">模拟错误请求</button>
              </div>
            </div>

            <div class="api-response">
              <h5>API 响应:</h5>
              <div class="response-container">
                <div v-if="apiLoading" class="loading">
                  正在请求中...
                </div>
                <div v-else-if="apiError" class="error">
                  <h6>请求错误:</h6>
                  <pre>{{ JSON.stringify(apiError, null, 2) }}</pre>
                </div>
                <div v-else-if="apiResponse" class="success">
                  <h6>请求成功:</h6>
                  <pre>{{ JSON.stringify(apiResponse, null, 2) }}</pre>
                </div>
                <div v-else class="placeholder">
                  点击上方按钮发起API请求
                </div>
              </div>
            </div>

            <div class="api-validation">
              <h5>数据验证示例:</h5>
              <div class="validation-demo">
                <div class="input-group">
                  <label>测试数据:</label>
                  <textarea v-model="validationInput" placeholder="输入JSON数据进行验证" rows="3"></textarea>
                  <button @click="validateUserData">验证用户数据</button>
                  <button @click="validatePostData">验证文章数据</button>
                </div>
                <div v-if="validationResult" class="validation-result">
                  <h6>验证结果:</h6>
                  <div :class="['result', validationResult.isValid ? 'valid' : 'invalid']">
                    <p><strong>是否有效:</strong> {{ validationResult.isValid ? '是' : '否' }}</p>
                    <p><strong>消息:</strong> {{ validationResult.message }}</p>
                    <div v-if="validationResult.errors && validationResult.errors.length > 0">
                      <p><strong>错误详情:</strong></p>
                      <ul>
                        <li v-for="error in validationResult.errors" :key="error">{{ error }}</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div class="code-preview">
            <h4>API客户端代码:</h4>
            <pre><code>{{ apiClientCode }}</code></pre>
          </div>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <!-- 项目练习3: 状态管理 -->
      <div class="demo-content">
        <h3>3. 类型安全的状态管理 (Type-Safe State Management)</h3>
        <div class="code-demo">
          <h4>实践目标: 使用TypeScript实现类型安全的状态管理</h4>
          <div class="state-management">
            <div class="state-controls">
              <h5>计数器状态管理:</h5>
              <div class="counter-demo">
                <p>当前计数: <strong>{{ counterState.count }}</strong></p>
                <p>操作历史: {{ counterState.history.length }} 条</p>
                <div class="counter-actions">
                  <button @click="increment">增加 (+1)</button>
                  <button @click="decrement">减少 (-1)</button>
                  <button @click="incrementBy(5)">增加 (+5)</button>
                  <button @click="reset">重置</button>
                </div>
              </div>
            </div>

            <div class="shopping-cart">
              <h5>购物车状态管理:</h5>
              <div class="cart-demo">
                <div class="products">
                  <h6>商品列表:</h6>
                  <div v-for="product in products" :key="product.id" class="product-item">
                    <span>{{ product.name }} - ¥{{ product.price }}</span>
                    <button @click="addToCart(product)">加入购物车</button>
                  </div>
                </div>

                <div class="cart">
                  <h6>购物车 ({{ cartState.items.length }} 件商品):</h6>
                  <div v-for="item in cartState.items" :key="item.product.id" class="cart-item">
                    <span>{{ item.product.name }} x {{ item.quantity }}</span>
                    <span>¥{{ item.product.price * item.quantity }}</span>
                    <div class="item-actions">
                      <button @click="updateQuantity(item.product.id, item.quantity + 1)">+</button>
                      <button @click="updateQuantity(item.product.id, item.quantity - 1)">-</button>
                      <button @click="removeFromCart(item.product.id)" class="remove-btn">移除</button>
                    </div>
                  </div>
                  <div class="cart-total">
                    <strong>总计: ¥{{ cartState.total }}</strong>
                  </div>
                  <button @click="clearCart" class="clear-btn">清空购物车</button>
                </div>
              </div>
            </div>

            <div class="action-history">
              <h5>操作历史:</h5>
              <div class="history-list">
                <div v-for="(action, index) in actionHistory.slice(-10)" :key="index" class="history-item">
                  <span class="action-type">{{ action.type }}</span>
                  <span class="action-time">{{ formatTime(action.timestamp) }}</span>
                  <span class="action-payload">{{ JSON.stringify(action.payload) }}</span>
                </div>
              </div>
              <button @click="clearHistory">清除历史</button>
            </div>
          </div>
          
          <div class="code-preview">
            <h4>状态管理代码:</h4>
            <pre><code>{{ stateManagementCode }}</code></pre>
          </div>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <!-- 项目练习4: 表单验证系统 -->
      <div class="demo-content">
        <h3>4. 类型安全的表单验证系统 (Type-Safe Form Validation)</h3>
        <div class="code-demo">
          <h4>实践目标: 使用TypeScript构建完整的表单验证系统</h4>
          <div class="form-validation">
            <div class="form-demo">
              <h5>用户注册表单:</h5>
              <form @submit.prevent="submitForm" class="registration-form">
                <div class="form-field">
                  <label>用户名:</label>
                  <input 
                    v-model="formData.username" 
                    :class="{ 'error': formErrors.username }"
                    @blur="validateField('username')"
                    placeholder="输入用户名"
                  />
                  <span v-if="formErrors.username" class="error-message">{{ formErrors.username }}</span>
                </div>

                <div class="form-field">
                  <label>邮箱:</label>
                  <input 
                    type="email"
                    v-model="formData.email" 
                    :class="{ 'error': formErrors.email }"
                    @blur="validateField('email')"
                    placeholder="输入邮箱地址"
                  />
                  <span v-if="formErrors.email" class="error-message">{{ formErrors.email }}</span>
                </div>

                <div class="form-field">
                  <label>密码:</label>
                  <input 
                    type="password"
                    v-model="formData.password" 
                    :class="{ 'error': formErrors.password }"
                    @blur="validateField('password')"
                    placeholder="输入密码"
                  />
                  <span v-if="formErrors.password" class="error-message">{{ formErrors.password }}</span>
                </div>

                <div class="form-field">
                  <label>确认密码:</label>
                  <input 
                    type="password"
                    v-model="formData.confirmPassword" 
                    :class="{ 'error': formErrors.confirmPassword }"
                    @blur="validateField('confirmPassword')"
                    placeholder="再次输入密码"
                  />
                  <span v-if="formErrors.confirmPassword" class="error-message">{{ formErrors.confirmPassword }}</span>
                </div>

                <div class="form-field">
                  <label>年龄:</label>
                  <input 
                    type="number"
                    v-model.number="formData.age" 
                    :class="{ 'error': formErrors.age }"
                    @blur="validateField('age')"
                    placeholder="输入年龄"
                    min="1"
                    max="120"
                  />
                  <span v-if="formErrors.age" class="error-message">{{ formErrors.age }}</span>
                </div>

                <div class="form-field">
                  <label>个人网站 (可选):</label>
                  <input 
                    type="url"
                    v-model="formData.website" 
                    :class="{ 'error': formErrors.website }"
                    @blur="validateField('website')"
                    placeholder="输入网站地址"
                  />
                  <span v-if="formErrors.website" class="error-message">{{ formErrors.website }}</span>
                </div>

                <div class="form-actions">
                  <button type="submit" :disabled="!isFormValid" class="submit-btn">
                    注册
                  </button>
                  <button type="button" @click="resetForm" class="reset-btn">
                    重置表单
                  </button>
                </div>
              </form>
            </div>

            <div class="form-status">
              <h5>表单状态:</h5>
              <div class="status-info">
                <p><strong>表单是否有效:</strong> {{ isFormValid ? '是' : '否' }}</p>
                <p><strong>错误字段数:</strong> {{ Object.keys(formErrors).filter(key => formErrors[key as keyof FormErrors]).length }}</p>
                <p><strong>表单提交次数:</strong> {{ submitCount }}</p>
                <div v-if="submitResult" class="submit-result">
                  <h6>最近提交结果:</h6>
                  <pre>{{ JSON.stringify(submitResult, null, 2) }}</pre>
                </div>
              </div>
            </div>
          </div>
          
          <div class="code-preview">
            <h4>表单验证系统代码:</h4>
            <pre><code>{{ formValidationCode }}</code></pre>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, watch } from 'vue'

// 1. 任务管理系统
enum TaskStatus {
  PENDING = '待处理',
  IN_PROGRESS = '进行中',
  COMPLETED = '已完成'
}

enum TaskPriority {
  LOW = '低',
  MEDIUM = '中',
  HIGH = '高',
  URGENT = '紧急'
}

interface TaskCategory {
  id: string
  name: string
  color: string
}

interface Task {
  id: string
  title: string
  description: string
  status: TaskStatus
  priority: TaskPriority
  category: string
  createdAt: Date
  completedAt?: Date
}

interface TaskFilter {
  status: string
  priority: string
}

const categories: TaskCategory[] = [
  { id: 'work', name: '工作', color: '#409eff' },
  { id: 'personal', name: '个人', color: '#67c23a' },
  { id: 'study', name: '学习', color: '#e6a23c' },
  { id: 'health', name: '健康', color: '#f56c6c' }
]

const tasks = ref<Task[]>([
  {
    id: '1',
    title: '完成项目文档',
    description: '编写项目的技术文档和用户手册',
    status: TaskStatus.IN_PROGRESS,
    priority: TaskPriority.HIGH,
    category: 'work',
    createdAt: new Date('2024-01-15')
  },
  {
    id: '2',
    title: '学习TypeScript',
    description: '深入学习TypeScript高级特性',
    status: TaskStatus.COMPLETED,
    priority: TaskPriority.MEDIUM,
    category: 'study',
    createdAt: new Date('2024-01-10'),
    completedAt: new Date('2024-01-20')
  }
])

const newTask = reactive({
  title: '',
  description: '',
  priority: TaskPriority.MEDIUM,
  category: 'work'
})

const taskFilter = reactive<TaskFilter>({
  status: '',
  priority: ''
})

const addTask = () => {
  if (!newTask.title.trim()) return
  
  const task: Task = {
    id: Date.now().toString(),
    title: newTask.title,
    description: newTask.description,
    status: TaskStatus.PENDING,
    priority: newTask.priority,
    category: newTask.category,
    createdAt: new Date()
  }
  
  tasks.value.push(task)
  
  // 重置表单
  newTask.title = ''
  newTask.description = ''
  newTask.priority = TaskPriority.MEDIUM
  newTask.category = 'work'
}

const filteredTasks = computed(() => {
  return tasks.value.filter(task => {
    const statusMatch = !taskFilter.status || task.status === taskFilter.status
    const priorityMatch = !taskFilter.priority || task.priority === taskFilter.priority
    return statusMatch && priorityMatch
  })
})

const taskStats = computed(() => {
  const total = tasks.value.length
  const completed = tasks.value.filter(t => t.status === TaskStatus.COMPLETED).length
  const inProgress = tasks.value.filter(t => t.status === TaskStatus.IN_PROGRESS).length
  const pending = tasks.value.filter(t => t.status === TaskStatus.PENDING).length
  
  return { total, completed, inProgress, pending }
})

const getCategoryName = (categoryId: string) => {
  return categories.find(c => c.id === categoryId)?.name || categoryId
}

const formatDate = (date: Date) => {
  return date.toLocaleDateString('zh-CN')
}

const completeTask = (taskId: string) => {
  const task = tasks.value.find(t => t.id === taskId)
  if (task) {
    task.status = TaskStatus.COMPLETED
    task.completedAt = new Date()
  }
}

const reopenTask = (taskId: string) => {
  const task = tasks.value.find(t => t.id === taskId)
  if (task) {
    task.status = TaskStatus.IN_PROGRESS
    task.completedAt = undefined
  }
}

const deleteTask = (taskId: string) => {
  const index = tasks.value.findIndex(t => t.id === taskId)
  if (index > -1) {
    tasks.value.splice(index, 1)
  }
}

const resetFilters = () => {
  taskFilter.status = ''
  taskFilter.priority = ''
}

// 2. API客户端
interface ApiResponse<T> {
  data: T
  status: number
  message: string
}

interface ApiError {
  code: number
  message: string
  details?: any
}

interface User {
  id: number
  name: string
  email: string
  username: string
}

interface Post {
  id: number
  title: string
  content: string
  authorId: number
}

const apiLoading = ref<boolean>(false)
const apiResponse = ref<ApiResponse<any> | null>(null)
const apiError = ref<ApiError | null>(null)

// 类型守卫函数
function isUser(obj: any): obj is User {
  return obj && 
    typeof obj.id === 'number' &&
    typeof obj.name === 'string' &&
    typeof obj.email === 'string' &&
    typeof obj.username === 'string'
}

function isPost(obj: any): obj is Post {
  return obj &&
    typeof obj.id === 'number' &&
    typeof obj.title === 'string' &&
    typeof obj.content === 'string' &&
    typeof obj.authorId === 'number'
}

// 模拟API客户端
class ApiClient {
  private async request<T>(url: string, options?: RequestInit): Promise<ApiResponse<T>> {
    // 模拟网络延迟
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // 模拟不同的响应
    if (url.includes('error')) {
      throw new Error('模拟API错误')
    }
    
    let mockData: any
    
    if (url.includes('users')) {
      if (url.includes('users/1')) {
        mockData = { id: 1, name: '张三', email: 'zhangsan@example.com', username: 'zhangsan' }
      } else {
        mockData = [
          { id: 1, name: '张三', email: 'zhangsan@example.com', username: 'zhangsan' },
          { id: 2, name: '李四', email: 'lisi@example.com', username: 'lisi' },
          { id: 3, name: '王五', email: 'wangwu@example.com', username: 'wangwu' }
        ]
      }
    }
    
    return {
      data: mockData as T,
      status: 200,
      message: 'Success'
    }
  }

  async get<T>(url: string): Promise<ApiResponse<T>> {
    return this.request<T>(url, { method: 'GET' })
  }

  async post<T>(url: string, data: any): Promise<ApiResponse<T>> {
    return this.request<T>(url, { 
      method: 'POST', 
      body: JSON.stringify(data),
      headers: { 'Content-Type': 'application/json' }
    })
  }
}

const apiClient = new ApiClient()

const fetchUsers = async () => {
  apiLoading.value = true
  apiError.value = null
  apiResponse.value = null
  
  try {
    const response = await apiClient.get<User[]>('/api/users')
    apiResponse.value = response
  } catch (error) {
    apiError.value = {
      code: 500,
      message: error instanceof Error ? error.message : '未知错误'
    }
  } finally {
    apiLoading.value = false
  }
}

const fetchUserById = async () => {
  apiLoading.value = true
  apiError.value = null
  apiResponse.value = null
  
  try {
    const response = await apiClient.get<User>('/api/users/1')
    apiResponse.value = response
  } catch (error) {
    apiError.value = {
      code: 500,
      message: error instanceof Error ? error.message : '未知错误'
    }
  } finally {
    apiLoading.value = false
  }
}

const createUser = async () => {
  apiLoading.value = true
  apiError.value = null
  apiResponse.value = null
  
  try {
    const newUser = {
      name: '新用户',
      email: 'newuser@example.com',
      username: 'newuser'
    }
    const response = await apiClient.post<User>('/api/users', newUser)
    apiResponse.value = response
  } catch (error) {
    apiError.value = {
      code: 500,
      message: error instanceof Error ? error.message : '未知错误'
    }
  } finally {
    apiLoading.value = false
  }
}

const simulateError = async () => {
  apiLoading.value = true
  apiError.value = null
  apiResponse.value = null
  
  try {
    await apiClient.get('/api/error')
  } catch (error) {
    apiError.value = {
      code: 500,
      message: error instanceof Error ? error.message : '模拟的API错误'
    }
  } finally {
    apiLoading.value = false
  }
}

// 数据验证
const validationInput = ref<string>('{"id": 1, "name": "测试用户", "email": "test@example.com", "username": "testuser"}')
const validationResult = ref<{
  isValid: boolean
  message: string
  errors?: string[]
} | null>(null)

const validateUserData = () => {
  try {
    const data = JSON.parse(validationInput.value)
    
    if (isUser(data)) {
      validationResult.value = {
        isValid: true,
        message: '用户数据格式正确'
      }
    } else {
      const errors: string[] = []
      if (typeof data.id !== 'number') errors.push('id必须是数字')
      if (typeof data.name !== 'string') errors.push('name必须是字符串')
      if (typeof data.email !== 'string') errors.push('email必须是字符串')
      if (typeof data.username !== 'string') errors.push('username必须是字符串')
      
      validationResult.value = {
        isValid: false,
        message: '用户数据格式不正确',
        errors
      }
    }
  } catch (error) {
    validationResult.value = {
      isValid: false,
      message: 'JSON格式错误'
    }
  }
}

const validatePostData = () => {
  try {
    const data = JSON.parse(validationInput.value)
    
    if (isPost(data)) {
      validationResult.value = {
        isValid: true,
        message: '文章数据格式正确'
      }
    } else {
      const errors: string[] = []
      if (typeof data.id !== 'number') errors.push('id必须是数字')
      if (typeof data.title !== 'string') errors.push('title必须是字符串')
      if (typeof data.content !== 'string') errors.push('content必须是字符串')
      if (typeof data.authorId !== 'number') errors.push('authorId必须是数字')
      
      validationResult.value = {
        isValid: false,
        message: '文章数据格式不正确',
        errors
      }
    }
  } catch (error) {
    validationResult.value = {
      isValid: false,
      message: 'JSON格式错误'
    }
  }
}

// 3. 状态管理
interface CounterState {
  count: number
  history: string[]
}

interface Product {
  id: number
  name: string
  price: number
}

interface CartItem {
  product: Product
  quantity: number
}

interface CartState {
  items: CartItem[]
  total: number
}

interface Action {
  type: string
  payload: any
  timestamp: Date
}

const counterState = reactive<CounterState>({
  count: 0,
  history: []
})

const products: Product[] = [
  { id: 1, name: 'TypeScript书籍', price: 89 },
  { id: 2, name: 'Vue.js教程', price: 69 },
  { id: 3, name: '编程键盘', price: 299 },
  { id: 4, name: '显示器', price: 1299 }
]

const cartState = reactive<CartState>({
  items: [],
  total: 0
})

const actionHistory = ref<Action[]>([])

// 计算购物车总价
watch(() => cartState.items, () => {
  cartState.total = cartState.items.reduce((total, item) => {
    return total + (item.product.price * item.quantity)
  }, 0)
}, { deep: true })

const addAction = (type: string, payload: any) => {
  actionHistory.value.push({
    type,
    payload,
    timestamp: new Date()
  })
}

const increment = () => {
  counterState.count++
  counterState.history.push(`增加到 ${counterState.count}`)
  addAction('INCREMENT', { count: counterState.count })
}

const decrement = () => {
  counterState.count--
  counterState.history.push(`减少到 ${counterState.count}`)
  addAction('DECREMENT', { count: counterState.count })
}

const incrementBy = (amount: number) => {
  counterState.count += amount
  counterState.history.push(`增加 ${amount} 到 ${counterState.count}`)
  addAction('INCREMENT_BY', { amount, count: counterState.count })
}

const reset = () => {
  counterState.count = 0
  counterState.history.push('重置为 0')
  addAction('RESET', { count: 0 })
}

const addToCart = (product: Product) => {
  const existingItem = cartState.items.find(item => item.product.id === product.id)
  
  if (existingItem) {
    existingItem.quantity++
  } else {
    cartState.items.push({
      product,
      quantity: 1
    })
  }
  
  addAction('ADD_TO_CART', { productId: product.id, productName: product.name })
}

const updateQuantity = (productId: number, newQuantity: number) => {
  if (newQuantity <= 0) {
    removeFromCart(productId)
    return
  }
  
  const item = cartState.items.find(item => item.product.id === productId)
  if (item) {
    item.quantity = newQuantity
    addAction('UPDATE_QUANTITY', { productId, quantity: newQuantity })
  }
}

const removeFromCart = (productId: number) => {
  const index = cartState.items.findIndex(item => item.product.id === productId)
  if (index > -1) {
    const removedItem = cartState.items.splice(index, 1)[0]
    addAction('REMOVE_FROM_CART', { productId, productName: removedItem.product.name })
  }
}

const clearCart = () => {
  cartState.items = []
  addAction('CLEAR_CART', {})
}

const clearHistory = () => {
  actionHistory.value = []
}

const formatTime = (date: Date) => {
  return date.toLocaleTimeString('zh-CN')
}

// 4. 表单验证系统
interface FormData {
  username: string
  email: string
  password: string
  confirmPassword: string
  age: number | null
  website: string
}

interface FormErrors {
  username: string
  email: string
  password: string
  confirmPassword: string
  age: string
  website: string
}

type ValidationRule<T> = (value: T) => string | null

const formData = reactive<FormData>({
  username: '',
  email: '',
  password: '',
  confirmPassword: '',
  age: null,
  website: ''
})

const formErrors = reactive<FormErrors>({
  username: '',
  email: '',
  password: '',
  confirmPassword: '',
  age: '',
  website: ''
})

const submitCount = ref<number>(0)
const submitResult = ref<any>(null)

// 验证规则
const validationRules: Record<keyof FormData, ValidationRule<any>[]> = {
  username: [
    (value: string) => !value ? '用户名不能为空' : null,
    (value: string) => value.length < 3 ? '用户名至少需要3个字符' : null,
    (value: string) => !/^[a-zA-Z0-9_]+$/.test(value) ? '用户名只能包含字母、数字和下划线' : null
  ],
  email: [
    (value: string) => !value ? '邮箱不能为空' : null,
    (value: string) => !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? '邮箱格式不正确' : null
  ],
  password: [
    (value: string) => !value ? '密码不能为空' : null,
    (value: string) => value.length < 6 ? '密码至少需要6个字符' : null,
    (value: string) => !/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(value) ? '密码必须包含大小写字母和数字' : null
  ],
  confirmPassword: [
    (value: string) => !value ? '请确认密码' : null,
    (value: string) => value !== formData.password ? '两次输入的密码不一致' : null
  ],
  age: [
    (value: number | null) => value === null ? '年龄不能为空' : null,
    (value: number | null) => value !== null && (value < 1 || value > 120) ? '年龄必须在1-120之间' : null
  ],
  website: [
    (value: string) => value && !/^https?:\/\/.+\..+/.test(value) ? '网站地址格式不正确' : null
  ]
}

const validateField = (fieldName: keyof FormData) => {
  const rules = validationRules[fieldName]
  const value = formData[fieldName]
  
  for (const rule of rules) {
    const error = rule(value)
    if (error) {
      formErrors[fieldName] = error
      return
    }
  }
  
  formErrors[fieldName] = ''
}

const validateAllFields = () => {
  for (const fieldName of Object.keys(formData) as Array<keyof FormData>) {
    validateField(fieldName)
  }
}

const isFormValid = computed(() => {
  return Object.values(formErrors).every(error => !error) &&
         Object.values(formData).every(value => value !== '' && value !== null)
})

const submitForm = () => {
  validateAllFields()
  
  if (isFormValid.value) {
    submitCount.value++
    submitResult.value = {
      success: true,
      data: { ...formData },
      message: '注册成功！',
      timestamp: new Date()
    }
    
    // 模拟提交后重置表单
    setTimeout(() => {
      resetForm()
    }, 2000)
  } else {
    submitResult.value = {
      success: false,
      message: '表单验证失败，请检查输入',
      timestamp: new Date()
    }
  }
}

const resetForm = () => {
  Object.assign(formData, {
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    age: null,
    website: ''
  })
  
  Object.assign(formErrors, {
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    age: '',
    website: ''
  })
  
  submitResult.value = null
}

// 代码展示字符串
const taskManagementCode = `// 任务管理系统
enum TaskStatus {
  PENDING = '待处理',
  IN_PROGRESS = '进行中',
  COMPLETED = '已完成'
}

enum TaskPriority {
  LOW = '低',
  MEDIUM = '中',
  HIGH = '高',
  URGENT = '紧急'
}

interface Task {
  id: string
  title: string
  description: string
  status: TaskStatus
  priority: TaskPriority
  category: string
  createdAt: Date
  completedAt?: Date
}

// 泛型过滤器
interface Filter<T> {
  predicate: (item: T) => boolean
}

class TaskManager<T extends Task> {
  private tasks: T[] = []
  
  addTask(task: T): void {
    this.tasks.push(task)
  }
  
  filterTasks(filters: Filter<T>[]): T[] {
    return this.tasks.filter(task => 
      filters.every(filter => filter.predicate(task))
    )
  }
  
  getTasksByStatus(status: TaskStatus): T[] {
    return this.tasks.filter(task => task.status === status)
  }
}`

const apiClientCode = `// 类型安全的API客户端
interface ApiResponse<T> {
  data: T
  status: number
  message: string
}

interface ApiError {
  code: number
  message: string
  details?: any
}

// 类型守卫
function isUser(obj: any): obj is User {
  return obj && 
    typeof obj.id === 'number' &&
    typeof obj.name === 'string' &&
    typeof obj.email === 'string'
}

class ApiClient {
  async request<T>(
    url: string, 
    options?: RequestInit
  ): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(url, options)
      const data = await response.json()
      
      return {
        data: data as T,
        status: response.status,
        message: response.ok ? 'Success' : 'Error'
      }
    } catch (error) {
      throw new ApiError({
        code: 500,
        message: error instanceof Error ? error.message : 'Unknown error'
      })
    }
  }
  
  async get<T>(url: string): Promise<ApiResponse<T>> {
    return this.request<T>(url, { method: 'GET' })
  }
  
  async post<T>(url: string, data: any): Promise<ApiResponse<T>> {
    return this.request<T>(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
  }
}`

const stateManagementCode = `// 类型安全的状态管理
interface State {
  count: number
  history: string[]
}

interface Action {
  type: string
  payload: any
  timestamp: Date
}

type Reducer<S, A> = (state: S, action: A) => S

class Store<S, A extends Action> {
  private state: S
  private reducer: Reducer<S, A>
  private listeners: Array<(state: S) => void> = []
  
  constructor(initialState: S, reducer: Reducer<S, A>) {
    this.state = initialState
    this.reducer = reducer
  }
  
  getState(): S {
    return this.state
  }
  
  dispatch(action: A): void {
    this.state = this.reducer(this.state, action)
    this.listeners.forEach(listener => listener(this.state))
  }
  
  subscribe(listener: (state: S) => void): () => void {
    this.listeners.push(listener)
    return () => {
      const index = this.listeners.indexOf(listener)
      if (index > -1) {
        this.listeners.splice(index, 1)
      }
    }
  }
}

// 使用示例
const counterReducer: Reducer<State, Action> = (state, action) => {
  switch (action.type) {
    case 'INCREMENT':
      return {
        ...state,
        count: state.count + 1,
        history: [...state.history, \`增加到 \${state.count + 1}\`]
      }
    case 'DECREMENT':
      return {
        ...state,
        count: state.count - 1,
        history: [...state.history, \`减少到 \${state.count - 1}\`]
      }
    default:
      return state
  }
}`

const formValidationCode = `// 类型安全的表单验证
interface FormData {
  username: string
  email: string
  password: string
  confirmPassword: string
  age: number | null
  website: string
}

interface FormErrors {
  [K in keyof FormData]: string
}

type ValidationRule<T> = (value: T) => string | null

interface FieldValidator<T> {
  rules: ValidationRule<T>[]
  validate: (value: T) => string | null
}

class FormValidator<T extends Record<string, any>> {
  private validators: Partial<Record<keyof T, FieldValidator<any>>> = {}
  
  addValidator<K extends keyof T>(
    field: K, 
    rules: ValidationRule<T[K]>[]
  ): void {
    this.validators[field] = {
      rules,
      validate: (value: T[K]) => {
        for (const rule of rules) {
          const error = rule(value)
          if (error) return error
        }
        return null
      }
    }
  }
  
  validateField<K extends keyof T>(
    field: K, 
    value: T[K]
  ): string | null {
    const validator = this.validators[field]
    return validator ? validator.validate(value) : null
  }
  
  validateAll(data: T): Partial<Record<keyof T, string>> {
    const errors: Partial<Record<keyof T, string>> = {}
    
    for (const field in this.validators) {
      const error = this.validateField(field, data[field])
      if (error) {
        errors[field] = error
      }
    }
    
    return errors
  }
  
  isValid(data: T): boolean {
    const errors = this.validateAll(data)
    return Object.keys(errors).length === 0
  }
}

// 使用示例
const formValidator = new FormValidator<FormData>()

formValidator.addValidator('username', [
  (value: string) => !value ? '用户名不能为空' : null,
  (value: string) => value.length < 3 ? '用户名至少需要3个字符' : null
])

formValidator.addValidator('email', [
  (value: string) => !value ? '邮箱不能为空' : null,
  (value: string) => !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value) ? '邮箱格式不正确' : null
])`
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

h5 {
  color: #409eff;
  font-size: 16px;
  margin: 15px 0 10px 0;
}

h6 {
  color: #666;
  font-size: 14px;
  margin: 10px 0 5px 0;
  font-weight: bold;
}

.code-demo {
  background-color: #f9f9f9;
  padding: 20px;
  border-radius: 8px;
  margin: 15px 0;
}

.task-management,
.api-client,
.state-management,
.form-validation {
  display: grid;
  gap: 20px;
  margin: 15px 0;
}

.task-input,
.task-filters,
.task-list,
.task-stats,
.api-controls,
.api-response,
.api-validation,
.state-controls,
.shopping-cart,
.action-history,
.form-demo,
.form-status {
  background-color: white;
  padding: 15px;
  border-radius: 6px;
  border: 1px solid #e0e0e0;
}

.task-item {
  background-color: #f8f9fa;
  padding: 15px;
  border-radius: 6px;
  margin: 10px 0;
  border-left: 4px solid #409eff;
}

.task-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.task-badges {
  display: flex;
  gap: 8px;
}

.priority-badge,
.status-badge {
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: bold;
  color: white;
}

.priority-badge.低 { background-color: #67c23a; }
.priority-badge.中 { background-color: #e6a23c; }
.priority-badge.高 { background-color: #f56c6c; }
.priority-badge.紧急 { background-color: #909399; }

.status-badge.待处理 { background-color: #909399; }
.status-badge.进行中 { background-color: #409eff; }
.status-badge.已完成 { background-color: #67c23a; }

.task-description {
  color: #666;
  margin: 8px 0;
  line-height: 1.5;
}

.task-meta {
  display: flex;
  gap: 15px;
  font-size: 12px;
  color: #999;
  margin: 10px 0;
}

.task-actions {
  display: flex;
  gap: 8px;
  margin-top: 10px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 15px;
  margin: 15px 0;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 15px;
  background-color: #f8f9fa;
  border-radius: 6px;
}

.stat-label {
  font-size: 12px;
  color: #666;
  margin-bottom: 5px;
}

.stat-value {
  font-size: 24px;
  font-weight: bold;
  color: #333;
}

.stat-value.completed { color: #67c23a; }
.stat-value.in-progress { color: #409eff; }
.stat-value.pending { color: #e6a23c; }

.api-buttons {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.response-container {
  min-height: 150px;
  background-color: #f8f9fa;
  padding: 15px;
  border-radius: 6px;
  border: 1px solid #e9ecef;
}

.loading {
  text-align: center;
  color: #409eff;
  font-style: italic;
}

.error {
  color: #f56c6c;
}

.success {
  color: #67c23a;
}

.placeholder {
  text-align: center;
  color: #999;
  font-style: italic;
}

.validation-demo {
  background-color: #f8f9fa;
  padding: 15px;
  border-radius: 6px;
  margin: 10px 0;
}

.validation-result .result {
  background-color: white;
  padding: 15px;
  border-radius: 6px;
  margin: 10px 0;
}

.validation-result .result.valid {
  border-left: 4px solid #67c23a;
}

.validation-result .result.invalid {
  border-left: 4px solid #f56c6c;
}

.counter-demo,
.cart-demo {
  background-color: #f8f9fa;
  padding: 15px;
  border-radius: 6px;
  margin: 10px 0;
}

.counter-actions {
  display: flex;
  gap: 10px;
  margin: 15px 0;
}

.products {
  margin-bottom: 20px;
}

.product-item,
.cart-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px;
  background-color: white;
  border-radius: 4px;
  margin: 8px 0;
  border: 1px solid #e0e0e0;
}

.item-actions {
  display: flex;
  gap: 5px;
}

.cart-total {
  text-align: right;
  font-size: 18px;
  margin: 15px 0;
  padding: 10px;
  background-color: #e7f3ff;
  border-radius: 4px;
}

.history-list {
  max-height: 200px;
  overflow-y: auto;
  background-color: #f8f9fa;
  padding: 10px;
  border-radius: 6px;
  margin: 10px 0;
}

.history-item {
  display: flex;
  gap: 10px;
  padding: 5px 0;
  border-bottom: 1px solid #e0e0e0;
  font-size: 12px;
}

.action-type {
  font-weight: bold;
  color: #409eff;
  min-width: 100px;
}

.action-time {
  color: #999;
  min-width: 80px;
}

.action-payload {
  color: #666;
  font-family: 'Monaco', 'Cascadia Code', monospace;
}

.registration-form {
  max-width: 500px;
}

.form-field {
  margin: 15px 0;
}

.form-field label {
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
  color: #333;
}

.form-field input,
.form-field textarea {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 4px;
  font-size: 14px;
  box-sizing: border-box;
}

.form-field input:focus,
.form-field textarea:focus {
  outline: none;
  border-color: #409eff;
  box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.2);
}

.form-field input.error,
.form-field textarea.error {
  border-color: #f56c6c;
  box-shadow: 0 0 0 2px rgba(245, 108, 108, 0.2);
}

.error-message {
  display: block;
  color: #f56c6c;
  font-size: 12px;
  margin-top: 5px;
}

.form-actions {
  display: flex;
  gap: 10px;
  margin: 20px 0;
}

.submit-btn {
  background-color: #67c23a;
}

.submit-btn:hover {
  background-color: #5daf34;
}

.submit-btn:disabled {
  background-color: #a0a0a0;
  cursor: not-allowed;
}

.reset-btn {
  background-color: #909399;
}

.reset-btn:hover {
  background-color: #82848a;
}

.status-info {
  background-color: #f8f9fa;
  padding: 15px;
  border-radius: 6px;
  margin: 10px 0;
}

.submit-result {
  background-color: white;
  padding: 15px;
  border-radius: 6px;
  margin: 15px 0;
  border-left: 4px solid #409eff;
}

.code-preview {
  background-color: #2d3748;
  padding: 15px;
  border-radius: 6px;
  margin: 20px 0;
  overflow-x: auto;
}

.code-preview pre {
  margin: 0;
  color: #e2e8f0;
  font-family: 'Fira Code', 'Monaco', 'Cascadia Code', monospace;
  font-size: 13px;
  line-height: 1.5;
}

.code-preview code {
  background: none;
  color: inherit;
  padding: 0;
}

.input-group,
.filter-group {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 10px 0;
  flex-wrap: wrap;
}

.input-group label {
  min-width: 100px;
  font-weight: bold;
  color: #374151;
}

.input-group input,
.input-group select,
.input-group textarea {
  padding: 6px 10px;
  border: 1px solid #d1d5db;
  border-radius: 4px;
  font-size: 14px;
}

.input-group textarea {
  min-height: 60px;
  resize: vertical;
}

.input-group input:focus,
.input-group select:focus,
.input-group textarea:focus {
  outline: none;
  border-color: #409eff;
  box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.2);
}

button {
  padding: 6px 12px;
  background-color: #409eff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.3s;
  margin: 2px;
}

button:hover {
  background-color: #337ecc;
}

button:disabled {
  background-color: #a0a0a0;
  cursor: not-allowed;
}

button.delete-btn,
button.remove-btn {
  background-color: #f56c6c;
}

button.delete-btn:hover,
button.remove-btn:hover {
  background-color: #f45656;
}

button.clear-btn {
  background-color: #909399;
}

button.clear-btn:hover {
  background-color: #82848a;
}

pre {
  white-space: pre-wrap;
  word-wrap: break-word;
  background-color: #f8f9fa;
  padding: 10px;
  border-radius: 4px;
  border: 1px solid #e9ecef;
  font-size: 12px;
  max-height: 200px;
  overflow-y: auto;
  font-family: 'Monaco', 'Cascadia Code', monospace;
}

p {
  margin: 8px 0;
  color: #374151;
}

ul {
  margin: 10px 0;
  padding-left: 20px;
}

li {
  margin: 5px 0;
  color: #374151;
}
</style>
