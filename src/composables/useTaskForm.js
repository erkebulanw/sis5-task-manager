import { reactive, ref, computed } from 'vue'

// Логика формы создания/редактирования задачи (без привязки к шаблону)
export function useTaskForm(onSave) {
  const visible = ref(false)
  const editingId = ref(null)
  const form = reactive({
    title: '',
    description: '',
    priority: 'medium',
    dueDate: null,
  })

  const isEditing = computed(() => editingId.value !== null)

  function reset() {
    editingId.value = null
    form.title = ''
    form.description = ''
    form.priority = 'medium'
    form.dueDate = null
  }

  function openCreate() {
    reset()
    visible.value = true
  }

  function openEdit(task) {
    editingId.value = task.id
    form.title = task.title
    form.description = task.description ?? ''
    form.priority = task.priority
    form.dueDate = task.dueDate ?? null
    visible.value = true
  }

  function close() {
    visible.value = false
  }

  function submit() {
    const title = form.title.trim()
    if (!title) return false
    onSave(editingId.value, {
      title,
      description: form.description.trim(),
      priority: form.priority,
      dueDate: form.dueDate,
    })
    close()
    return true
  }

  return { visible, form, isEditing, openCreate, openEdit, submit, close }
}