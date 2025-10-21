import { getCurrentInstance } from 'vue'

let count = 0

export function useId(prefix = 'losdol'): string {
  const instance = getCurrentInstance()
  const id = instance?.uid ?? count++
  return `${prefix}-${id}`
}