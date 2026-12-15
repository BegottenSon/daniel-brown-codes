const posts = import.meta.glob('./posts/*/+page.md', {
	query: '?metadata',
	import: 'metadata',
	eager: true
});

export function load() {
	return {
		posts: Object.values(posts)
	};
}
