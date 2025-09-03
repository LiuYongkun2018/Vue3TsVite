<template>
  <div class="directives-demo">
    <div class="demo-section">
      <h2 class="demo-title">指令 Demo</h2>
      
      <!-- 内置指令 -->
      <div class="demo-content">
        <h3>1. 内置指令</h3>
        
        <h4>v-show 和 v-if:</h4>
        <div class="control-group">
          <button @click="toggleShow">切换 v-show</button>
          <button @click="toggleIf">切换 v-if</button>
        </div>
        <p v-show="showElement">这是 v-show 控制的元素 (display切换)</p>
        <p v-if="ifElement">这是 v-if 控制的元素 (DOM添加/移除)</p>

        <h4>v-for 列表渲染:</h4>
        <div class="list-controls">
          <input v-model="newItem" @keyup.enter="addItem" placeholder="按回车添加项目" />
          <button @click="addItem">添加项目</button>
          <button @click="clearItems">清空列表</button>
        </div>
        <ul v-if="items.length > 0">
          <li v-for="(item, index) in items" :key="item.id" class="list-item">
            <span>{{ index + 1 }}. {{ item.text }}</span>
            <button @click="removeItem(index)" class="remove-btn">删除</button>
          </li>
        </ul>
        <p v-else>列表为空</p>

        <h4>v-model 表单绑定:</h4>
        <div class="form-demo">
          <div class="input-group">
            <label>文本输入:</label>
            <input v-model="formData.text" placeholder="输入文本" />
            <span>值: {{ formData.text }}</span>
          </div>
          
          <div class="input-group">
            <label>多行文本:</label>
            <textarea v-model="formData.textarea" placeholder="输入多行文本"></textarea>
            <span>值: {{ formData.textarea }}</span>
          </div>
          
          <div class="input-group">
            <label>复选框:</label>
            <input type="checkbox" v-model="formData.checkbox" />
            <span>值: {{ formData.checkbox }}</span>
          </div>
          
          <div class="input-group">
            <label>单选框:</label>
            <label><input type="radio" v-model="formData.radio" value="option1" /> 选项1</label>
            <label><input type="radio" v-model="formData.radio" value="option2" /> 选项2</label>
            <span>值: {{ formData.radio }}</span>
          </div>
          
          <div class="input-group">
            <label>下拉选择:</label>
            <select v-model="formData.select">
              <option value="">请选择</option>
              <option value="vue">Vue.js</option>
              <option value="react">React</option>
              <option value="angular">Angular</option>
            </select>
            <span>值: {{ formData.select }}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <!-- 事件修饰符 -->
      <div class="demo-content">
        <h3>2. 事件修饰符</h3>
        
        <h4>阻止默认行为 (.prevent):</h4>
        <form @submit.prevent="handleSubmit" class="demo-form">
          <input v-model="submitData" placeholder="输入数据" />
          <button type="submit">提交 (不会刷新页面)</button>
        </form>
        <p v-if="submitResult">提交结果: {{ submitResult }}</p>

        <h4>停止冒泡 (.stop):</h4>
        <div @click="outerClick" class="outer-box">
          外层 div (会触发)
          <div @click.stop="innerClick" class="inner-box">
            内层 div (不会冒泡)
          </div>
        </div>
        <p>点击事件日志: {{ clickLog.join(', ') }}</p>

        <h4>按键修饰符:</h4>
        <div class="key-demo">
          <input @keyup.enter="onEnter" placeholder="按回车键" />
          <input @keyup.esc="onEscape" placeholder="按ESC键" />
          <input @keyup.ctrl.s="onCtrlS" placeholder="按Ctrl+S" />
          <p>按键事件: {{ keyEvent }}</p>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <!-- 自定义指令 -->
      <div class="demo-content">
        <h3>3. 自定义指令</h3>
        
        <h4>v-focus (自动聚焦):</h4>
        <input v-focus="autoFocus" placeholder="条件聚焦" />
        <button @click="autoFocus = !autoFocus">
          {{ autoFocus ? '取消' : '启用' }}自动聚焦
        </button>

        <h4>v-highlight (高亮指令):</h4>
        <p v-highlight="highlightColor">这段文本会被高亮显示</p>
        <div class="color-controls">
          <button @click="highlightColor = 'yellow'">黄色高亮</button>
          <button @click="highlightColor = 'lightblue'">蓝色高亮</button>
          <button @click="highlightColor = 'lightgreen'">绿色高亮</button>
        </div>

        <h4>v-loading (加载指令):</h4>
        <div v-loading="isLoading" class="loading-demo">
          <p>这是一个模拟的内容区域</p>
          <p>当加载状态为true时，会显示加载遮罩</p>
        </div>
        <button @click="toggleLoading">{{ isLoading ? '停止' : '开始' }}加载</button>

        <h4>v-debounce (防抖指令):</h4>
        <input v-debounce:500="onDebounceInput" placeholder="防抖输入 (500ms)" />
        <p>防抖输入值: {{ debounceValue }}</p>

        <h4>v-copy (一键复制):</h4>
        <div class="copy-demo">
          <input v-model="copyText" placeholder="输入要复制的内容" />
          <button v-copy="copyText">复制文本</button>
          <p>点击按钮复制输入框的内容到剪贴板</p>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <!-- 指令参数和修饰符 -->
      <div class="demo-content">
        <h3>4. 指令参数和修饰符</h3>
        
        <h4>动态指令参数:</h4>
        <div class="dynamic-directive">
          <p v-on:[eventType]="dynamicEventHandler">点击或双击我</p>
          <div class="event-controls">
            <button @click="eventType = 'click'">设置为单击事件</button>
            <button @click="eventType = 'dblclick'">设置为双击事件</button>
          </div>
          <p>当前事件类型: {{ eventType }}</p>
          <p>事件触发次数: {{ eventCount }}</p>
        </div>

        <h4>指令修饰符链:</h4>
        <div @click="backgroundClick" class="modifier-demo">
          <button @click.stop.prevent="modifierHandler">
            多个修饰符 (.stop.prevent)
          </button>
          <p>点击按钮不会触发背景点击事件</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, nextTick } from 'vue'

