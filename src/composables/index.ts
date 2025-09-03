import { ref, onMounted, onUnmounted, watch } from 'vue'

// 鼠标位置跟踪
export function useMouse() {
  const x = ref(0)
  const y = ref(0)

  const updateMouse = (event: MouseEvent) => {
    x.value = event.clientX
    y.value = event.clientY
  }

  onMounted(() => {
    window.addEventListener('mousemove', updateMouse)
  })

  onUnmounted(() => {
    window.removeEventListener('mousemove', updateMouse)
  })

  return { x, y }
}

// 计时器
export function useTimer() {
  const elapsedTime = ref(0)
  const isRunning = ref(false)
  let intervalId: number | null = null

  const start = () => {
    if (!isRunning.value) {
      isRunning.value = true
      intervalId = setInterval(() => {
        elapsedTime.value++
      }, 1000)
    }
  }

  const stop = () => {
    if (isRunning.value && intervalId) {
      isRunning.value = false
      clearInterval(intervalId)
      intervalId = null
    }
  }

  const reset = () => {
    stop()
    elapsedTime.value = 0
  }

  onUnmounted(() => {
    stop()
  })

  return {
    elapsedTime,
    isRunning,
    start,
    stop,
    reset
  }
}

// 本地存储
export function useLocalStorage(key: string, defaultValue: string) {
  const value = ref(defaultValue)

  // 从本地存储读取初始值
  onMounted(() => {
    const stored = localStorage.getItem(key)
    if (stored) {
      value.value = stored
    }
  })

  // 监听值的变化并同步到本地存储
  watch(value, (newValue) => {
    if (newValue) {
      localStorage.setItem(key, newValue)
    } else {
      localStorage.removeItem(key)
    }
  })

  const setValue = (newValue: string) => {
    value.value = newValue
  }

  const clear = () => {
    value.value = ''
    localStorage.removeItem(key)
  }

  return {
    value,
    setValue,
    clear
  }
}

// 异步数据获取
export function useAsyncData() {
  const data = ref<any>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  const execute = async () => {
    loading.value = true
    error.value = null
    
    try {
      // 模拟API调用
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // 模拟随机成功/失败
      if (Math.random() > 0.3) {
        data.value = {
          id: Math.floor(Math.random() * 1000),
          name: `用户${Math.floor(Math.random() * 100)}`,
          email: `user${Math.floor(Math.random() * 100)}@example.com`,
          timestamp: new Date().toISOString()
        }
      } else {
        throw new Error('网络请求失败')
      }
    } catch (err) {
      error.value = err instanceof Error ? err.message : '未知错误'
      data.value = null
    } finally {
      loading.value = false
    }
  }

  const clear = () => {
    data.value = null
    error.value = null
    loading.value = false
  }

  return {
    data,
    loading,
    error,
    execute,
    clear
  }
}

// 防抖函数
export function useDebounce<T extends (...args: any[]) => any>(
  fn: T,
  delay: number
) {
  let timeoutId: number | null = null

  const debounced = (...args: Parameters<T>) => {
    if (timeoutId) {
      clearTimeout(timeoutId)
    }
    timeoutId = setTimeout(() => {
      fn(...args)
    }, delay)
  }

  const cancel = () => {
    if (timeoutId) {
      clearTimeout(timeoutId)
      timeoutId = null
    }
  }

  onUnmounted(() => {
    cancel()
  })

  return {
    debounced,
    cancel
  }
}

// 节流函数
export function useThrottle<T extends (...args: any[]) => any>(
  fn: T,
  delay: number
) {
  let lastTime = 0

  const throttled = (...args: Parameters<T>) => {
    const now = Date.now()
    if (now - lastTime >= delay) {
      lastTime = now
      fn(...args)
    }
  }

  return {
    throttled
  }
}
