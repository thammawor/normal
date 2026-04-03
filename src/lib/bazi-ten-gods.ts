export interface Translation {
	th: string;
	en: string;
}

export interface TenGodInfo extends Translation {
	abbr: string;
	abbrEn: string;
	category: string;
	categoryTh: string;
}

// ── Ten Gods (十神) — ความสัมพันธ์ระหว่าง Day Master กับ Stem/Branch ──
// Key: combination of relationship type + polarity
// Produced = same polarity → Friend-like, different → Output-like etc.

export const TEN_GODS: Record<string, TenGodInfo> = {
	// 同我 (Same as Day Master) — เปรียบ (Companion)
	'比': {
		abbr: '比',
		abbrEn: 'FC',
		th: '比的 — เพื่อนร่วม, สหาย',
		en: 'Friend Companion — peers, rivals, equals',
		category: '比的',
		categoryTh: 'เพื่อนร่วม'
	},
	'劫': {
		abbr: '劫',
		abbrEn: 'RC',
		th: '劫财 — คู่แข่ง, ชิงทรัพย์',
		en: 'Rob Wealth — competitors, loss through peers',
		category: '比的',
		categoryTh: 'เพื่อนร่วม'
	},

	// 生我 (Produces Day Master) — ธาตุแม่
	'正印': {
		abbr: '印',
		abbrEn: 'DR',
		th: '正印 — แม่, การศึกษา, บุญคุ้มครอง',
		en: 'Direct Resource — mother, education, protection',
		category: '印枭',
		categoryTh: 'ทรัพยากร'
	},
	'偏印': {
		abbr: '枭',
		abbrEn: 'IR',
		th: '偏印 (枭神) — แม่เลี้ยง, ความรู้พิเศษ, ลางสังหรณ์',
		en: 'Indirect Resource — stepmother, unconventional knowledge, intuition',
		category: '印枭',
		categoryTh: 'ทรัพยากร'
	},

	// 我生 (Day Master Produces) — ลูก
	'食神': {
		abbr: '食',
		abbrEn: 'EG',
		th: '食神 — พรสวรรค์, สุขภาพ, ความสุข',
		en: 'Eating God — talent, health, enjoyment, creativity',
		category: '食伤',
		categoryTh: 'ผลผลิต'
	},
	'伤官': {
		abbr: '伤',
		abbrEn: 'HO',
		th: '伤官 — กบฏ, ฉลาด, แสดงออก',
		en: 'Hurting Officer — rebellion, brilliance, outspokenness',
		category: '食伤',
		categoryTh: 'ผลผลิต'
	},

	// 我克 (Day Master Controls) — ทรัพย์
	'正财': {
		abbr: '财',
		abbrEn: 'DW',
		th: '正财 — รายได้มั่นคง, ภรรยา (ชาย)',
		en: 'Direct Wealth — stable income, wife (for male)',
		category: '财才',
		categoryTh: 'ทรัพย์สิน'
	},
	'偏财': {
		abbr: '才',
		abbrEn: 'IW',
		th: '偏财 — ลาภลอย, ธุรกิจ, พ่อ (ชาย)',
		en: 'Indirect Wealth — windfall, business, father (for male)',
		category: '财才',
		categoryTh: 'ทรัพย์สิน'
	},

	// 克我 (Controls Day Master) — เจ้าหน้าที่
	'正官': {
		abbr: '官',
		abbrEn: 'DO',
		th: '正官 — ผู้บังคับบัญชา, สามี (หญิง), กฎระเบียบ',
		en: 'Direct Officer — boss, husband (for female), discipline',
		category: '官杀',
		categoryTh: 'อำนาจ'
	},
	'七杀': {
		abbr: '杀',
		abbrEn: '7K',
		th: '七杀 (偏官) — อำนาจรุนแรง, ศัตรู, ความกดดัน',
		en: 'Seven Killings — aggressive power, enemies, pressure',
		category: '官杀',
		categoryTh: 'อำนาจ'
	}
};

// ── Five Elements relationship lookup ──────────────────
// 五行相生: 木→火→土→金→水→木
// 五行相克: 木→土→水→火→金→木

const ELEMENT_CYCLE_PRODUCES = ['木', '火', '土', '金', '水'];
const ELEMENT_CYCLE_CONTROLS = ['木', '土', '水', '火', '金'];

