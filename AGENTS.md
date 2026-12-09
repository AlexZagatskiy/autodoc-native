# Repository instructions

- Keep routes in `src/app` and follow Expo Router conventions. Add shared modules when a concrete use case warrants them.
- Use strict TypeScript and local React state. Keep POC data local and avoid backend, authentication, and purchase integrations.
- Use NativeWind for styling and define shared design tokens in `tailwind.config.js`. Follow the approved style guide once available.
- Use `npx expo install` for native dependencies and commit the updated npm lockfile. Keep the Expo SDK and native packages aligned.
- Format and lint changed files. Before completing a change, run `npm run typecheck`, `npm run lint`, and `npm run format:check`. Run `npx expo install --check` when dependencies change.
- Phase 1 is foundation only. Wait for the design references and agreed requirements before implementing product features.
