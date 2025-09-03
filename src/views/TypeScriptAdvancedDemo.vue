<template>
  <div class="typescript-advanced-demo">
    <div class="demo-section">
      <h2 class="demo-title">TypeScript 高级特性 Demo</h2>
      
      <!-- 高级泛型 -->
      <div class="demo-content">
        <h3>1. 高级泛型 (Advanced Generics)</h3>
        <div class="code-demo">
          <h4>泛型约束和条件类型:</h4>
          <div class="generic-constraints">
            <h5>获取对象键值:</h5>
            <p>用户姓名: {{ getUserProperty(user, 'name') }}</p>
            <p>用户年龄: {{ getUserProperty(user, 'age') }}</p>
            <p>用户邮箱: {{ getUserProperty(user, 'email') }}</p>
            
            <h5>映射类型 - 只读用户:</h5>
            <div class="readonly-demo">
              <pre>{{ JSON.stringify(readonlyUser, null, 2) }}</pre>
              <button @click="tryModifyReadonly">尝试修改只读属性</button>
            </div>

            <h5>部分类型 - 用户更新:</h5>
            <div class="partial-demo">
              <div class="input-group">
                <label>更新姓名:</label>
                <input v-model="updateData.name" placeholder="新姓名" />
              </div>
              <div class="input-group">
                <label>更新年龄:</label>
                <input v-model.number="updateData.age" type="number" placeholder="新年龄" />
              </div>
              <button @click="updateUser">应用部分更新</button>
            </div>
          </div>
          
          <div class="code-preview">
            <h4>高级泛型代码:</h4>
            <pre><code>{{ advancedGenericsCode }}</code></pre>
          </div>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <!-- 工具类型 -->
      <div class="demo-content">
        <h3>2. 工具类型 (Utility Types)</h3>
        <div class="code-demo">
          <h4>常用工具类型示例:</h4>
          <div class="utility-types">
            <div class="utility-demo">
              <h5>Pick - 选择部分属性:</h5>
              <p>用户基本信息: {{ JSON.stringify(userBasicInfo) }}</p>
            </div>

            <div class="utility-demo">
              <h5>Omit - 排除某些属性:</h5>
              <p>用户公开信息: {{ JSON.stringify(userPublicInfo) }}</p>
            </div>

            <div class="utility-demo">
              <h5>Record - 创建记录类型:</h5>
              <div class="record-demo">
                <p>用户角色权限:</p>
                <ul>
                  <li v-for="(permissions, role) in userRoles" :key="role">
                    {{ role }}: [{{ permissions.join(', ') }}]
                  </li>
                </ul>
                <button @click="addRole">添加新角色</button>
              </div>
            </div>

            <div class="utility-demo">
              <h5>Required - 必需属性:</h5>
              <p>完整配置: {{ JSON.stringify(requiredConfig) }}</p>
              <button @click="validateConfig">验证配置完整性</button>
            </div>

            <div class="utility-demo">
              <h5>Extract & Exclude - 提取/排除类型:</h5>
              <p>数字状态: {{ numberStatus }}</p>
              <p>字符串状态: {{ stringStatus }}</p>
              <div class="input-group">
                <button @click="setRandomStatus">设置随机状态</button>
              </div>
            </div>
          </div>
          
          <div class="code-preview">
            <h4>工具类型代码:</h4>
            <pre><code>{{ utilityTypesCode }}</code></pre>
          </div>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <!-- 装饰器 -->
      <div class="demo-content">
        <h3>3. 装饰器模式 (Decorator Pattern)</h3>
        <div class="code-demo">
          <h4>装饰器实现示例:</h4>
          <div class="decorator-examples">
            <div class="decorator-demo">
              <h5>方法执行日志:</h5>
              <div class="method-logs">
                <div v-for="(log, index) in methodLogs" :key="index" class="log-item">
                  {{ log }}
                </div>
              </div>
              <div class="input-group">
                <button @click="executeCalculation">执行计算 (带日志)</button>
                <button @click="executeValidation">执行验证 (带日志)</button>
                <button @click="clearLogs">清除日志</button>
              </div>
            </div>

            <div class="decorator-demo">
              <h5>性能监控:</h5>
              <div class="performance-demo">
                <p>最后执行时间: {{ lastExecutionTime }}ms</p>
                <p>执行次数: {{ executionCount }}</p>
                <button @click="performHeavyTask">执行重任务 (性能监控)</button>
              </div>
            </div>

            <div class="decorator-demo">
              <h5>缓存装饰器:</h5>
              <div class="cache-demo">
                <p>斐波那契数列 (带缓存):</p>
                <div class="input-group">
                  <input v-model.number="fibInput" type="number" placeholder="输入数字" min="0" max="40" />
                  <button @click="calculateFibonacci">计算</button>
                </div>
                <p v-if="fibResult !== null">结果: {{ fibResult }}</p>
                <p>缓存命中次数: {{ cacheHits }}</p>
                <button @click="clearCache">清除缓存</button>
              </div>
            </div>
          </div>
          
          <div class="code-preview">
            <h4>装饰器模式代码:</h4>
            <pre><code>{{ decoratorCode }}</code></pre>
          </div>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <!-- 模块和命名空间 -->
      <div class="demo-content">
        <h3>4. 模块和命名空间 (Modules & Namespaces)</h3>
        <div class="code-demo">
          <h4>命名空间示例:</h4>
          <div class="namespace-examples">
            <div class="namespace-demo">
              <h5>几何计算命名空间:</h5>
              <div class="geometry-demo">
                <p>圆形面积 (半径5): {{ circleArea }}</p>
                <p>矩形面积 (3x4): {{ rectangleArea }}</p>
                <p>三角形面积 (底6高4): {{ triangleArea }}</p>
                <div class="input-group">
                  <input v-model.number="geometryInput" type="number" placeholder="输入值" />
                  <button @click="calculateCircleArea">计算圆形面积</button>
                </div>
              </div>
            </div>

            <div class="namespace-demo">
              <h5>数据验证命名空间:</h5>
              <div class="validation-demo">
                <div class="input-group">
                  <label>邮箱:</label>
                  <input v-model="emailInput" placeholder="输入邮箱" />
                  <span :class="['validation-result', emailValidation.isValid ? 'valid' : 'invalid']">
                    {{ emailValidation.message }}
                  </span>
                </div>
                <div class="input-group">
                  <label>电话:</label>
                  <input v-model="phoneInput" placeholder="输入电话" />
                  <span :class="['validation-result', phoneValidation.isValid ? 'valid' : 'invalid']">
                    {{ phoneValidation.message }}
                  </span>
                </div>
                <div class="input-group">
                  <label>密码:</label>
                  <input v-model="passwordInput" type="password" placeholder="输入密码" />
                  <span :class="['validation-result', passwordValidation.isValid ? 'valid' : 'invalid']">
                    {{ passwordValidation.message }}
                  </span>
                </div>
              </div>
            </div>

            <div class="namespace-demo">
              <h5>模块导出示例:</h5>
              <div class="module-demo">
                <p>字符串工具函数:</p>
                <div class="input-group">
                  <input v-model="stringInput" placeholder="输入字符串" />
                </div>
                <ul>
                  <li>首字母大写: {{ capitalizedString }}</li>
                  <li>驼峰命名: {{ camelCaseString }}</li>
                  <li>短横线命名: {{ kebabCaseString }}</li>
                  <li>是否回文: {{ isPalindromeResult ? '是' : '否' }}</li>
                </ul>
              </div>
            </div>
          </div>
          
          <div class="code-preview">
            <h4>模块和命名空间代码:</h4>
            <pre><code>{{ moduleNamespaceCode }}</code></pre>
          </div>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <!-- 高级类型操作 -->
      <div class="demo-content">
        <h3>5. 高级类型操作 (Advanced Type Operations)</h3>
        <div class="code-demo">
          <h4>类型操作示例:</h4>
          <div class="type-operations">
            <div class="operation-demo">
              <h5>模板字面量类型:</h5>
              <div class="template-literal-demo">
                <p>CSS属性: {{ cssProperty }}</p>
                <p>API路径: {{ apiPath }}</p>
                <div class="input-group">
                  <select v-model="selectedProperty">
                    <option value="margin-top">margin-top</option>
                    <option value="margin-bottom">margin-bottom</option>
                    <option value="padding-left">padding-left</option>
                    <option value="padding-right">padding-right</option>
                  </select>
                  <button @click="applyCSSProperty">应用CSS属性</button>
                </div>
              </div>
            </div>

            <div class="operation-demo">
              <h5>条件类型链:</h5>
              <div class="conditional-types-demo">
                <p>当前值类型: {{ getCurrentValueType() }}</p>
                <p>处理结果: {{ processedValue }}</p>
                <div class="input-group">
                  <button @click="setStringValue">设置字符串</button>
                  <button @click="setNumberValue">设置数字</button>
                  <button @click="setArrayValue">设置数组</button>
                  <button @click="setObjectValue">设置对象</button>
                </div>
              </div>
            </div>

            <div class="operation-demo">
              <h5>递归类型:</h5>
              <div class="recursive-types-demo">
                <h6>文件树结构:</h6>
                <FileTreeComponent :tree="fileTree" @toggle="toggleNode" />
                <button @click="resetFileTree">重置文件树</button>
              </div>
            </div>
          </div>
          
          <div class="code-preview">
            <h4>高级类型操作代码:</h4>
            <pre><code>{{ advancedTypeOperationsCode }}</code></pre>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, watch } from 'vue'
