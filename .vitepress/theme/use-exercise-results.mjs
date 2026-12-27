import { onMounted, onUnmounted, ref } from 'vue'
import { readResults, workbookKey } from './workbook-state.mjs'

export function useExerciseResults() {
  const results = ref({})
  const notice = ref('')

  function restore(event) {
    if (event?.key && event.key !== workbookKey) return
    try {
      results.value = readResults(window.localStorage)
      notice.value = ''
    } catch { notice.value = '問題集の記録を読み込めませんでした。' }
  }

  function rate(id, value, toggle = false) {
    const next = toggle && results.value[id] === value ? undefined : value
    rateMany([id], next)
  }

  function rateMany(ids, value) {
    function apply(target) {
      for (const id of ids) {
        if (value === 'solved' || value === 'review') target[id] = value
        else delete target[id]
      }
    }
    try {
      const storage = window.localStorage
      const updated = readResults(storage)
      apply(updated)
      storage.setItem(workbookKey, JSON.stringify(updated))
      results.value = updated
      notice.value = ''
    } catch {
      apply(results.value)
      notice.value = '記録を保存できません。再読み込みまでこの画面で確認できます。'
    }
  }

  onMounted(() => {
    restore()
    window.addEventListener('storage', restore)
  })
  onUnmounted(() => window.removeEventListener('storage', restore))
  return { results, notice, rate, rateMany }
}
