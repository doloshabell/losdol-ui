<template>
  <Accordion
    v-bind="$attrs"
    class="w-full rounded-losdol border border-gray-200 bg-white shadow-losdol"
  >
    <slot />
  </Accordion>
</template>

<script setup lang="ts">
import { Accordion } from '@losdol-ui/core'
</script>