import FileTreeComponent from '@/components/FileTreeComponent.vue'

// 1. 高级泛型
interface User {
  name: string
  age: number
  email: string
  password: string
}

const user = reactive<User>({
  name: '张三',
  age: 25,
  email: 'zhangsan@example.com',
  password: 'secret123'
})

// 泛型约束函数
function getUserProperty<T extends User, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key]
}

// 映射类型
type ReadonlyUser = Readonly<User>
const readonlyUser: ReadonlyUser = { ...user }

// 部分类型
const updateData = reactive<Partial<User>>({})

const tryModifyReadonly = () => {
  alert('只读对象不能被修改！这会在TypeScript编译时报错。')
}

const updateUser = () => {
  Object.assign(user, updateData)
  Object.keys(updateData).forEach(key => {
    delete updateData[key as keyof typeof updateData]
  })
  alert('用户信息已更新！')
}

// 2. 工具类型
type UserBasicInfo = Pick<User, 'name' | 'age'>
const userBasicInfo = computed<UserBasicInfo>(() => ({
  name: user.name,
  age: user.age
}))

type UserPublicInfo = Omit<User, 'password'>
const userPublicInfo = computed<UserPublicInfo>(() => {
  const { password, ...publicInfo } = user
  return publicInfo
})

type UserRoles = Record<string, string[]>
const userRoles = reactive<UserRoles>({
  admin: ['read', 'write', 'delete'],
  user: ['read', 'write'],
  guest: ['read']
})

