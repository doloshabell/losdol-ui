import { computed, ComputedRef } from 'vue'

export function useRTL(dir?: string): ComputedRef<'ltr' | 'rtl'> {
  return computed(() => {
    if (dir) return dir as 'ltr' | 'rtl'
    if (typeof document !== 'undefined') {
      return (document.documentElement.dir as 'ltr' | 'rtl') || 'ltr'
    }
    return 'ltr'
  })
}