// 基础数据
const showElement = ref(true)
const ifElement = ref(true)
const newItem = ref('')
const items = ref<Array<{id: number, text: string}>>([])
let itemId = 0

// 表单数据
const formData = reactive({
  text: '',
  textarea: '',
  checkbox: false,
  radio: '',
  select: ''
})

// 事件相关
const submitData = ref('')
const submitResult = ref('')
const clickLog = ref<string[]>([])
const keyEvent = ref('')

// 自定义指令相关
const autoFocus = ref(true)
const highlightColor = ref('yellow')
const isLoading = ref(false)
const debounceValue = ref('')
const copyText = ref('Hello Vue3!')

// 动态指令
const eventType = ref<'click' | 'dblclick'>('click')
const eventCount = ref(0)

// 方法
const toggleShow = () => {
  showElement.value = !showElement.value
}

const toggleIf = () => {
  ifElement.value = !ifElement.value
}

const addItem = () => {
  if (newItem.value.trim()) {
    items.value.push({
      id: ++itemId,
      text: newItem.value.trim()
    })
    newItem.value = ''
  }
}

const removeItem = (index: number) => {
  items.value.splice(index, 1)
}

const clearItems = () => {
  items.value = []
}

const handleSubmit = () => {
  submitResult.value = `提交的数据: ${submitData.value}`
  submitData.value = ''
}

const outerClick = () => {
  clickLog.value.push('外层点击')
}

const innerClick = () => {
  clickLog.value.push('内层点击')
}

const onEnter = () => {
  keyEvent.value = '按下了回车键'
}

const onEscape = () => {
  keyEvent.value = '按下了ESC键'
}

const onCtrlS = () => {
  keyEvent.value = '按下了Ctrl+S'
}

const toggleLoading = () => {
  isLoading.value = !isLoading.value
}

const onDebounceInput = (value: string) => {
  debounceValue.value = value
}

const dynamicEventHandler = () => {
  eventCount.value++
}

const backgroundClick = () => {
  console.log('背景被点击')
}

const modifierHandler = () => {
  console.log('按钮被点击，但事件被阻止冒泡和默认行为')
}

// 自定义指令定义
const vFocus = {
  mounted(el: HTMLElement, binding: any) {
    if (binding.value) {
      nextTick(() => {
        el.focus()
      })
    }
  },
  updated(el: HTMLElement, binding: any) {
    if (binding.value) {
      el.focus()
    }
  }
}

const vHighlight = {
  mounted(el: HTMLElement, binding: any) {
    el.style.backgroundColor = binding.value
  },
  updated(el: HTMLElement, binding: any) {
    el.style.backgroundColor = binding.value
  }
}

const vLoading = {
  mounted(el: HTMLElement, binding: any) {
    updateLoadingState(el, binding.value)
  },
  updated(el: HTMLElement, binding: any) {
    updateLoadingState(el, binding.value)
  }
}