const addRole = () => {
  const roles = ['moderator', 'editor', 'viewer']
  const randomRole = roles[Math.floor(Math.random() * roles.length)]
  if (!userRoles[randomRole]) {
    userRoles[randomRole] = ['read']
  }
}

interface Config {
  theme?: string
  language?: string
  notifications?: boolean
}

type RequiredConfig = Required<Config>
const requiredConfig: RequiredConfig = {
  theme: 'dark',
  language: 'zh-CN',
  notifications: true
}

const validateConfig = () => {
  const isValid = requiredConfig.theme && requiredConfig.language && requiredConfig.notifications !== undefined
  alert(isValid ? '配置完整！' : '配置不完整！')
}

// Extract & Exclude
type Status = 'loading' | 'success' | 'error' | 404 | 500
type StringStatus = Extract<Status, string>
type NumberStatus = Extract<Status, number>

const numberStatus = ref<NumberStatus>(404)
const stringStatus = ref<StringStatus>('loading')

const setRandomStatus = () => {
  const statuses: Status[] = ['loading', 'success', 'error', 404, 500]
  const randomStatus = statuses[Math.floor(Math.random() * statuses.length)]
  
  if (typeof randomStatus === 'string') {
    stringStatus.value = randomStatus
  } else {
    numberStatus.value = randomStatus
  }
}

// 3. 装饰器模式
const methodLogs = ref<string[]>([])
const lastExecutionTime = ref<number>(0)
const executionCount = ref<number>(0)

// 日志装饰器函数
function logMethod(target: any, methodName: string, originalMethod: Function) {
  return function(this: any, ...args: any[]) {
    const timestamp = new Date().toLocaleTimeString()
    methodLogs.value.push(`[${timestamp}] 执行方法: ${methodName}`)
    const result = originalMethod.apply(this, args)
    methodLogs.value.push(`[${timestamp}] 方法 ${methodName} 执行完成`)
    return result
  }
}

// 性能监控装饰器
function performanceMonitor(target: any, methodName: string, originalMethod: Function) {
  return function(this: any, ...args: any[]) {
    const start = performance.now()
    const result = originalMethod.apply(this, args)
    const end = performance.now()
    lastExecutionTime.value = Math.round(end - start)
    executionCount.value++
    return result
  }
}

