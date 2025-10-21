import type { Meta, StoryObj } from '@storybook/vue3'
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '../packages/core/src'

const meta: Meta<typeof Accordion> = {
  title: 'Components/Accordion',
  component: Accordion,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['single', 'multiple'],
    },
    collapsible: {
      control: 'boolean',
    },
  },
}

export default meta
type Story = StoryObj<typeof Accordion>

export const Single: Story = {
  render: args => ({
    components: { Accordion, AccordionItem, AccordionTrigger, AccordionContent },
    setup() {
      return { args }
    },
    template: `
      <Accordion v-bind="args" class="w-full max-w-md">
        <AccordionItem value="item-1" class="border-b">
          <AccordionTrigger class="flex justify-between w-full py-4 font-medium">
            Is it accessible?
          </AccordionTrigger>
          <AccordionContent class="pb-4 text-gray-600">
            Yes. It adheres to the WAI-ARIA design pattern.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2" class="border-b">
          <AccordionTrigger class="flex justify-between w-full py-4 font-medium">
            Is it unstyled?
          </AccordionTrigger>
          <AccordionContent class="pb-4 text-gray-600">
            Yes. It's completely headless and unstyled by default.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    `,
  }),
  args: {
    type: 'single',
    collapsible: true,
  },
}

export const Multiple: Story = {
  render: args => ({
    components: { Accordion, AccordionItem, AccordionTrigger, AccordionContent },
    setup() {
      return { args }
    },
    template: `
      <Accordion v-bind="args" class="w-full max-w-md">
        <AccordionItem value="item-1" class="border-b">
          <AccordionTrigger class="flex justify-between w-full py-4 font-medium">
            Item 1
          </AccordionTrigger>
          <AccordionContent class="pb-4 text-gray-600">
            Content for item 1
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2" class="border-b">
          <AccordionTrigger class="flex justify-between w-full py-4 font-medium">
            Item 2
          </AccordionTrigger>
          <AccordionContent class="pb-4 text-gray-600">
            Content for item 2
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-3" class="border-b">
          <AccordionTrigger class="flex justify-between w-full py-4 font-medium">
            Item 3
          </AccordionTrigger>
          <AccordionContent class="pb-4 text-gray-600">
            Content for item 3
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    `,
  }),
  args: {
    type: 'multiple',
    defaultValue: ['item-1', 'item-2'],
  },
}