<template>
  <div class="typescript-basics-demo">
    <div class="demo-section">
      <h2 class="demo-title">TypeScript 基础语法 Demo</h2>
      
      <!-- 基础类型 -->
      <div class="demo-content">
        <h3>1. 基础类型 (Basic Types)</h3>
        <div class="code-demo">
          <h4>数据展示:</h4>
          <ul>
            <li>字符串: {{ basicTypes.stringValue }}</li>
            <li>数字: {{ basicTypes.numberValue }}</li>
            <li>布尔值: {{ basicTypes.booleanValue }}</li>
            <li>数组: [{{ basicTypes.arrayValue.join(', ') }}]</li>
            <li>元组: [{{ basicTypes.tupleValue.join(', ') }}]</li>
            <li>枚举: {{ basicTypes.enumValue }}</li>
            <li>Any类型: {{ basicTypes.anyValue }}</li>
            <li>Unknown类型: {{ unknownValueDisplay }}</li>
          </ul>
          
          <div class="interactive-section">
            <h4>交互操作:</h4>
            <div class="input-group">
              <label>修改字符串:</label>
              <input v-model="basicTypes.stringValue" placeholder="输入字符串" />
            </div>
            <div class="input-group">
              <label>修改数字:</label>
              <input v-model.number="basicTypes.numberValue" type="number" placeholder="输入数字" />
            </div>
            <div class="input-group">
              <label>切换布尔值:</label>
              <button @click="basicTypes.booleanValue = !basicTypes.booleanValue">
                {{ basicTypes.booleanValue ? '切换为false' : '切换为true' }}
              </button>
            </div>
          </div>
          
          <div class="code-preview">
            <h4>TypeScript 代码:</h4>
            <pre><code>{{ basicTypesCode }}</code></pre>
          </div>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <!-- 接口和类型别名 -->
      <div class="demo-content">
        <h3>2. 接口和类型别名 (Interfaces & Type Aliases)</h3>
        <div class="code-demo">
          <h4>用户信息 (Interface):</h4>
          <div class="user-info">
            <p><strong>姓名:</strong> {{ userInfo.name }}</p>
            <p><strong>年龄:</strong> {{ userInfo.age }}</p>
            <p><strong>邮箱:</strong> {{ userInfo.email }}</p>
            <p><strong>地址:</strong> {{ userInfo.address.city }}, {{ userInfo.address.street }}</p>
            <p><strong>爱好:</strong> {{ userInfo.hobbies.join(', ') }}</p>
            <p><strong>电话:</strong> {{ userInfo.phone || '未提供' }}</p>
          </div>
          
          <div class="edit-form">
            <h4>编辑用户信息:</h4>
            <div class="input-group">
              <label>姓名:</label>
              <input v-model="userInfo.name" />
            </div>
            <div class="input-group">
              <label>年龄:</label>
              <input v-model.number="userInfo.age" type="number" />
            </div>
            <div class="input-group">
              <label>邮箱:</label>
              <input v-model="userInfo.email" type="email" />
            </div>
            <div class="input-group">
              <label>城市:</label>
              <input v-model="userInfo.address.city" />
            </div>
          </div>

          <div class="shape-demo">
            <h4>形状计算 (Type Aliases):</h4>
            <p>当前形状: {{ currentShape.type }}</p>
            <p v-if="currentShape.type === 'circle'">半径: {{ currentShape.radius }}, 面积: {{ calculateArea() }}</p>
            <p v-else-if="currentShape.type === 'rectangle'">
              宽度: {{ currentShape.width }}, 高度: {{ currentShape.height }}, 面积: {{ calculateArea() }}
            </p>
            <div class="shape-controls">
              <button @click="switchToCircle">切换为圆形</button>
              <button @click="switchToRectangle">切换为矩形</button>
            </div>
          </div>
          
          <div class="code-preview">
            <h4>TypeScript 接口定义:</h4>
            <pre><code>{{ interfaceCode }}</code></pre>
          </div>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <!-- 函数类型 -->
      <div class="demo-content">
        <h3>3. 函数类型 (Function Types)</h3>
        <div class="code-demo">
          <h4>函数示例:</h4>
          <div class="function-examples">
            <div class="function-demo">
              <h5>基础函数:</h5>
              <p>加法计算: {{ addResult }}</p>
              <div class="input-group">
                <input v-model.number="num1" type="number" placeholder="数字1" />
                <input v-model.number="num2" type="number" placeholder="数字2" />
                <button @click="calculateAdd">计算</button>
              </div>
            </div>

            <div class="function-demo">
              <h5>可选参数函数:</h5>
              <p>问候: {{ greetingResult }}</p>
              <div class="input-group">
                <input v-model="nameInput" placeholder="姓名" />
                <input v-model="titleInput" placeholder="称谓(可选)" />
                <button @click="generateGreeting">生成问候</button>
              </div>
            </div>

            <div class="function-demo">
              <h5>剩余参数函数:</h5>
              <p>数字列表: [{{ numberList.join(', ') }}]</p>
              <p>求和结果: {{ sumResult }}</p>
              <div class="input-group">
                <input v-model="newNumber" type="number" placeholder="添加数字" />
                <button @click="addNumber">添加</button>
                <button @click="calculateSum">计算总和</button>
                <button @click="clearNumbers">清空</button>
              </div>
            </div>

            <div class="function-demo">
              <h5>箭头函数和高阶函数:</h5>
              <p>原数组: [{{ originalArray.join(', ') }}]</p>
              <p>映射结果: [{{ mappedArray.join(', ') }}]</p>
              <p>过滤结果: [{{ filteredArray.join(', ') }}]</p>
              <div class="input-group">
                <button @click="transformArray">转换数组</button>
                <button @click="resetArray">重置数组</button>
              </div>
            </div>
          </div>
          
          <div class="code-preview">
            <h4>函数类型定义:</h4>
            <pre><code>{{ functionTypesCode }}</code></pre>
          </div>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <!-- 泛型基础 -->
      <div class="demo-content">
        <h3>4. 泛型基础 (Generics)</h3>
        <div class="code-demo">
          <h4>泛型函数示例:</h4>
          <div class="generic-examples">
            <div class="generic-demo">
              <h5>泛型数组操作:</h5>
              <p>字符串数组: [{{ stringArray.join(', ') }}]</p>
              <p>数字数组: [{{ numberArray.join(', ') }}]</p>
              <p>第一个元素 (字符串): {{ firstString }}</p>
              <p>第一个元素 (数字): {{ firstNumber }}</p>
              <p>最后一个元素 (字符串): {{ lastString }}</p>
              <p>最后一个元素 (数字): {{ lastNumber }}</p>
              
              <div class="input-group">
                <input v-model="newStringItem" placeholder="添加字符串" />
                <button @click="addStringItem">添加到字符串数组</button>
              </div>
              <div class="input-group">
                <input v-model.number="newNumberItem" type="number" placeholder="添加数字" />
                <button @click="addNumberItem">添加到数字数组</button>
              </div>
            </div>

            <div class="generic-demo">
              <h5>泛型接口 - 响应数据:</h5>
              <div class="api-responses">
                <div class="response-item">
                  <h6>用户响应:</h6>
                  <pre>{{ JSON.stringify(userResponse, null, 2) }}</pre>
                </div>
                <div class="response-item">
                  <h6>产品响应:</h6>
                  <pre>{{ JSON.stringify(productResponse, null, 2) }}</pre>
                </div>
              </div>
              <button @click="simulateApiCalls">模拟API调用</button>
            </div>
          </div>
          
          <div class="code-preview">
            <h4>泛型代码:</h4>
            <pre><code>{{ genericsCode }}</code></pre>
          </div>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <!-- 类型断言和类型守卫 -->
      <div class="demo-content">
        <h3>5. 类型断言和类型守卫 (Type Assertions & Type Guards)</h3>
        <div class="code-demo">
          <h4>类型断言示例:</h4>
          <div class="assertion-examples">
            <div class="assertion-demo">
              <h5>DOM元素类型断言:</h5>
              <p>输入框值: {{ inputValue }}</p>
              <button @click="getInputValue">获取输入框值 (类型断言)</button>
              <input ref="inputRef" v-model="inputValue" placeholder="测试输入框" />
            </div>

            <div class="assertion-demo">
              <h5>联合类型和类型守卫:</h5>
              <p>当前值: {{ currentUnionValue }}</p>
              <p>类型: {{ getValueType(currentUnionValue) }}</p>
              <p>处理结果: {{ processUnionValue(currentUnionValue) }}</p>
              <div class="input-group">
                <button @click="setStringValue">设置字符串值</button>
                <button @click="setNumberValue">设置数字值</button>
                <button @click="setBooleanValue">设置布尔值</button>
              </div>
            </div>

            <div class="assertion-demo">
              <h5>自定义类型守卫:</h5>
              <div class="animal-demo">
                <p>当前动物: {{ currentAnimal.name }} ({{ currentAnimal.type }})</p>
                <p v-if="isDog(currentAnimal)">这是一只狗，品种: {{ currentAnimal.breed }}</p>
                <p v-else-if="isCat(currentAnimal)">这是一只猫，颜色: {{ currentAnimal.color }}</p>
                <div class="input-group">
                  <button @click="switchToDog">切换为狗</button>
                  <button @click="switchToCat">切换为猫</button>
                </div>
              </div>
            </div>
          </div>
          
          <div class="code-preview">
            <h4>类型断言和守卫代码:</h4>
            <pre><code>{{ typeGuardsCode }}</code></pre>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, nextTick } from 'vue'