const executeCalculation = () => {
  const decoratedMethod = logMethod(null, 'calculation', () => {
    return Math.sqrt(Math.random() * 1000)
  })
  decoratedMethod()
}

const executeValidation = () => {
  const decoratedMethod = logMethod(null, 'validation', () => {
    return user.email.includes('@')
  })
  decoratedMethod()
}

const performHeavyTask = () => {
  const decoratedMethod = performanceMonitor(null, 'heavyTask', () => {
    // 模拟重任务
    let result = 0
    for (let i = 0; i < 1000000; i++) {
      result += Math.random()
    }
    return result
  })
  decoratedMethod()
}

const clearLogs = () => {
  methodLogs.value = []
}

// 缓存装饰器
const fibCache = new Map<number, number>()
const cacheHits = ref<number>(0)
const fibInput = ref<number>(10)
const fibResult = ref<number | null>(null)

function memoize(fn: Function) {
  return function(n: number) {
    if (fibCache.has(n)) {
      cacheHits.value++
      return fibCache.get(n)
    }
    const result = fn(n)
    fibCache.set(n, result)
    return result
  }
}

const fibonacci = memoize((n: number): number => {
  if (n <= 1) return n
  return fibonacci(n - 1) + fibonacci(n - 2)
})

const calculateFibonacci = () => {
  if (fibInput.value >= 0 && fibInput.value <= 40) {
    fibResult.value = fibonacci(fibInput.value)
  } else {
    alert('请输入0-40之间的数字')
  }
}

const clearCache = () => {
  fibCache.clear()
  cacheHits.value = 0
  fibResult.value = null
}

// 4. 命名空间
namespace Geometry {
  export function calculateCircleArea(radius: number): number {
    return Math.PI * radius * radius
  }

  export function calculateRectangleArea(width: number, height: number): number {
    return width * height
  }

  export function calculateTriangleArea(base: number, height: number): number {
    return (base * height) / 2
  }
}

namespace Validation {
  export function validateEmail(email: string): {isValid: boolean, message: string} {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const isValid = emailRegex.test(email)
    return {
      isValid,
      message: isValid ? '邮箱格式正确' : '邮箱格式不正确'
    }
  }

  export function validatePhone(phone: string): {isValid: boolean, message: string} {
    const phoneRegex = /^1[3-9]\d{9}$/
    const isValid = phoneRegex.test(phone)
    return {
      isValid,
      message: isValid ? '手机号格式正确' : '手机号格式不正确'
    }
  }

  export function validatePassword(password: string): {isValid: boolean, message: string} {
    const isValid = password.length >= 6
    return {
      isValid,
      message: isValid ? '密码强度合格' : '密码至少需要6位'
    }
  }
}

const geometryInput = ref<number>(5)
const circleArea = ref<number>(Geometry.calculateCircleArea(5))
const rectangleArea = ref<number>(Geometry.calculateRectangleArea(3, 4))
const triangleArea = ref<number>(Geometry.calculateTriangleArea(6, 4))

const calculateCircleArea = () => {
  circleArea.value = Geometry.calculateCircleArea(geometryInput.value)
}

// 验证示例
const emailInput = ref<string>('')
const phoneInput = ref<string>('')
const passwordInput = ref<string>('')

const emailValidation = computed(() => Validation.validateEmail(emailInput.value))
const phoneValidation = computed(() => Validation.validatePhone(phoneInput.value))
const passwordValidation = computed(() => Validation.validatePassword(passwordInput.value))

// 字符串工具模块
namespace StringUtils {
  export function capitalize(str: string): string {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase()
  }

  export function toCamelCase(str: string): string {
    return str.replace(/[-_\s]+(.)?/g, (_, char) => char ? char.toUpperCase() : '')
  }

  export function toKebabCase(str: string): string {
    return str.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase()
  }

  export function isPalindrome(str: string): boolean {
    const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '')
    return cleaned === cleaned.split('').reverse().join('')
  }
}

const stringInput = ref<string>('hello world')
const capitalizedString = computed(() => StringUtils.capitalize(stringInput.value))
const camelCaseString = computed(() => StringUtils.toCamelCase(stringInput.value))
const kebabCaseString = computed(() => StringUtils.toKebabCase(stringInput.value))
const isPalindromeResult = computed(() => StringUtils.isPalindrome(stringInput.value))

