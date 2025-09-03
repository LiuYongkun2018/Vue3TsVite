# Vue3 + TypeScript + Vite 学习项目

这是一个完整的Vue3学习项目，使用TypeScript和Vite构建，包含了Vue3中最常用的知识点和实例demo。

## 🚀 技术栈

- **Vue 3** - 渐进式JavaScript框架
- **TypeScript** - JavaScript的超集，提供类型安全
- **Vite** - 现代前端构建工具，极速热重载
- **Vue Router** - Vue.js官方路由管理器
- **Pinia** - Vue状态管理库，Vuex的替代方案

## 📁 项目结构

```
src/
├── components/          # 可复用组件
│   ├── ChildComponent.vue
│   ├── CustomInput.vue
│   ├── EventSibling1.vue
│   ├── EventSibling2.vue
│   ├── LifecycleChild.vue
│   ├── PiniaComponent1.vue
│   ├── PiniaComponent2.vue
│   ├── PropsEmitsChild.vue
│   ├── ProvideInjectChild.vue
│   ├── ProvideInjectParent.vue
│   ├── RefExposeChild.vue
│   ├── SlotCard.vue
│   ├── UserForm.vue
│   └── UserList.vue
├── composables/         # 组合式函数
│   └── index.ts
├── router/              # 路由配置
│   └── index.ts
├── stores/              # Pinia状态管理
│   └── index.ts
├── utils/               # 工具函数
│   └── eventBus.ts
├── views/               # 页面组件
│   ├── Home.vue
│   ├── ReactivityDemo.vue
│   ├── CompositionDemo.vue
│   ├── LifecycleDemo.vue
│   ├── ComponentsDemo.vue
│   ├── ComputedWatchDemo.vue
│   ├── DirectivesDemo.vue
│   └── PiniaDemo.vue
├── App.vue              # 根组件
├── main.ts              # 应用入口
└── style.css            # 全局样式
```

## 🎯 学习内容

### 1. 响应式系统 (ReactivityDemo)
- **ref()** - 基本数据类型响应式
- **reactive()** - 对象响应式
- **toRefs()** - 解构响应式对象
- **readonly()** - 只读响应式
- **shallowRef() & shallowReactive()** - 浅层响应式
- **响应式工具函数** - isRef, isReactive, isReadonly, isProxy

### 2. 组合式API (CompositionDemo)
- **setup函数基础** - Vue3的核心API
- **自定义组合函数 (Composables)** - 逻辑复用
  - useMouse - 鼠标位置跟踪
  - useTimer - 计时器功能
  - useLocalStorage - 本地存储
  - useAsyncData - 异步数据处理
  - useDebounce - 防抖功能
  - useThrottle - 节流功能
- **依赖注入 (provide/inject)** - 跨层级组件通信
- **响应式变换和工具函数** - unref, toRef

### 3. 生命周期 (LifecycleDemo)
- **组合式API生命周期钩子**
  - onBeforeMount / onMounted
  - onBeforeUpdate / onUpdated  
  - onBeforeUnmount / onUnmounted
- **生命周期状态跟踪**
- **组件动态挂载/卸载**
- **异步操作和清理**

### 4. 组件通信 (ComponentsDemo)
- **Props 和 Emits** - 父子组件通信
- **v-model 双向绑定** - 自定义组件双向绑定
- **Provide/Inject** - 跨层级组件通信
- **插槽 (Slots)**
  - 默认插槽
  - 具名插槽
  - 作用域插槽
- **事件总线** - 兄弟组件通信
- **组件引用 (ref 和 defineExpose)** - 直接访问子组件

### 5. 计算属性与监听器 (ComputedWatchDemo)
- **computed()** - 计算属性
- **可写计算属性** - getter/setter模式
- **watch()** - 侦听器
- **watchEffect()** - 立即执行侦听器
- **深度监听** - 监听对象变化
- **停止监听** - 手动控制监听器生命周期

### 6. 指令 (DirectivesDemo)
- **内置指令**
  - v-show / v-if - 条件渲染
  - v-for - 列表渲染
  - v-model - 表单双向绑定
- **事件修饰符**
  - .prevent - 阻止默认行为
  - .stop - 停止冒泡
  - .once - 只触发一次
  - 按键修饰符 - .enter, .esc, .ctrl等
- **自定义指令**
  - v-focus - 自动聚焦
  - v-highlight - 高亮显示
  - v-loading - 加载状态
  - v-debounce - 防抖输入
  - v-copy - 一键复制
- **指令参数和修饰符**

### 7. 状态管理 (PiniaDemo)
- **Option Store** - 类似Vuex的写法
- **Composition Store** - 组合式API风格
- **Store持久化和重置**
- **异步Actions** - 处理异步操作
- **Store订阅** - 监听状态变化
- **多组件状态共享**

## 🛠️ 开发指南

### 安装依赖
```bash
npm install
```

### 启动开发服务器
```bash
npm run dev
```

### 构建生产版本
```bash
npm run build
```

### 预览生产构建
```bash
npm run preview
```

### 类型检查
```bash
npm run type-check
```

## 🎨 项目特色

### 🚀 快速开发
- 使用Vite构建工具，享受极速的热重载体验
- TypeScript提供完整的类型检查和智能提示

### 💪 类型安全
- 全项目TypeScript覆盖
- 严格的类型检查配置
- 组件Props和Emits类型定义

### 🧩 组合式API
- Vue3新的组合式API，更好的逻辑复用和组织
- 自定义Composables展示最佳实践
- setup语法糖的使用

### 📦 现代化
- 使用最新的前端技术栈和最佳实践
- 模块化的代码组织
- 清晰的项目结构

## 📚 学习建议

1. **从基础开始** - 先理解响应式系统，这是Vue3的核心
2. **逐步深入** - 按照导航顺序学习，每个demo都有详细注释
3. **动手实践** - 修改代码，观察变化，加深理解
4. **查看源码** - 每个组件都有完整的实现，学习最佳实践
5. **扩展功能** - 基于现有demo，尝试添加新功能

## 🔗 相关资源

- [Vue3 官方文档](https://vuejs.org/)
- [TypeScript 官方文档](https://www.typescriptlang.org/)
- [Vite 官方文档](https://vitejs.dev/)
- [Vue Router 官方文档](https://router.vuejs.org/)
- [Pinia 官方文档](https://pinia.vuejs.org/)

## 📝 注意事项

- 项目使用最新版本的Vue3，部分API可能与Vue2不兼容
- 所有组件都使用`<script setup>`语法糖
- TypeScript配置为严格模式，确保类型安全
- 建议使用现代浏览器进行开发和测试

---

Happy Learning! 🎉
