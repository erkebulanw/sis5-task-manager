import { ref, watch } from 'vue'

// Реактивное значение, которое автоматически сохраняется в localStorage
export function useLocalStorage(key, defaultValue) {
  let initial = defaultValue
  try {
    const raw = localStorage.getItem(key)
    if (raw !== null) initial = JSON.parse(raw)
  } catch (e) {
    initial = defaultValue
  }

  const state = ref(initial)

  watch(
    state,
    (value) => {
      try {
        localStorage.setItem(key, JSON.stringify(value))
      } catch (e) {
        // хранилище недоступно: просто работаем без сохранения
      }
    },
    { deep: true },
  )

  return state
}