// 1. 基础类型定义
const basicTypes = reactive({
  stringValue: 'Hello TypeScript!' as string,
  numberValue: 42 as number,
  booleanValue: true as boolean,
  arrayValue: [1, 2, 3, 4, 5] as number[],
  tupleValue: ['TypeScript', 2023] as [string, number],
  enumValue: 'Red' as Color,
  anyValue: 'any类型可以是任何值' as any
})

// 枚举定义
enum Color {
  Red = 'Red',
  Green = 'Green',
  Blue = 'Blue'
}

// Unknown 类型
const unknownValue: unknown = 'unknown类型的值'
const unknownValueDisplay = computed(() => {
  if (typeof unknownValue === 'string') {
    return unknownValue
  }
  return '未知类型'
})

// 2. 接口和类型别名
interface User {
  name: string
  age: number
  email: string
  address: {
    city: string
    street: string
  }
  hobbies: string[]
  phone?: string  // 可选属性
}

const userInfo = reactive<User>({
  name: '张三',
  age: 25,
  email: 'zhangsan@example.com',
  address: {
    city: '北京',
    street: '朝阳区某街道'
  },
  hobbies: ['编程', '阅读', '运动'],
  phone: '138xxxx8888'
})

// 类型别名
type Circle = {
  type: 'circle'
  radius: number
}

