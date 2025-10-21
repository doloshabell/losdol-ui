import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '../../packages/core/src'

describe('Accordion', () => {
  it('renders correctly', () => {
    const wrapper = mount(Accordion, {
      slots: {
        default: 'Test Content',
      },
    })
    expect(wrapper.html()).toContain('Test Content')
  })

  it('opens and closes accordion item', async () => {
    const wrapper = mount({
      components: { Accordion, AccordionItem, AccordionTrigger, AccordionContent },
      template: `
        <Accordion type="single" collapsible>
          <AccordionItem value="item-1">
            <AccordionTrigger>Trigger</AccordionTrigger>
            <AccordionContent>Content</AccordionContent>
          </AccordionItem>
        </Accordion>
      `,
    })

    const trigger = wrapper.find('button')
    expect(trigger.attributes('aria-expanded')).toBe('false')

    await trigger.trigger('click')
    expect(trigger.attributes('aria-expanded')).toBe('true')

    await trigger.trigger('click')
    expect(trigger.attributes('aria-expanded')).toBe('false')
  })

  it('handles keyboard navigation', async () => {
    const wrapper = mount({
      components: { Accordion, AccordionItem, AccordionTrigger, AccordionContent },
      template: `
        <Accordion type="single" collapsible>
          <AccordionItem value="item-1">
            <AccordionTrigger>Trigger</AccordionTrigger>
            <AccordionContent>Content</AccordionContent>
          </AccordionItem>
        </Accordion>
      `,
    })

    const trigger = wrapper.find('button')

    // Test Enter key
    await trigger.trigger('keydown', { key: 'Enter' })
    expect(trigger.attributes('aria-expanded')).toBe('true')

    // Test Space key
    await trigger.trigger('keydown', { key: ' ' })
    expect(trigger.attributes('aria-expanded')).toBe('false')
  })

  it('supports multiple selection', async () => {
    const wrapper = mount({
      components: { Accordion, AccordionItem, AccordionTrigger, AccordionContent },
      template: `
        <Accordion type="multiple">
          <AccordionItem value="item-1">
            <AccordionTrigger>Trigger 1</AccordionTrigger>
            <AccordionContent>Content 1</AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>Trigger 2</AccordionTrigger>
            <AccordionContent>Content 2</AccordionContent>
          </AccordionItem>
        </Accordion>
      `,
    })

    const triggers = wrapper.findAll('button')

    await triggers[0].trigger('click')
    expect(triggers[0].attributes('aria-expanded')).toBe('true')

    await triggers[1].trigger('click')
    expect(triggers[0].attributes('aria-expanded')).toBe('true')
    expect(triggers[1].attributes('aria-expanded')).toBe('true')
  })

  it('respects disabled state', async () => {
    const wrapper = mount({
      components: { Accordion, AccordionItem, AccordionTrigger, AccordionContent },
      template: `
        <Accordion type="single">
          <AccordionItem value="item-1" disabled>
            <AccordionTrigger>Trigger</AccordionTrigger>
            <AccordionContent>Content</AccordionContent>
          </AccordionItem>
        </Accordion>
      `,
    })

    const trigger = wrapper.find('button')
    expect(trigger.attributes('disabled')).toBeDefined()

    await trigger.trigger('click')
    expect(trigger.attributes('aria-expanded')).toBe('false')
  })
})