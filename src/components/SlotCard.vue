<template>
  <div class="slot-card">
    <header class="card-header">
      <slot name="header">
        <h3>默认标题</h3>
      </slot>
    </header>
    
    <main class="card-content">
      <slot>
        <p>默认内容</p>
      </slot>
    </main>
    
    <footer class="card-footer">
      <slot name="footer">
        <button>默认按钮</button>
      </slot>
    </footer>
  </div>
</template>

<style scoped>
.slot-card {
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  margin: 15px 0;
  background-color: white;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.card-header {
  padding: 15px;
  background-color: #f5f5f5;
  border-bottom: 1px solid #e0e0e0;
  border-radius: 8px 8px 0 0;
}

.card-content {
  padding: 20px;
}

.card-footer {
  padding: 15px;
  background-color: #f9f9f9;
  border-top: 1px solid #e0e0e0;
  border-radius: 0 0 8px 8px;
}
</style>