const updateLoadingState = (el: HTMLElement, isLoading: boolean) => {
  if (isLoading) {
    el.style.position = 'relative'
    const loadingDiv = document.createElement('div')
    loadingDiv.className = 'loading-overlay'
    loadingDiv.innerHTML = `
      <div class="loading-spinner">
        <div></div><div></div><div></div><div></div>
      </div>
    `
    el.appendChild(loadingDiv)
  } else {
    const loadingOverlay = el.querySelector('.loading-overlay')
    if (loadingOverlay) {
      el.removeChild(loadingOverlay)
    }
  }
}

const vDebounce = {
  mounted(el: HTMLElement, binding: any) {
    let timer: number | null = null
    const delay = binding.arg || 300
    
    el.addEventListener('input', (e: Event) => {
      if (timer) clearTimeout(timer)
      timer = setTimeout(() => {
        const target = e.target as HTMLInputElement
        binding.value(target.value)
      }, delay)
    })
  }
}

const vCopy = {
  mounted(el: HTMLElement, binding: any) {
    el.addEventListener('click', () => {
      const text = binding.value
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
          alert('复制成功!')
        }).catch(() => {
          alert('复制失败!')
        })
      } else {
        // 兼容性方案
        const textarea = document.createElement('textarea')
        textarea.value = text
        document.body.appendChild(textarea)
        textarea.select()
        document.execCommand('copy')
        document.body.removeChild(textarea)
        alert('复制成功!')
      }
    })
  }
}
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

.control-group {
  margin: 10px 0;
}

.list-controls {
  margin: 15px 0;
}

.list-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  margin-bottom: 5px;
  background-color: #f9f9f9;
}

.remove-btn {
  background-color: #f56565;
  color: white;
  border: none;
  padding: 4px 8px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
}

.form-demo {
  background-color: #f9f9f9;
  padding: 15px;
  border-radius: 8px;
  margin: 15px 0;
}

.input-group {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
  gap: 10px;
}

.input-group label {
  min-width: 80px;
  font-weight: bold;
}

.input-group span {
  color: #666;
  font-size: 14px;
}

.demo-form {
  background-color: #f9f9f9;
  padding: 15px;
  border-radius: 8px;
  margin: 15px 0;
}

.outer-box {
  background-color: #e6f3ff;
  padding: 20px;
  border: 2px solid #409eff;
  border-radius: 8px;
  cursor: pointer;
  margin: 15px 0;
}

.inner-box {
  background-color: #fff2e6;
  padding: 15px;
  border: 2px solid #e6a23c;
  border-radius: 4px;
  margin-top: 10px;
}

.key-demo {
  background-color: #f9f9f9;
  padding: 15px;
  border-radius: 8px;
  margin: 15px 0;
}

.key-demo input {
  display: block;
  margin-bottom: 10px;
  width: 200px;
}

.color-controls {
  margin: 10px 0;
}

.loading-demo {
  background-color: #f9f9f9;
  padding: 30px;
  border-radius: 8px;
  margin: 15px 0;
  min-height: 100px;
}

.copy-demo {
  background-color: #f9f9f9;
  padding: 15px;
  border-radius: 8px;
  margin: 15px 0;
}

.dynamic-directive {
  background-color: #f9f9f9;
  padding: 15px;
  border-radius: 8px;
  margin: 15px 0;
}

.dynamic-directive p:first-child {
  background-color: #e6f3ff;
  padding: 15px;
  border-radius: 4px;
  cursor: pointer;
  user-select: none;
}

.event-controls {
  margin: 10px 0;
}

.modifier-demo {
  background-color: #f9f9f9;
  padding: 20px;
  border-radius: 8px;
  margin: 15px 0;
  cursor: pointer;
}

button {
  margin: 5px;
}

input, textarea, select {
  margin: 5px;
  padding: 6px 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
}

textarea {
  width: 200px;
  height: 60px;
  resize: vertical;
}
</style>

<!-- 全局样式 -->
<style>
.loading-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(255, 255, 255, 0.8);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.loading-spinner {
  display: inline-block;
  position: relative;
  width: 40px;
  height: 40px;
}

.loading-spinner div {
  box-sizing: border-box;
  display: block;
  position: absolute;
  width: 32px;
  height: 32px;
  margin: 4px;
  border: 4px solid #409eff;
  border-radius: 50%;
  animation: loading-spinner 1.2s cubic-bezier(0.5, 0, 0.5, 1) infinite;
  border-color: #409eff transparent transparent transparent;
}

.loading-spinner div:nth-child(1) {
  animation-delay: -0.45s;
}

.loading-spinner div:nth-child(2) {
  animation-delay: -0.3s;
}

.loading-spinner div:nth-child(3) {
  animation-delay: -0.15s;
}

@keyframes loading-spinner {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
</style>
