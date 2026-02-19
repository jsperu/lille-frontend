// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt(
  // Your custom configs here
  {
    ignores: [
      '.opencode/**',
      '.agent/**',
      '.claude/**',
      '**/.opencode/**',
      '**/.agent/**',
      '**/.claude/**',
    ]
  }
)
