import { defineConfig } from "vitest/config";

export default defineConfig({
    test: {
        environment: "node",
        include: ["tests/**/*.test.js"],
        testTimeout: 10000,
        hookTimeout: 10000,
        fileParallelism: false,
        clearMocks: true,
        setupFiles: ["tests/helpers/setup.js"],
        env: {
            NODE_ENV: "test",
            JWT_SECRET: "secret-de-test-uniquement"
        },
        coverage: {
            provider: "v8",
            include: ["src/**/*.js"],
            exclude: ["src/server.js", "src/seed.js", "src/test*.js", "src/recup_donneur.js", "src/database/**"]
        }
    }
});
