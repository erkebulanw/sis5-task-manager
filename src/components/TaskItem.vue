<script setup>
import { computed } from 'vue'
import { useTasksStore } from '../stores/tasks'

const props = defineProps({ task: { type: Object, required: true } })
const emit = defineEmits(['edit'])

const store = useTasksStore()

const colors = { high: 'red', medium: 'orange', low: 'green' }
const priorityColor = computed(() => colors[props.task.priority] || 'default')

const today = new Date().toLocaleDateString('en-CA') // YYYY-MM-DD, локальная дата
const isOverdue = computed(
  () => !props.task.completed && props.task.dueDate && props.task.dueDate < today,
)
</script>

<template>
  <a-list-item>
    <template #actions>
      <a-button type="link" @click="emit('edit', task)">Edit</a-button>
      <a-popconfirm
        title="Delete this task?"
        ok-text="Delete"
        cancel-text="Cancel"
        @confirm="store.removeTask(task.id)"
      >
        <a-button type="link" danger>Delete</a-button>
      </a-popconfirm>
    </template>

    <a-list-item-meta>
      <template #avatar>
        <a-checkbox :checked="task.completed" @change="store.toggleTask(task.id)" />
      </template>
      <template #title>
        <span :class="{ done: task.completed }">{{ task.title }}</span>
        <a-tag :color="priorityColor" style="margin-left: 8px">{{ task.priority }}</a-tag>
      </template>
      <template #description>
        <div v-if="task.description">{{ task.description }}</div>
        <div v-if="task.dueDate" :class="{ overdue: isOverdue }">
          Due: {{ task.dueDate }}<span v-if="isOverdue"> (overdue)</span>
        </div>
      </template>
    </a-list-item-meta>
  </a-list-item>
</template>

<style scoped>
.done { text-decoration: line-through; color: #999; }
.overdue { color: #cf1322; }
</style>