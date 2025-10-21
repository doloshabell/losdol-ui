<template>
  <div
    :data-orientation="orientation"
    :dir="direction"
    role="region"
    class="losdol-accordion"
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed, provide, ref, watch } from 'vue'
import { useRTL } from '../../composables/useRTL'
import type { AccordionProps, AccordionContext } from '../../types'

const props = withDefaults(defineProps<AccordionProps>(), {
  type: 'single',
  collapsible: false,
  disabled: false,
  orientation: 'vertical',
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | string[]): void
}>()

const internalValue = ref<string | string[]>(
  props.modelValue ?? props.defaultValue ?? (props.type === 'single' ? '' : [])
)

const direction = useRTL(props.dir)

watch(
  () => props.modelValue,
  newValue => {
    if (newValue !== undefined) {
      internalValue.value = newValue
    }
  }
)

const updateValue = (value: string) => {
  if (props.disabled) return

  if (props.type === 'single') {
    const newValue =
      internalValue.value === value && props.collapsible ? '' : value
    internalValue.value = newValue
    emit('update:modelValue', newValue)
  } else {
    const currentArray = Array.isArray(internalValue.value)
      ? internalValue.value
      : []
    const index = currentArray.indexOf(value)
    const newValue =
      index >= 0
        ? currentArray.filter(v => v !== value)
        : [...currentArray, value]
    internalValue.value = newValue
    emit('update:modelValue', newValue)
  }
}

const isItemOpen = (value: string): boolean => {
  if (props.type === 'single') {
    return internalValue.value === value
  }
  return Array.isArray(internalValue.value)
    ? internalValue.value.includes(value)
    : false
}

const accordionContext: AccordionContext = {
  get modelValue() {
    return internalValue.value
  },
  type: props.type,
  collapsible: props.collapsible,
  disabled: props.disabled,
  dir: direction.value,
  updateValue,
  isItemOpen,
}

provide('accordionContext', accordionContext)
</script>