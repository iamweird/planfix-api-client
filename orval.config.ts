import { defineConfig } from 'orval';

export default defineConfig({
    planfix: {
        input: {
            target: './swagger.json',
        },
        output: {
            target: './src/generated',
            client: 'zod',
            mode: 'tags-split',
        },
    },
});
