<template>
  <div
    :data-state="isOpen ? 'open' : 'closed'"
    :data-disabled="isDisabled ? '' : undefined"
    class="losdol-accordion-item"
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed, inject, provide } from 'vue'
import { useId } from '../../composables/useId'
import type { AccordionContext, AccordionItemContext, AccordionItemProps } from '../../types'

const props = withDefaults(defineProps<AccordionItemProps>(), {
  disabled: false,
})

const accordionContext = inject<AccordionContext>('accordionContext')
if (!accordionContext) {
  throw new Error('AccordionItem must be used within Accordion')
}

const triggerId = useId('accordion-trigger')
const contentId = useId('accordion-content')

const isOpen = computed(() => accordionContext.isItemOpen(props.value))
const isDisabled = computed(() => props.disabled || accordionContext.disabled)

const toggle = () => {
  if (!isDisabled.value) {
    accordionContext.updateValue(props.value)
  }
}

const itemContext: AccordionItemContext = {
  value: props.value,
  get disabled() {
    return isDisabled.value
  },
  get isOpen() {
    return isOpen.value
  },
  triggerId,
  contentId,
  toggle,
}

provide('accordionItemContext', itemContext)
</script>