type Rectangle = {
  type: 'rectangle'
  width: number
  height: number
}

type Shape = Circle | Rectangle

const currentShape = ref<Shape>({
  type: 'circle',
  radius: 5
})

// 3. 函数类型
const num1 = ref<number>(0)
const num2 = ref<number>(0)
const addResult = ref<number>(0)

const nameInput = ref<string>('')
const titleInput = ref<string>('')
const greetingResult = ref<string>('')

const numberList = ref<number[]>([])
const newNumber = ref<number>(0)
const sumResult = ref<number>(0)

const originalArray = ref<number[]>([1, 2, 3, 4, 5])
const mappedArray = ref<number[]>([])
const filteredArray = ref<number[]>([])

// 4. 泛型
const stringArray = ref<string[]>(['TypeScript', 'Vue3', 'Vite'])
const numberArray = ref<number[]>([10, 20, 30])
const newStringItem = ref<string>('')
const newNumberItem = ref<number>(0)

// 泛型接口
interface ApiResponse<T> {
  success: boolean
  data: T
  message: string
  timestamp: number
}

const userResponse = ref<ApiResponse<User> | null>(null)
const productResponse = ref<ApiResponse<{id: number, name: string, price: number}> | null>(null)

// 5. 类型断言和类型守卫
const inputRef = ref<HTMLInputElement>()
const inputValue = ref<string>('')

type UnionValue = string | number | boolean
const currentUnionValue = ref<UnionValue>('初始字符串值')

// 动物类型定义
interface Dog {
  type: 'dog'
  name: string
  breed: string
}

interface Cat {
  type: 'cat'
  name: string
  color: string
}

type Animal = Dog | Cat

const currentAnimal = ref<Animal>({
  type: 'dog',
  name: '旺财',
  breed: '金毛'
})

// 方法定义
const calculateAdd = (): void => {
  addResult.value = add(num1.value, num2.value)
}

const generateGreeting = (): void => {
  greetingResult.value = greet(nameInput.value, titleInput.value)
}

const addNumber = (): void => {
  if (newNumber.value) {
    numberList.value.push(newNumber.value)
    newNumber.value = 0
  }
}

