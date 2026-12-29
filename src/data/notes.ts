export const CATEGORIES = ['projects', 'books', 'movies', 'random'] as const;
export type Category = (typeof CATEGORIES)[number];

export interface Note {
	title: string;
	text: string;
	category: Category;
	date: string; // YYYY-MM-DD
	href?: string;
}

// Short notes live here. Blog posts join the list automatically.
export const notes: Note[] = [
	{
		title: 'A cozier garden',
		text: 'Redesigned this site as a home for small notes. Something is hiding in it.',
		category: 'projects',
		date: '2026-12-28',
		href: 'https://github.com/yehee/yehee.github.io',
	},
	{
		title: 'First seed',
		text: 'Not every thought needs a whole blog post.',
		category: 'random',
		date: '2026-12-28',
	},
];

export const vibes = [
	'slow mornings and warm mugs.',
	'one more chapter, then sleep.',
	'building small things on purpose.',
	'letting an idea sit a while.',
	'a good walk fixes most bugs.',
];
