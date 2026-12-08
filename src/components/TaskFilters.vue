<script setup>
import { useTaskFilters } from '../composables/useTaskFilters'

const { search, statusFilter, priorityFilter, isFiltering, resetFilters } = useTaskFilters()
</script>

<template>
  <a-space wrap style="margin-bottom: 16px">
    <a-input-search
      v-model:value="search"
      placeholder="Search tasks"
      allow-clear
      style="width: 240px"
    />
    <a-radio-group v-model:value="statusFilter" button-style="solid">
      <a-radio-button value="all">All</a-radio-button>
      <a-radio-button value="active">Active</a-radio-button>
      <a-radio-button value="done">Done</a-radio-button>
    </a-radio-group>
    <a-select v-model:value="priorityFilter" style="width: 150px">
      <a-select-option value="all">All priorities</a-select-option>
      <a-select-option value="high">High</a-select-option>
      <a-select-option value="medium">Medium</a-select-option>
      <a-select-option value="low">Low</a-select-option>
    </a-select>
    <a-button v-if="isFiltering" @click="resetFilters">Reset</a-button>
  </a-space>
</template>