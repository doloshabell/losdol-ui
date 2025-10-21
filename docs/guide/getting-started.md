# Getting Started

## Installation
```bash
npm install @losdol-ui/core
```

## Usage

### Basic Example
```vue
<script setup>
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@losdol-ui/core'
</script>

<template>
  <Accordion type="single" collapsible>
    <AccordionItem value="item-1">
      <AccordionTrigger>Is it accessible?</AccordionTrigger>
      <AccordionContent>
        Yes. It adheres to the WAI-ARIA design pattern.
      </AccordionContent>
    </AccordionItem>
  </Accordion>
</template>
```

### With Tailwind CSS
```vue
<template>
  <Accordion type="single" collapsible class="w-full">
    <AccordionItem value="item-1" class="border-b">
      <AccordionTrigger class="flex justify-between w-full py-4 font-medium">
        Is it accessible?
      </AccordionTrigger>
      <AccordionContent class="pb-4 text-gray-600">
        Yes. It adheres to the WAI-ARIA design pattern.
      </AccordionContent>
    </AccordionItem>
  </Accordion>
</template>
```

## RTL Support
```vue
<template>
  <Accordion dir="rtl">
    <!-- content -->
  </Accordion>
</template>
```