const calculateSum = (): void => {
  sumResult.value = sum(...numberList.value)
}

const clearNumbers = (): void => {
  numberList.value = []
  sumResult.value = 0
}

const transformArray = (): void => {
  mappedArray.value = map(originalArray.value, (x: number) => x * 2)
  filteredArray.value = filter(originalArray.value, (x: number) => x > 2)
}

const resetArray = (): void => {
  originalArray.value = [1, 2, 3, 4, 5]
  mappedArray.value = []
  filteredArray.value = []
}

const switchToCircle = (): void => {
  currentShape.value = { type: 'circle', radius: 8 }
}

const switchToRectangle = (): void => {
  currentShape.value = { type: 'rectangle', width: 6, height: 4 }
}

const calculateArea = (): number => {
  return getArea(currentShape.value)
}

const addStringItem = (): void => {
  if (newStringItem.value.trim()) {
    stringArray.value.push(newStringItem.value)
    newStringItem.value = ''
  }
}

const addNumberItem = (): void => {
  if (newNumberItem.value) {
    numberArray.value.push(newNumberItem.value)
    newNumberItem.value = 0
  }
}

const simulateApiCalls = (): void => {
  userResponse.value = createApiResponse(userInfo, '用户数据获取成功')
  productResponse.value = createApiResponse(
    { id: 1, name: 'MacBook Pro', price: 12999 },
    '产品数据获取成功'
  )
}

const getInputValue = (): void => {
  // 类型断言示例
  if (inputRef.value) {
    const element = inputRef.value as HTMLInputElement
    console.log('输入框类型:', element.type)
    console.log('输入框值:', element.value)
  }
}

const setStringValue = (): void => {
  currentUnionValue.value = `字符串值-${Date.now()}`
}

const setNumberValue = (): void => {
  currentUnionValue.value = Math.floor(Math.random() * 100)
}

const setBooleanValue = (): void => {
  currentUnionValue.value = Math.random() > 0.5
}

const switchToDog = (): void => {
  currentAnimal.value = {
    type: 'dog',
    name: '小黄',
    breed: '柴犬'
  }
}

const switchToCat = (): void => {
  currentAnimal.value = {
    type: 'cat',
    name: '小白',
    color: '白色'
  }
}

// 计算属性
const firstString = computed(() => getFirst(stringArray.value))
const firstNumber = computed(() => getFirst(numberArray.value))
const lastString = computed(() => getLast(stringArray.value))
const lastNumber = computed(() => getLast(numberArray.value))

// 函数实现
function add(a: number, b: number): number {
  return a + b
}

function greet(name: string, title?: string): string {
  return title ? `${title} ${name}，您好！` : `${name}，您好！`
}

function sum(...numbers: number[]): number {
  return numbers.reduce((total, num) => total + num, 0)
}

// 高阶函数
function map<T, U>(array: T[], callback: (item: T) => U): U[] {
  return array.map(callback)
}

function filter<T>(array: T[], predicate: (item: T) => boolean): T[] {
  return array.filter(predicate)
}

// 泛型函数
function getFirst<T>(array: T[]): T | undefined {
  return array[0]
}

function getLast<T>(array: T[]): T | undefined {
  return array[array.length - 1]
}

function createApiResponse<T>(data: T, message: string): ApiResponse<T> {
  return {
    success: true,
    data,
    message,
    timestamp: Date.now()
  }
}

// 形状面积计算
function getArea(shape: Shape): number {
  switch (shape.type) {
    case 'circle':
      return Math.PI * shape.radius * shape.radius
    case 'rectangle':
      return shape.width * shape.height
    default:
      return 0
  }
}

// 类型守卫
function isDog(animal: Animal): animal is Dog {
  return animal.type === 'dog'
}

function isCat(animal: Animal): animal is Cat {
  return animal.type === 'cat'
}

function getValueType(value: UnionValue): string {
  return typeof value
}

function processUnionValue(value: UnionValue): string {
  if (typeof value === 'string') {
    return `字符串长度: ${value.length}`
  } else if (typeof value === 'number') {
    return `数字平方: ${value * value}`
  } else {
    return `布尔值取反: ${!value}`
  }
}

