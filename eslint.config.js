import { defineConfig } from 'eslint/config'
import * as config from '@lvce-editor/eslint-config'

export default defineConfig([
  ...config.default,
  ...config.recommendedNode,
  {
    files: ['**/*.ts'],
    rules: {
      '@typescript-eslint/prefer-readonly-parameter-types': 'off',
      'n/no-unsupported-features/node-builtins': 'off',
      'n/no-missing-import': 'off',
      '@typescript-eslint/explicit-function-return-type': 'off',
      'n/no-process-exit': 'off',
      'unicorn/no-process-exit': 'off',
      'no-useless-escape': 'off',
      'unicorn/error-message': 'off',
      'no-console': 'off',
    },
  },
  {
    files: ['**/package.json'],
    rules: {
      'package-json/no-empty-fields': 'off',
      'package-json/valid-repository-directory': 'off',
      'package-json/valid-description': 'off',
      'package-json/sort-collections': 'off',
      'package-json/valid-author': 'off',
    },
  },
  {
    files: ['packages/extension-host-helper-process/**/*.ts'],
    rules: {
      'unicorn/no-error-property-assignment': 'off',
      'perfectionist/sort-objects': 'off',
      'perfectionist/sort-switch-case': 'off',
      'sonarjs/single-character-alternation': 'off',
      'sonarjs/argument-type': 'off',
    },
  },
  {
    // The helper process implements the child-side transport for the extension host.
    files: ['packages/extension-host-helper-process/package.json'],
    rules: {
      'virtual-dom/no-restricted-dependencies': [
        'error',
        { restrictions: { '@lvce-editor/ipc': '^13.8.0', '@lvce-editor/json-rpc': '^5.4.0' } },
      ],
    },
  },
  {
    files: [
      'packages/extension-host-helper-process/src/parts/Callback/Callback.ts',
      'packages/extension-host-helper-process/src/parts/IpcChildModule/IpcChildModule.ts',
      'packages/extension-host-helper-process/src/parts/JsonRpc/JsonRpc.ts',
    ],
    rules: {
      'rpc/no-low-level-rpc-packages': ['error', { allow: ['@lvce-editor/ipc', '@lvce-editor/json-rpc'] }],
    },
  },
])
