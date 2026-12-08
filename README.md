# Task Manager (SIS 5, JS Framework Vue)

Task management application built with Vue 3, Pinia and Ant Design Vue.

## Features

- Create, edit, delete tasks (title, description, priority, due date)
- Mark tasks as done, clear completed tasks
- Search and filters (status, priority)
- Statistics (total, active, completed) and progress bar
- Form validation, delete confirmation, empty states
- Tasks are saved in `localStorage`

## Requirements coverage

- **State management with Pinia**: all state and logic live in `src/stores/tasks.js` (state, getters, actions)
- **Ant Design Vue**: modal, form, list, tags, statistics, progress, popconfirm, date picker, config provider (custom pink theme)
- **Composables**: components use composables instead of inline logic
  - `useLocalStorage`: reactive value synced with localStorage
  - `useTaskFilters`: search and filters over the store
  - `useTaskForm`: create/edit form state and actions
- **Vue 3**: Composition API, `<script setup>`

## Project structure

```
src/
  composables/  useLocalStorage, useTaskFilters, useTaskForm
  stores/       tasks (Pinia)
  components/   TaskStats, TaskFilters, TaskItem, TaskFormModal
  views/        TasksView
  router/       routes
```

## Run locally

```bash
git clone https://github.com/erkebulanw/sis5-task-manager.git
cd sis5-task-manager
npm install
npm run dev
```

Open http://localhost:5173