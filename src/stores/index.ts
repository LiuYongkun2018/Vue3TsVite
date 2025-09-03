import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

// Option Store 写法
export const useCounterStore = defineStore('counter', {
  state: () => ({
    count: 0,
    name: 'Vue3 学习'
  }),
  getters: {
    doubleCount: (state) => state.count * 2,
    greeting: (state) => `Hello, ${state.name}!`
  },
  actions: {
    increment() {
      this.count++
    },
    decrement() {
      this.count--
    },
    setName(newName: string) {
      this.name = newName
    }
  }
})

// Composition API 写法
export const useUserStore = defineStore('user', () => {
  const name = ref('张三')
  const age = ref(25)
  const email = ref('zhangsan@example.com')

  const userInfo = computed(() => {
    return `姓名: ${name.value}, 年龄: ${age.value}, 邮箱: ${email.value}`
  })

  function updateUser(newName: string, newAge: number, newEmail: string) {
    name.value = newName
    age.value = newAge
    email.value = newEmail
  }

  function incrementAge() {
    age.value++
  }

  return {
    name,
    age,
    email,
    userInfo,
    updateUser,
    incrementAge
  }
})
