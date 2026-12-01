import {defineEnvVars} from '@sveltejs/kit/env';

/**
 * Which board the play page draws (`./index.ts`), gathered by `src/env.ts`:
 * `canvas` (the default, also when empty) or `pixi`. Read at build time, which
 * a static build fixes it at anyway, so it is STATIC like every variable of
 * this app (a dynamic one makes Kit 3's built service worker a module, which
 * the classic registration in `core/service-worker` cannot load).
 */
export const variables = defineEnvVars({
	PUBLIC_RENDERER: {
		public: true,
		static: true,
		description:
			'The board the play page draws: `canvas` (the default, also when empty) or `pixi`.',
	},
});
