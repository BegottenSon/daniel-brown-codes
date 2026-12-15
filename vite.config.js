import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { mdsvex } from 'mdsvex';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		mdsvex({
			extensions: ['.svelte.md', '.md', '.svx'],
			templates: {
				blog: './src/lib/BlogLayout.svelte'
			},
			// mdsvex 0.x applied a named layout from `layout:` in frontmatter.
			select_template: (_id, metadata) => (metadata?.layout === 'blog' ? 'blog' : undefined),
			// The previous site styled fenced code as plain pre/code, without token colors.
			highlight: false,
			math: false,
			// Replaces the old mdsvex smartypants option (quotes, dashes, ellipses).
			smart_punctuation: true
		}),
		sveltekit({
			adapter: adapter({
				pages: 'build',
				assets: 'build',
				strict: true
			})
		})
	]
});
