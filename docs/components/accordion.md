# Accordion

A vertically stacked set of interactive headings that each reveal a section of content.

## Features

- ✅ Full keyboard navigation
- ✅ Can expand one or multiple items
- ✅ Can be controlled or uncontrolled
- ✅ WAI-ARIA compliant

## Anatomy
```vue
<Accordion>
  <AccordionItem>
    <AccordionTrigger />
    <AccordionContent />
  </AccordionItem>
</Accordion>
```

## API Reference

### Accordion

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `string \| string[]` | - | Controlled value |
| `defaultValue` | `string \| string[]` | - | Default value (uncontrolled) |
| `type` | `'single' \| 'multiple'` | `'single'` | Expansion behavior |
| `collapsible` | `boolean` | `false` | Allow all items to be closed |
| `disabled` | `boolean` | `false` | Disable all items |
| `dir` | `'ltr' \| 'rtl'` | `'ltr'` | Reading direction |

### AccordionItem

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `string` | - | Unique identifier |
| `disabled` | `boolean` | `false` | Disable this item |

## Examples

### Multiple Items
```vue
<Accordion type="multiple" :default-value="['item-1', 'item-2']">
  <AccordionItem value="item-1">
    <AccordionTrigger>Item 1</AccordionTrigger>
    <AccordionContent>Content 1</AccordionContent>
  </AccordionItem>
  <AccordionItem value="item-2">
    <AccordionTrigger>Item 2</AccordionTrigger>
    <AccordionContent>Content 2</AccordionContent>
  </AccordionItem>
</Accordion>
```

### Styled with Tailwind
```vue
<Accordion type="single" collapsible class="w-full max-w-md mx-auto">
  <AccordionItem 
    value="item-1" 
    class="border-b border-gray-200"
  >
    <AccordionTrigger 
      class="flex justify-between w-full py-4 text-left font-medium hover:underline"
    >
      <span>Is it accessible?</span>
      <svg class="w-4 h-4 transition-transform" />
    </AccordionTrigger>
    <AccordionContent class="pb-4 pt-0 text-sm text-gray-600">
      Yes. It adheres to the WAI-ARIA design pattern.
    </AccordionContent>
  </AccordionItem>
</Accordion>
```