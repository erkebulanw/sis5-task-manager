<script setup>
import { ref } from 'vue'
import { useTasksStore } from '../stores/tasks'
import { useTaskForm } from '../composables/useTaskForm'

const store = useTasksStore()
const formRef = ref(null)

function save(id, data) {
  if (id === null) store.addTask(data)
  else store.updateTask(id, data)
}

const { visible, form, isEditing, openCreate, openEdit, submit, close } = useTaskForm(save)

const rules = {
  title: [
    { required: true, message: 'Please enter a title', whitespace: true },
    { max: 80, message: 'Title must be 80 characters or less' },
  ],
}

async function onOk() {
  try {
    await formRef.value.validate()
  } catch (e) {
    return
  }
  submit()
}

defineExpose({ openCreate, openEdit })
</script>

<template>
  <a-modal
    v-model:open="visible"
    :title="isEditing ? 'Edit task' : 'New task'"
    :ok-text="isEditing ? 'Save' : 'Create'"
    destroy-on-close
    @ok="onOk"
    @cancel="close"
  >
    <a-form ref="formRef" :model="form" :rules="rules" layout="vertical">
      <a-form-item label="Title" name="title">
        <a-input v-model:value="form.title" placeholder="What needs to be done?" />
      </a-form-item>
      <a-form-item label="Description" name="description">
        <a-textarea v-model:value="form.description" :rows="3" />
      </a-form-item>
      <a-form-item label="Priority" name="priority">
        <a-select v-model:value="form.priority">
          <a-select-option value="high">High</a-select-option>
          <a-select-option value="medium">Medium</a-select-option>
          <a-select-option value="low">Low</a-select-option>
        </a-select>
      </a-form-item>
      <a-form-item label="Due date" name="dueDate">
        <a-date-picker v-model:value="form.dueDate" value-format="YYYY-MM-DD" style="width: 100%" />
      </a-form-item>
    </a-form>
  </a-modal>
</template>