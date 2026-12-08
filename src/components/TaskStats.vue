<script setup>
import { storeToRefs } from 'pinia'
import { useTasksStore } from '../stores/tasks'

const { total, doneCount, activeCount, progress } = storeToRefs(useTasksStore())
</script>

<template>
  <a-row :gutter="[16, 16]">
    <a-col :xs="24" :sm="8">
      <a-card><a-statistic title="Total" :value="total" /></a-card>
    </a-col>
    <a-col :xs="24" :sm="8">
      <a-card><a-statistic title="Active" :value="activeCount" /></a-card>
    </a-col>
    <a-col :xs="24" :sm="8">
      <a-card><a-statistic title="Completed" :value="doneCount" /></a-card>
    </a-col>
  </a-row>
  <a-card style="margin-top: 16px">
    <a-progress :percent="progress" />
  </a-card>
</template>