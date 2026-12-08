import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useTasksStore } from '../stores/tasks'

export function useTaskFilters() {
  const store = useTasksStore()
  const { tasks, search, statusFilter, priorityFilter } = storeToRefs(store)

  const filteredTasks = computed(() => {
    const q = search.value.trim().toLowerCase()
    return tasks.value.filter((t) => {
      if (statusFilter.value === 'active' && t.completed) return false
      if (statusFilter.value === 'done' && !t.completed) return false
      if (priorityFilter.value !== 'all' && t.priority !== priorityFilter.value) return false
      if (q && !t.title.toLowerCase().includes(q)) return false
      return true
    })
  })

  const isFiltering = computed(
    () => !!search.value.trim() || statusFilter.value !== 'all' || priorityFilter.value !== 'all',
  )

  return {
    search,
    statusFilter,
    priorityFilter,
    filteredTasks,
    isFiltering,
    resetFilters: store.resetFilters,
  }
}