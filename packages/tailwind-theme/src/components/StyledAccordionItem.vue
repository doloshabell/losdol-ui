<template>
  <AccordionItem
    v-bind="$attrs"
    class="border-b border-gray-200 last:border-b-0"
    :class="{ 'opacity-50': $attrs.disabled }"
  >
    <slot />
  </AccordionItem>
</template>

<script setup lang="ts">
import { AccordionItem } from '@losdol-ui/core'
</script>