// 代码展示
const basicTypesCode = `// 基础类型定义
let stringValue: string = 'Hello TypeScript!'
let numberValue: number = 42
let booleanValue: boolean = true
let arrayValue: number[] = [1, 2, 3, 4, 5]
let tupleValue: [string, number] = ['TypeScript', 2023]

enum Color {
  Red = 'Red',
  Green = 'Green',
  Blue = 'Blue'
}

let anyValue: any = 'any类型可以是任何值'
let unknownValue: unknown = 'unknown需要类型检查'`

const interfaceCode = `// 接口定义
interface User {
  name: string
  age: number
  email: string
  address: {
    city: string
    street: string
  }
  hobbies: string[]
  phone?: string  // 可选属性
}

// 类型别名
type Circle = {
  type: 'circle'
  radius: number
}

type Rectangle = {
  type: 'rectangle'
  width: number
  height: number
}

type Shape = Circle | Rectangle  // 联合类型`

const functionTypesCode = `// 函数类型
function add(a: number, b: number): number {
  return a + b
}

// 可选参数
function greet(name: string, title?: string): string {
  return title ? \`\${title} \${name}，您好！\` : \`\${name}，您好！\`
}

// 剩余参数
function sum(...numbers: number[]): number {
  return numbers.reduce((total, num) => total + num, 0)
}

// 高阶函数
function map<T, U>(array: T[], callback: (item: T) => U): U[] {
  return array.map(callback)
}`

const genericsCode = `// 泛型函数
function getFirst<T>(array: T[]): T | undefined {
  return array[0]
}

function getLast<T>(array: T[]): T | undefined {
  return array[array.length - 1]
}

// 泛型接口
interface ApiResponse<T> {
  success: boolean
  data: T
  message: string
  timestamp: number
}

function createApiResponse<T>(data: T, message: string): ApiResponse<T> {
  return {
    success: true,
    data,
    message,
    timestamp: Date.now()
  }
}`

const typeGuardsCode = `// 类型断言
const element = inputRef.value as HTMLInputElement

// 联合类型
type UnionValue = string | number | boolean

// 类型守卫
function isDog(animal: Animal): animal is Dog {
  return animal.type === 'dog'
}

function isCat(animal: Animal): animal is Cat {
  return animal.type === 'cat'
}

// 类型检查
function processValue(value: UnionValue): string {
  if (typeof value === 'string') {
    return \`字符串长度: \${value.length}\`
  } else if (typeof value === 'number') {
    return \`数字平方: \${value * value}\`
  } else {
    return \`布尔值取反: \${!value}\`
  }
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

.interactive-section {
  background-color: white;
  padding: 15px;
  border-radius: 6px;
  margin: 15px 0;
  border: 1px solid #e0e0e0;
}

.user-info {
  background-color: #f0f9ff;
  padding: 15px;
  border-radius: 6px;
  margin: 15px 0;
  border-left: 4px solid #409eff;
}

.edit-form {
  background-color: white;
  padding: 15px;
  border-radius: 6px;
  margin: 15px 0;
  border: 1px solid #e0e0e0;
}

.shape-demo {
  background-color: #fff7ed;
  padding: 15px;
  border-radius: 6px;
  margin: 15px 0;
  border-left: 4px solid #f97316;
}

.shape-controls {
  margin-top: 10px;
}

.function-examples {
  display: grid;
  gap: 20px;
  margin: 15px 0;
}

.function-demo {
  background-color: white;
  padding: 15px;
  border-radius: 6px;
  border: 1px solid #e0e0e0;
}

.generic-examples {
  display: grid;
  gap: 20px;
  margin: 15px 0;
}

.generic-demo {
  background-color: white;
  padding: 15px;
  border-radius: 6px;
  border: 1px solid #e0e0e0;
}

.api-responses {
  display: grid;
  gap: 15px;
  margin: 15px 0;
}

.response-item {
  background-color: #f5f5f5;
  padding: 10px;
  border-radius: 4px;
}

.assertion-examples {
  display: grid;
  gap: 20px;
  margin: 15px 0;
}

.assertion-demo {
  background-color: white;
  padding: 15px;
  border-radius: 6px;
  border: 1px solid #e0e0e0;
}

.animal-demo {
  background-color: #f0fdf4;
  padding: 15px;
  border-radius: 6px;
  border-left: 4px solid #22c55e;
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

.input-group input {
  padding: 6px 10px;
  border: 1px solid #d1d5db;
  border-radius: 4px;
  font-size: 14px;
}

.input-group input:focus {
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
}

p {
  margin: 8px 0;
  color: #374151;
}

strong {
  color: #1f2937;
}
</style>
