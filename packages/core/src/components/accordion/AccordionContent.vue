<template>
  <div
    v-show="itemContext.isOpen"
    :id="itemContext.contentId"
    role="region"
    :aria-labelledby="itemContext.triggerId"
    :data-state="itemContext.isOpen ? 'open' : 'closed'"
    class="losdol-accordion-content"
  >
    <div class="losdol-accordion-content-inner">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { inject } from 'vue'
import type { AccordionItemContext } from '../../types'

const itemContext = inject<AccordionItemContext>('accordionItemContext')
if (!itemContext) {
  throw new Error('AccordionContent must be used within AccordionItem')
}
</script>