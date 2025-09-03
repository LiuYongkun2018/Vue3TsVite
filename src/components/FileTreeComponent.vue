<template>
  <div class="file-tree">
    <FileNodeComponent 
      :node="tree" 
      :path="[]" 
      @toggle="handleToggle" 
    />
  </div>
</template>

<script setup lang="ts">
interface FileNode {
  name: string
  type: 'file' | 'folder'
  children?: FileNode[]
  expanded?: boolean
}

interface Props {
  tree: FileNode
}

interface Emits {
  (e: 'toggle', path: number[]): void
}

defineProps<Props>()
const emit = defineEmits<Emits>()

const handleToggle = (path: number[]) => {
  emit('toggle', path)
}
</script>

<script lang="ts">
import { defineComponent, defineProps, defineEmits } from 'vue'

interface FileNode {
  name: string
  type: 'file' | 'folder'
  children?: FileNode[]
  expanded?: boolean
}

// File Node Component
const FileNodeComponent = defineComponent({
  name: 'FileNodeComponent',
  props: {
    node: {
      type: Object as () => FileNode,
      required: true
    },
    path: {
      type: Array as () => number[],
      required: true
    }
  },
  emits: ['toggle'],
  template: `
    <div class="file-node">
      <div 
        class="node-content" 
        :class="{ 'folder': node.type === 'folder', 'file': node.type === 'file' }"
        @click="handleClick"
      >
        <span v-if="node.type === 'folder'" class="folder-icon">
          {{ node.expanded ? '📂' : '📁' }}
        </span>
        <span v-else class="file-icon">📄</span>
        <span class="node-name">{{ node.name }}</span>
      </div>
      
      <div v-if="node.type === 'folder' && node.expanded && node.children" class="children">
        <FileNodeComponent
          v-for="(child, index) in node.children"
          :key="child.name"
          :node="child"
          :path="[...path, index]"
          @toggle="$emit('toggle', $event)"
        />
      </div>
    </div>
  `,
  setup(props, { emit }) {
    const handleClick = () => {
      if (props.node.type === 'folder') {
        emit('toggle', props.path)
      }
    }
    
    return {
      handleClick
    }
  }
})

export default {
  components: {
    FileNodeComponent
  }
}
</script>

<style scoped>
.file-tree {
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  padding: 10px;
  background-color: white;
  max-height: 300px;
  overflow-y: auto;
}

.file-node {
  margin: 2px 0;
}

.node-content {
  display: flex;
  align-items: center;
  padding: 4px 8px;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.2s;
  user-select: none;
}

.node-content:hover {
  background-color: #f0f7ff;
}

.node-content.folder {
  font-weight: 500;
}

.node-content.file {
  color: #666;
}

.folder-icon,
.file-icon {
  margin-right: 6px;
  font-size: 14px;
}

.node-name {
  font-size: 14px;
  font-family: 'Monaco', 'Cascadia Code', monospace;
}

.children {
  margin-left: 16px;
  border-left: 1px solid #e0e0e0;
  padding-left: 8px;
}
</style>
