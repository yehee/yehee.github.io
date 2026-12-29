// One place for every seasonal color and sprite.
// Sprite keys: d deep, p pastel, k ink, w white, r red, g green, o orange, b brown, y yellow, s snow
const COLORS = { k: '#3b3a39', w: '#ffffff', r: '#c8555a', g: '#6f9467', o: '#d9853b', b: '#8a5a3b', y: '#efc75e', s: '#bfd4e6' };

export const SEASONS = {
	spring: {
		label: 'Spring', emoji: '🌸', bg: '#fbf8f7', pastel: '#f8ccd8', deep: '#94425e', drift: 1,
		particle: ['.p.', 'pdp', '.p.'],
		scene: [['.pp...pp.', 'pdpp.ppdp', '.pp.b.pp.', '..b.b.b..', '...bbb...', '....b....', '....b....']],
		obstacles: [
			['..pp..', '.pddp.', '..pp..', '..gg..', 'dddddd', '.dddd.', '.dddd.'],
			['...pp...', '.pppppp.', 'ppdppdpp', 'pppppppp', '.ggbbgg.', '...bb...', '...bb...', '...bb...', '...bb...'],
		],
	},
	summer: {
		label: 'Summer', emoji: '🏖️', bg: '#f7faf8', pastel: '#bfe6ee', deep: '#1f6678', drift: -0.6,
		particle: ['.s.', 's.s', '.s.'],
		scene: [['..rrwwrr..', '.wwrrrrww.', 'rr......rr', '.wwrrrrww.', '..rrwwrr..']],
		obstacles: [
			['..rrwwrr..', '.wwrrrrww.', 'rrr....rrr', 'www....www', '.rrwwwwrr.', '..wwrrww..'],
			['..rrrr..', '.ddrryy.', 'dddrryyy', 'dddrryyy', 'yyyrrddd', 'yyyrrddd', '.yyrrdd.', '..rrrr..'],
		],
	},
	fall: {
		label: 'Fall', emoji: '🍂', bg: '#fbf7f0', pastel: '#f2d3ac', deep: '#8a4a1f', drift: 1.3,
		particle: ['..o', 'oo.', 'bo.'],
		scene: [
			['..bb..', '.bddb.', 'bdbbdb', '.bddb.', 'bdbbdb', '.bddb.', '..bb..'],
			['....b....', '..ooooo..', '.oorooro.', 'ooorooroo', '.ooooooo.'],
		],
		obstacles: [
			['...g..', '..bb..', '.bddb.', 'bdbbdb', 'dbddbd', 'bdbbdb', '.bddb.', '..bb..'],
			['...gg...', '...g....', '.oooooo.', 'ooroorro', 'ooroorro', 'ooroorro', '.oooooo.'],
		],
	},
	winter: {
		label: 'Winter', emoji: '⛄', bg: '#f5f7f9', pastel: '#d3e2f0', deep: '#3d5a80', drift: 0.8,
		particle: ['.s.', 'sss', '.s.'],
		scene: [
			['..kkk..', '.kkkkk.', '..www..', '.swkws.', '.swwws.', '..rrr..', '.swwws.', 'swwkwws', 'swwwwws', '.sssss.'],
			['....y....', '....g....', '...ggg...', '..ggrgg..', '...ggg...', '..gyggg..', '.ggggrgg.', '...ggg...', '.grggggg.', 'gggggyggg', '....b....'],
		],
		obstacles: [
			['..kkk..', '.kkkkk.', '..sss..', '.swkws.', '..rrr..', '.swwws.', 'swwkwws', 'swwwwws', '.sssss.'],
			['.yy..yy.', '...yy...', 'rrryyrrr', 'rrryyrrr', 'yyyyyyyy', 'rrryyrrr', 'rrryyrrr'],
		],
	},
};

export type SeasonName = keyof typeof SEASONS;

export const currentSeason = () => SEASONS[document.documentElement.dataset.season as SeasonName];

// Each character is one square; (x, bottom) is the lower-left corner.
export function sprite(ctx: CanvasRenderingContext2D, rows: string[], x: number, bottom: number, size = 1) {
	const { pastel, deep } = currentSeason();
	const colors: Record<string, string> = { ...COLORS, p: pastel, d: deep };
	rows.forEach((row, r) =>
		[...row].forEach((key, c) => {
			if (!colors[key]) return;
			ctx.fillStyle = colors[key];
			ctx.fillRect(Math.round(x) + c * size, Math.round(bottom) - (rows.length - r) * size, size, size);
		}),
	);
}
