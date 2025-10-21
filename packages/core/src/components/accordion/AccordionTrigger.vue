<template>
  <h3 class="losdol-accordion-header">
    <button
      :id="itemContext.triggerId"
      type="button"
      :aria-expanded="itemContext.isOpen"
      :aria-controls="itemContext.contentId"
      :disabled="itemContext.disabled"
      :data-state="itemContext.isOpen ? 'open' : 'closed'"
      :data-disabled="itemContext.disabled ? '' : undefined"
      class="losdol-accordion-trigger"
      @click="itemContext.toggle"
      @keydown="onKeyDown"
    >
      <slot />
    </button>
  </h3>
</template>

<script setup lang="ts">
import { inject } from 'vue'
import type { AccordionItemContext } from '../../types'

const itemContext = inject<AccordionItemContext>('accordionItemContext')
if (!itemContext) {
  throw new Error('AccordionTrigger must be used within AccordionItem')
}

const onKeyDown = (event: KeyboardEvent) => {
  if (itemContext.disabled) return

  switch (event.key) {
    case 'Enter':
    case ' ':
      event.preventDefault()
      itemContext.toggle()
      break
  }
}
</script>