import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useLocalStorage } from '../composables/useLocalStorage'

export const useTasksStore = defineStore('tasks', () => {
  // ---- state ----
  const tasks = useLocalStorage('tasks', [])
  const search = ref('')
  const statusFilter = ref('all') // all | active | done
  const priorityFilter = ref('all') // all | low | medium | high

  // ---- getters ----
  const total = computed(() => tasks.value.length)
  const doneCount = computed(() => tasks.value.filter((t) => t.completed).length)
  const activeCount = computed(() => total.value - doneCount.value)
  const progress = computed(() =>
    total.value ? Math.round((doneCount.value / total.value) * 100) : 0,
  )

  // ---- actions ----
  function addTask(data) {
    tasks.value.unshift({
      id: Date.now(),
      completed: false,
      createdAt: new Date().toISOString(),
      ...data,
    })
  }

  function updateTask(id, data) {
    const task = tasks.value.find((t) => t.id === id)
    if (task) Object.assign(task, data)
  }

  function toggleTask(id) {
    const task = tasks.value.find((t) => t.id === id)
    if (task) task.completed = !task.completed
  }

  function removeTask(id) {
    tasks.value = tasks.value.filter((t) => t.id !== id)
  }

  function clearCompleted() {
    tasks.value = tasks.value.filter((t) => !t.completed)
  }

  function resetFilters() {
    search.value = ''
    statusFilter.value = 'all'
    priorityFilter.value = 'all'
  }

  return {
    tasks, search, statusFilter, priorityFilter,
    total, doneCount, activeCount, progress,
    addTask, updateTask, toggleTask, removeTask, clearCompleted, resetFilters,
  }
})