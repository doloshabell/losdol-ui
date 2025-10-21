import { config } from '@vue/test-utils'

// Configure global test settings
config.global.stubs = {
  teleport: true,
}