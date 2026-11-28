import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig, type ConfigEnv, type PreviewServer, type ViteDevServer } from 'vite';

function crossOriginIsolationMiddleware(server: PreviewServer | ViteDevServer) {
	server.middlewares.use((_req, res, next) => {
		res.setHeader("Cross-Origin-Embedder-Policy", "require-corp");
		res.setHeader("Cross-Origin-Opener-Policy", "same-origin");
		next();
	});
}

const withoutCrossOriginIsolation = 'no-coi';

export default function ({ mode }: ConfigEnv) {
	return defineConfig({
		plugins: [
			sveltekit({
				// Consult https://kit.svelte.dev/docs/integrations#preprocessors
				// for more information about preprocessors
				preprocess: vitePreprocess(),

				// adapter-auto only supports some environments, see https://kit.svelte.dev/docs/adapter-auto for a list.
				// If your environment is not supported, or you settled on a specific environment, switch out the adapter.
				// See https://kit.svelte.dev/docs/adapters for more information about adapters.
				adapter: adapter({ fallback: 'index.html' }),
				paths: { base: '/wjfe-async-workers' },
				files: { appTemplate: 'src/index.html' }
			}),

			{
				name: "configure-response-headers",
				configureServer: mode === withoutCrossOriginIsolation ? undefined : crossOriginIsolationMiddleware,
			configurePreviewServer: mode === withoutCrossOriginIsolation ? undefined : crossOriginIsolationMiddleware,
		}],
	});

	return {};
}
