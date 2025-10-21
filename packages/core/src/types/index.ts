export interface AccordionProps {
    modelValue?: string | string[]
    defaultValue?: string | string[]
    type?: 'single' | 'multiple'
    collapsible?: boolean
    disabled?: boolean
    dir?: 'ltr' | 'rtl'
  }
  
  export interface AccordionItemProps {
    value: string
    disabled?: boolean
  }
  
  export interface AccordionContext {
    modelValue: string | string[]
    type: 'single' | 'multiple'
    collapsible: boolean
    disabled: boolean
    dir: 'ltr' | 'rtl'
    updateValue: (value: string) => void
    isItemOpen: (value: string) => boolean
  }
  
  export interface AccordionItemContext {
    value: string
    disabled: boolean
    isOpen: boolean
    triggerId: string
    contentId: string
    toggle: () => void
  }