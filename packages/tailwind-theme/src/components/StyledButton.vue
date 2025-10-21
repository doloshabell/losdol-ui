<template>
  <Button
    v-bind="$attrs"
    :class="buttonClasses"
  >
    <slot />
    <template v-if="$slots.icon" #icon>
      <slot name="icon" />
    </template>
    <template v-if="$slots.loader" #loader>
      <slot name="loader" />
    </template>
  </Button>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Button } from '@losdol-ui/core'
import type { ButtonProps } from '@losdol-ui/core'

const props = withDefaults(defineProps<ButtonProps>(), {
  variant: 'default',
  size: 'md',
})

const buttonClasses = computed(() => {
  const base = 'inline-flex items-center justify-center rounded-losdol font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50'
  
  const variants = {
    default: 'bg-gray-100 text-gray-900 hover:bg-gray-200',
    primary: 'bg-primary-600 text-white hover:bg-primary-700',
    secondary: 'bg-secondary-100 text-secondary-900 hover:bg-secondary-200',
    ghost: 'hover:bg-gray-100 hover:text-gray-900',
    link: 'text-primary-600 underline-offset-4 hover:underline',
  }
  
  const sizes = {
    sm: 'h-8 px-3 text-sm',
    md: 'h-10 px-4',
    lg: 'h-12 px-6 text-lg',
  }
  
  return [
    base,
    variants[props.variant || 'default'],
    sizes[props.size || 'md'],
  ].join(' ')
})
</script>