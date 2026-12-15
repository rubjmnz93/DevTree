import { defineConfig } from 'vitest/config'

export default defineConfig({
    test: {
        include: ['tests/**/*.test.ts'],
        coverage: {
            enabled: true,
            provider: 'v8',
            reporter: ['text', 'html'],
            include: [
                'src/handlers/**/*.ts',
                'src/middleware/**/*.ts',
                'src/models/**/*.ts',
                'src/utils/**/*.ts',
                'src/server.ts',
            ],
            thresholds: {
                lines: 80,
                statements: 80,
                functions: 80,
                branches: 80,
            },
        },
    },
})
