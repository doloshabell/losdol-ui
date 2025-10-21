<template>
  <AccordionContent
    v-bind="$attrs"
    class="overflow-hidden px-4 pb-4 pt-0 text-sm text-gray-600 transition-all data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
  >
    <slot />
  </AccordionContent>
</template>

<script setup lang="ts">
import { AccordionContent } from '@losdol-ui/core'
</script>