function elementIndex(el: string): number {
	return ELEMENT_CYCLE_PRODUCES.indexOf(el);
}

/**
 * Determine the Ten Gods relationship between `dayMasterElement` and `targetElement`.
 * `samePolarity` = both stems are Yang or both Yin.
 */
function determineTenGod(
	dayMasterElement: string,
	targetElement: string,
	samePolarity: boolean
): string | null {
	const prodIdx = elementIndex(dayMasterElement);
	const ctrlIdx = ELEMENT_CYCLE_CONTROLS.indexOf(dayMasterElement);

	const targetProdIdx = elementIndex(targetElement);
	const targetCtrlIdx = ELEMENT_CYCLE_CONTROLS.indexOf(targetElement);

	// 同我 — Same element as Day Master
	if (dayMasterElement === targetElement) {
		return samePolarity ? '比' : '劫';
	}

	// 生我 — Element that produces Day Master
	const producerIdx = (prodIdx - 1 + 5) % 5;
	if (targetProdIdx === producerIdx) {
		return samePolarity ? '偏印' : '正印';
	}

	// 我生 — Element that Day Master produces
	const producedIdx = (prodIdx + 1) % 5;
	if (targetProdIdx === producedIdx) {
		return samePolarity ? '食神' : '伤官';
	}

	// 我克 — Element that Day Master controls
	const controlledIdx = (ctrlIdx + 1) % 5;
	if (targetCtrlIdx === controlledIdx) {
		return samePolarity ? '偏财' : '正财';
	}

	// 克我 — Element that controls Day Master
	const controllerIdx = (ctrlIdx - 1 + 5) % 5;
	if (targetCtrlIdx === controllerIdx) {
		return samePolarity ? '七杀' : '正官';
	}

	return null;
}

// ── Stem polarity helper ───────────────────────────────
const YANG_STEMS = ['甲', '丙', '戊', '庚', '壬'];

export function isYangStem(stem: string): boolean {
	return YANG_STEMS.includes(stem);
}

export function getStemElement(stem: string): string {
	const MAP: Record<string, string> = {
		'甲': '木', '乙': '木',
		'丙': '火', '丁': '火',
		'戊': '土', '己': '土',
		'庚': '金', '辛': '金',
		'壬': '水', '癸': '水'
	};
	return MAP[stem] || '';
}

// ── Branch hidden stems (藏干) ─────────────────────────
export const BRANCH_HIDDEN_STEMS: Record<string, string[]> = {
	'子': ['癸'],
	'丑': ['己', '癸', '辛'],
	'寅': ['甲', '丙', '戊'],
	'卯': ['乙'],
	'辰': ['戊', '乙', '癸'],
	'巳': ['丙', '庚', '戊'],
	'午': ['丁', '己'],
	'未': ['己', '丁', '乙'],
	'申': ['庚', '壬', '戊'],
	'酉': ['辛'],
	'戌': ['戊', '辛', '丁'],
	'亥': ['壬', '甲']
};

// ── Main public API ────────────────────────────────────

/**
 * Get Ten Gods for a given stem relative to the Day Master stem.
 */
export function getStemTenGod(dayMasterStem: string, targetStem: string): TenGodInfo | null {
	const dmEl = getStemElement(dayMasterStem);
	const tEl = getStemElement(targetStem);
	const samePolarity = isYangStem(dayMasterStem) === isYangStem(targetStem);

	const key = determineTenGod(dmEl, tEl, samePolarity);
	return key ? TEN_GODS[key] : null;
}

/**
 * Get Ten Gods for all four pillars' stems relative to Day Master.
 */
export function getPillarTenGods(
	dayMasterStem: string,
	yearStem: string,
	monthStem: string,
	hourStem: string
) {
	return {
		year: getStemTenGod(dayMasterStem, yearStem),
		month: getStemTenGod(dayMasterStem, monthStem),
		day: null, // Day Master itself — no Ten God
		hour: getStemTenGod(dayMasterStem, hourStem)
	};
}

/**
 * Get Ten Gods for hidden stems inside a branch.
 */
export function getBranchHiddenTenGods(dayMasterStem: string, branch: string): TenGodInfo[] {
	const hidden = BRANCH_HIDDEN_STEMS[branch] || [];
	return hidden
		.map((stem) => getStemTenGod(dayMasterStem, stem))
		.filter((g): g is TenGodInfo => g !== null);
}
