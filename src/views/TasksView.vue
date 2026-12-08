<script setup>
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { PlusOutlined } from '@ant-design/icons-vue'
import { useTasksStore } from '../stores/tasks'
import { useTaskFilters } from '../composables/useTaskFilters'
import TaskStats from '../components/TaskStats.vue'
import TaskFilters from '../components/TaskFilters.vue'
import TaskItem from '../components/TaskItem.vue'
import TaskFormModal from '../components/TaskFormModal.vue'

const store = useTasksStore()
const { doneCount } = storeToRefs(store)
const { filteredTasks, isFiltering } = useTaskFilters()

const modal = ref(null)
</script>

<template>
  <TaskStats />

  <a-card title="My tasks" style="margin-top: 16px">
    <template #extra>
      <a-space>
        <a-button v-if="doneCount" @click="store.clearCompleted()">Clear completed</a-button>
        <a-button type="primary" @click="modal.openCreate()">
          <template #icon><PlusOutlined /></template>
          New task
        </a-button>
      </a-space>
    </template>

    <TaskFilters />

    <a-empty
      v-if="!filteredTasks.length"
      :description="isFiltering ? 'No tasks match your filters' : 'No tasks yet. Create your first one!'"
    />
    <a-list v-else :data-source="filteredTasks" row-key="id">
      <template #renderItem="{ item }">
        <TaskItem :task="item" @edit="(t) => modal.openEdit(t)" />
      </template>
    </a-list>
  </a-card>

  <TaskFormModal ref="modal" />
</template>