// 5. 高级类型操作
type CSSProperty = `${'margin' | 'padding'}-${'top' | 'bottom' | 'left' | 'right'}`
type APIPath = `/api/${'users' | 'posts' | 'comments'}/${number}`

const selectedProperty = ref<CSSProperty>('margin-top')
const cssProperty = ref<CSSProperty>('margin-top')
const apiPath = ref<APIPath>('/api/users/1')

const applyCSSProperty = () => {
  cssProperty.value = selectedProperty.value
  const userId = Math.floor(Math.random() * 100) + 1
  apiPath.value = `/api/users/${userId}`
}

// 条件类型
type ProcessValue<T> = T extends string 
  ? `String: ${T}` 
  : T extends number 
  ? `Number: ${T}` 
  : T extends any[] 
  ? `Array with ${T['length']} items` 
  : 'Unknown type'

const currentValue = ref<string | number | any[] | object>('Hello')
const processedValue = computed(() => {
  if (typeof currentValue.value === 'string') {
    return `String: ${currentValue.value}`
  } else if (typeof currentValue.value === 'number') {
    return `Number: ${currentValue.value}`
  } else if (Array.isArray(currentValue.value)) {
    return `Array with ${currentValue.value.length} items`
  } else {
    return 'Object type'
  }
})

const getCurrentValueType = () => {
  if (typeof currentValue.value === 'string') return 'string'
  if (typeof currentValue.value === 'number') return 'number'
  if (Array.isArray(currentValue.value)) return 'array'
  return 'object'
}

const setStringValue = () => {
  currentValue.value = `String-${Date.now()}`
}

const setNumberValue = () => {
  currentValue.value = Math.floor(Math.random() * 100)
}

const setArrayValue = () => {
  currentValue.value = [1, 2, 3, Math.floor(Math.random() * 10)]
}

const setObjectValue = () => {
  currentValue.value = { id: Date.now(), name: 'Object' }
}

// 递归类型 - 文件树
interface FileNode {
  name: string
  type: 'file' | 'folder'
  children?: FileNode[]
  expanded?: boolean
}

const fileTree = reactive<FileNode>({
  name: 'src',
  type: 'folder',
  expanded: true,
  children: [
    {
      name: 'components',
      type: 'folder',
      expanded: false,
      children: [
        { name: 'Button.vue', type: 'file' },
        { name: 'Input.vue', type: 'file' }
      ]
    },
    {
      name: 'views',
      type: 'folder',
      expanded: false,
      children: [
        { name: 'Home.vue', type: 'file' },
        { name: 'About.vue', type: 'file' }
      ]
    },
    { name: 'main.ts', type: 'file' },
    { name: 'App.vue', type: 'file' }
  ]
})

const toggleNode = (path: number[]) => {
  let current = fileTree
  for (let i = 0; i < path.length - 1; i++) {
    current = current.children![path[i]]
  }
  const target = current.children![path[path.length - 1]]
  if (target.type === 'folder') {
    target.expanded = !target.expanded
  }
}

const resetFileTree = () => {
  fileTree.expanded = true
  if (fileTree.children) {
    fileTree.children.forEach(child => {
      if (child.children) child.expanded = false
    })
  }
}

// 代码展示字符串
const advancedGenericsCode = `// 泛型约束
function getUserProperty<T extends User, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key]
}

// 映射类型
type ReadonlyUser = Readonly<User>
type PartialUser = Partial<User>

// 条件类型
type NonNullable<T> = T extends null | undefined ? never : T

// 分布式条件类型
type ToArray<T> = T extends any ? T[] : never
type StrArrOrNumArr = ToArray<string | number> // string[] | number[]`

const utilityTypesCode = `// 工具类型示例
type UserBasicInfo = Pick<User, 'name' | 'age'>
type UserPublicInfo = Omit<User, 'password'>
type UserRoles = Record<string, string[]>
type RequiredConfig = Required<Config>

// Extract & Exclude
type Status = 'loading' | 'success' | 'error' | 404 | 500
type StringStatus = Extract<Status, string>  // 'loading' | 'success' | 'error'
type NumberStatus = Extract<Status, number>  // 404 | 500
type NonErrorStatus = Exclude<Status, 'error' | 404 | 500>  // 'loading' | 'success'`

