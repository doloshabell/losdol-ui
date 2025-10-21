import type { Meta, StoryObj } from '@storybook/vue3'
import {
  StyledAccordion,
  StyledAccordionItem,
  StyledAccordionTrigger,
  StyledAccordionContent,
} from '../packages/tailwind-theme/src'

const meta: Meta<typeof StyledAccordion> = {
  title: 'Styled/Accordion',
  component: StyledAccordion,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof StyledAccordion>

export const Default: Story = {
  render: args => ({
    components: {
      StyledAccordion,
      StyledAccordionItem,
      StyledAccordionTrigger,
      StyledAccordionContent,
    },
    setup() {
      return { args }
    },
    template: `
      <div class="max-w-2xl mx-auto p-8">
        <StyledAccordion v-bind="args">
          <StyledAccordionItem value="item-1">
            <StyledAccordionTrigger>Is it accessible?</StyledAccordionTrigger>
            <StyledAccordionContent>
              Yes. It adheres to the WAI-ARIA design pattern with full keyboard navigation.
            </StyledAccordionContent>
          </StyledAccordionItem>

          <StyledAccordionItem value="item-2">
            <StyledAccordionTrigger>Is it styled?</StyledAccordionTrigger>
            <StyledAccordionContent>
              Yes. It comes with beautiful default styles using Tailwind CSS.
            </StyledAccordionContent>
          </StyledAccordionItem>

          <StyledAccordionItem value="item-3">
            <StyledAccordionTrigger>Is it customizable?</StyledAccordionTrigger>
            <StyledAccordionContent>
              Absolutely! You can override any styles with your own Tailwind classes.
            </StyledAccordionContent>
          </StyledAccordionItem>
        </StyledAccordion>
      </div>
    `,
  }),
  args: {
    type: 'single',
    collapsible: true,
  },
}

export const Multiple: Story = {
  render: args => ({
    components: {
      StyledAccordion,
      StyledAccordionItem,
      StyledAccordionTrigger,
      StyledAccordionContent,
    },
    setup() {
      return { args }
    },
    template: `
      <div class="max-w-2xl mx-auto p-8">
        <StyledAccordion v-bind="args">
          <StyledAccordionItem value="item-1">
            <StyledAccordionTrigger>Features</StyledAccordionTrigger>
            <StyledAccordionContent>
              <ul class="list-disc list-inside space-y-1">
                <li>Fully accessible</li>
                <li>Keyboard navigation</li>
                <li>Screen reader support</li>
                <li>Smooth animations</li>
              </ul>
            </StyledAccordionContent>
          </StyledAccordionItem>

          <StyledAccordionItem value="item-2">
            <StyledAccordionTrigger>Installation</StyledAccordionTrigger>
            <StyledAccordionContent>
              <code class="block bg-gray-100 p-3 rounded">
                npm install @losdol-ui/tailwind
              </code>
            </StyledAccordionContent>
          </StyledAccordionItem>

          <StyledAccordionItem value="item-3">
            <StyledAccordionTrigger>Documentation</StyledAccordionTrigger>
            <StyledAccordionContent>
              Visit our documentation site for detailed guides and API reference.
            </StyledAccordionContent>
          </StyledAccordionItem>
        </StyledAccordion>
      </div>
    `,
  }),
  args: {
    type: 'multiple',
    defaultValue: ['item-1', 'item-2'],
  },
}