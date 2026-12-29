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
	{
		title: 'Murder mystery game',
		text: 'A web app for a 12-player deduction game, played on everyone’s phones in Korean or English.',
		category: 'projects',
		date: '2026-08-09',
		href: 'https://github.com/yehee/murder-mystery-game',
	},
	{
		title: 'Software developer at Google',
		text: 'What I’m up to now: working on the Google Chat API.',
		category: 'projects',
		date: '2019-11-29',
		href: 'https://developers.google.com/workspace/chat',
	},
];

export const vibes = [
	'slow mornings and warm mugs.',
	'one more chapter, then sleep.',
	'building small things on purpose.',
	'letting an idea sit a while.',
	'a good walk fixes most bugs.',
];