const decoratorCode = `// 装饰器模式实现
function logMethod(target: any, methodName: string, originalMethod: Function) {
  return function(...args: any[]) {
    console.log(\`执行方法: \${methodName}\`)
    const result = originalMethod.apply(this, args)
    console.log(\`方法 \${methodName} 执行完成\`)
    return result
  }
}

// 性能监控装饰器
function performanceMonitor(originalMethod: Function) {
  return function(...args: any[]) {
    const start = performance.now()
    const result = originalMethod.apply(this, args)
    const end = performance.now()
    console.log(\`执行时间: \${end - start}ms\`)
    return result
  }
}

// 缓存装饰器
function memoize(fn: Function) {
  const cache = new Map()
  return function(...args: any[]) {
    const key = JSON.stringify(args)
    if (cache.has(key)) {
      return cache.get(key)
    }
    const result = fn.apply(this, args)
    cache.set(key, result)
    return result
  }
}`

const moduleNamespaceCode = `// 命名空间
namespace Geometry {
  export function calculateCircleArea(radius: number): number {
    return Math.PI * radius * radius
  }
  
  export function calculateRectangleArea(width: number, height: number): number {
    return width * height
  }
}

namespace Validation {
  export function validateEmail(email: string): boolean {
    return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)
  }
  
  export function validatePhone(phone: string): boolean {
    return /^1[3-9]\\d{9}$/.test(phone)
  }
}

// 模块导出
export namespace StringUtils {
  export function capitalize(str: string): string {
    return str.charAt(0).toUpperCase() + str.slice(1)
  }
  
  export function toCamelCase(str: string): string {
    return str.replace(/[-_\\s]+(.)?/g, (_, char) => char ? char.toUpperCase() : '')
  }
}`

const advancedTypeOperationsCode = `// 模板字面量类型
type CSSProperty = \`\${'margin' | 'padding'}-\${'top' | 'bottom' | 'left' | 'right'}\`
type APIPath = \`/api/\${'users' | 'posts'}/\${number}\`

// 条件类型链
type ProcessValue<T> = T extends string 
  ? \`String: \${T}\` 
  : T extends number 
  ? \`Number: \${T}\` 
  : T extends any[] 
  ? \`Array with \${T['length']} items\` 
  : 'Unknown type'

// 递归类型
interface FileNode {
  name: string
  type: 'file' | 'folder'
  children?: FileNode[]
}

// 深度只读
type DeepReadonly<T> = {
  readonly [P in keyof T]: T[P] extends object ? DeepReadonly<T[P]> : T[P]
}

// 类型映射
type Getters<T> = {
  [K in keyof T as \`get\${Capitalize<string & K>}\`]: () => T[K]
}`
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
}

.code-demo {
  background-color: #f9f9f9;
  padding: 20px;
  border-radius: 8px;
  margin: 15px 0;
}

.generic-constraints,
.utility-types,
.decorator-examples,
.namespace-examples,
.type-operations {
  display: grid;
  gap: 20px;
  margin: 15px 0;
}

.utility-demo,
.decorator-demo,
.namespace-demo,
.operation-demo {
  background-color: white;
  padding: 15px;
  border-radius: 6px;
  border: 1px solid #e0e0e0;
}

.readonly-demo,
.partial-demo,
.record-demo,
.method-logs,
.performance-demo,
.cache-demo,
.geometry-demo,
.validation-demo,
.module-demo,
.template-literal-demo,
.conditional-types-demo,
.recursive-types-demo {
  background-color: #f8f9fa;
  padding: 15px;
  border-radius: 6px;
  margin: 10px 0;
  border-left: 4px solid #409eff;
}

.log-item {
  background-color: #e7f3ff;
  padding: 5px 10px;
  border-radius: 4px;
  margin: 5px 0;
  font-family: 'Monaco', 'Cascadia Code', monospace;
  font-size: 12px;
  border-left: 3px solid #409eff;
}

.validation-result {
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: bold;
}

.validation-result.valid {
  background-color: #f0f9ff;
  color: #059669;
  border: 1px solid #059669;
}

.validation-result.invalid {
  background-color: #fef2f2;
  color: #dc2626;
  border: 1px solid #dc2626;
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

.input-group {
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
.input-group select {
  padding: 6px 10px;
  border: 1px solid #d1d5db;
  border-radius: 4px;
  font-size: 14px;
}

.input-group input:focus,
.input-group select:focus {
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

ul {
  margin: 10px 0;
  padding-left: 20px;
}

li {
  margin: 5px 0;
  color: #374151;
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

span {
  margin: 0 5px;
}

.method-logs {
  max-height: 200px;
  overflow-y: auto;
}
</style>
