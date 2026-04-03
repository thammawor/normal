export interface Translation {
	th: string;
	en: string;
}

export interface BranchTranslation extends Translation {
	western: string;
}

// ── Heavenly Stems (天干) ──────────────────────────────
export const STEM_COLORS: Record<string, string> = {
	'甲': '#22c55e', '乙': '#22c55e',
	'丙': '#ef4444', '丁': '#ef4444',
	'戊': '#a3a300', '己': '#a3a300',
	'庚': '#eab308', '辛': '#eab308',
	'壬': '#3b82f6', '癸': '#3b82f6'
};

export const STEMS: Record<string, Translation> = {
	'甲': { th: 'หยางไม้', en: 'Yang Wood' },
	'乙': { th: 'หยินไม้', en: 'Yin Wood' },
	'丙': { th: 'หยางไฟ', en: 'Yang Fire' },
	'丁': { th: 'หยินไฟ', en: 'Yin Fire' },
	'戊': { th: 'หยางดิน', en: 'Yang Earth' },
	'己': { th: 'หยินดิน', en: 'Yin Earth' },
	'庚': { th: 'หยางโลหะ', en: 'Yang Metal' },
	'辛': { th: 'หยินโลหะ', en: 'Yin Metal' },
	'壬': { th: 'หยางน้ำ', en: 'Yang Water' },
	'癸': { th: 'หยินน้ำ', en: 'Yin Water' }
};

// ── Earthly Branches (地支) ────────────────────────────
export const BRANCHES: Record<string, BranchTranslation> = {
	'子': { th: 'ชวด', en: 'Rat', western: 'Rat' },
	'丑': { th: 'ฉลู', en: 'Ox', western: 'Ox' },
	'寅': { th: 'ขาล', en: 'Tiger', western: 'Tiger' },
	'卯': { th: 'เถาะ', en: 'Rabbit', western: 'Rabbit' },
	'辰': { th: 'มะโรง', en: 'Dragon', western: 'Dragon' },
	'巳': { th: 'มะเส็ง', en: 'Snake', western: 'Snake' },
	'午': { th: 'มะเมีย', en: 'Horse', western: 'Horse' },
	'未': { th: 'มะแม', en: 'Goat', western: 'Goat' },
	'申': { th: 'วอก', en: 'Monkey', western: 'Monkey' },
	'酉': { th: 'ระกา', en: 'Rooster', western: 'Rooster' },
	'戌': { th: 'จอ', en: 'Dog', western: 'Dog' },
	'亥': { th: 'กุน', en: 'Pig', western: 'Pig' }
};

// ── NaYin (纳音) ──────────────────────────────────────
export const NA_YIN: Record<string, Translation> = {
	'海中金': { th: 'ทองในทะเล', en: 'Gold in the Sea' },
	'涧下水': { th: 'น้ำใต้หุบเขา', en: 'Water Under the Gorge' },
	'炉中火': { th: 'ไฟในเตา', en: 'Fire in the Furnace' },
	'大林木': { th: 'ไม้ป่าใหญ่', en: 'Great Forest Wood' },
	'路旁土': { th: 'ดินข้างทาง', en: 'Roadside Earth' },
	'剑锋金': { th: 'ทองคมดาบ', en: 'Sword Edge Metal' },
	'山头火': { th: 'ไฟบนยอดเขา', en: 'Mountain Top Fire' },
	'城头土': { th: 'ดินบนกำแพง', en: 'City Wall Earth' },
	'白蜡金': { th: 'ทองขี้ผึ้ง', en: 'White Wax Metal' },
	'杨柳木': { th: 'ไม้นิ้วหลิว', en: 'Willow Wood' },
	'泉中水': { th: 'น้ำกลางบ่อ', en: 'Spring Water' },
	'屋上土': { th: 'ดินบนหลังคา', en: 'Roof Earth' },
	'霹雳火': { th: 'ฟ้าผ่าไฟ', en: 'Lightning Fire' },
	'松柏木': { th: 'ไม้สน', en: 'Pine Wood' },
	'长流水': { th: 'น้ำไหลยาว', en: 'Long Flowing Water' },
	'沙中金': { th: 'ทองในทราย', en: 'Sand Metal' },
	'山下火': { th: 'ไฟใต้เขา', en: 'Mountain Base Fire' },
	'平地木': { th: 'ไม้พื้นราบ', en: 'Flatland Wood' },
	'壁上土': { th: 'ดินบนผนัง', en: 'Wall Earth' },
	'金箔金': { th: 'ทองคำเปลว', en: 'Gold Leaf Metal' },
	'覆灯火': { th: 'ไฟใต้โคม', en: 'Covered Lamp Fire' },
	'天河水': { th: 'น้ำบนฟ้า', en: 'Heavenly River Water' },
	'大驿土': { th: 'ดินเส้นทางใหญ่', en: 'Great Post Road Earth' },
	'钗钏金': { th: 'ทองเครื่องประดับ', en: 'Hairpin Metal' },
	'桑柘木': { th: 'ไม้หม่อน', en: 'Mulberry Wood' },
	'大溪水': { th: 'น้ำลำธารใหญ่', en: 'Great Stream Water' },
	'沙中土': { th: 'ดินในทราย', en: 'Sand Earth' },
	'天上火': { th: 'ไฟบนฟ้า', en: 'Heavenly Fire' },
	'石榴木': { th: 'ไม้ทับทิม', en: 'Pomegranate Wood' },
	'大海水': { th: 'น้ำทะเลใหญ่', en: 'Great Ocean Water' }
};

// ── Five Elements (五行) ──────────────────────────────
export const ELEMENT_CHAR: Record<string, string> = {
	'甲': '木', '乙': '木',
	'丙': '火', '丁': '火',
	'戊': '土', '己': '土',
	'庚': '金', '辛': '金',
	'壬': '水', '癸': '水'
};

// Earthly Branches element mapping (地支五行)
export const BRANCH_ELEMENT: Record<string, string> = {
	'子': '水', '丑': '土',
	'寅': '木', '卯': '木',
	'辰': '土', '巳': '火',
	'午': '火', '未': '土',
	'申': '金', '酉': '金',
	'戌': '土', '亥': '水'
};

export const ELEMENTS: Record<string, Translation> = {
	'木': { th: 'ไม้', en: 'Wood' },
	'火': { th: 'ไฟ', en: 'Fire' },
	'土': { th: 'ดิน', en: 'Earth' },
	'金': { th: 'ทอง', en: 'Metal' },
	'水': { th: 'น้ำ', en: 'Water' }
};

// ── Pillar Labels ──────────────────────────────────────
export const PILLAR_LABELS = {
	zh: ['年柱', '月柱', '日柱', '时柱'],
	th: ['ปี', 'เดือน', 'วัน', 'ชั่วโมง'],
	en: ['Year', 'Month', 'Day', 'Hour']
};

// ── Western Zodiac ─────────────────────────────────────
interface WesternZodiacEntry {
	sign: string;
	th: string;
	start: [number, number];
	end: [number, number];
}

const WESTERN_ZODIAC: WesternZodiacEntry[] = [
	{ sign: 'Capricorn', th: 'มังกร', start: [1, 1], end: [1, 19] },
	{ sign: 'Aquarius', th: 'กุมภ์', start: [1, 20], end: [2, 18] },
	{ sign: 'Pisces', th: 'มีน', start: [2, 19], end: [3, 20] },
	{ sign: 'Aries', th: 'เมษ', start: [3, 21], end: [4, 19] },
	{ sign: 'Taurus', th: 'พฤษภ', start: [4, 20], end: [5, 20] },
	{ sign: 'Gemini', th: 'เมถุน', start: [5, 21], end: [6, 20] },
	{ sign: 'Cancer', th: 'กรกฎ', start: [6, 21], end: [7, 22] },
	{ sign: 'Leo', th: 'สิงห์', start: [7, 23], end: [8, 22] },
	{ sign: 'Virgo', th: 'กันย์', start: [8, 23], end: [9, 22] },
	{ sign: 'Libra', th: 'ตุลย์', start: [9, 23], end: [10, 22] },
	{ sign: 'Scorpio', th: 'พิจิก', start: [10, 23], end: [11, 21] },
	{ sign: 'Sagittarius', th: 'ธนู', start: [11, 22], end: [12, 21] },
	{ sign: 'Capricorn', th: 'มังกร', start: [12, 22], end: [12, 31] }
];

export function getWesternZodiac(month: number, day: number) {
	for (const z of WESTERN_ZODIAC) {
		const [sm, sd] = z.start;
		const [em, ed] = z.end;
		if ((month === sm && day >= sd) || (month === em && day <= ed)) {
			return { sign: z.sign, th: z.th };
		}
	}
	return { sign: 'Unknown', th: 'ไม่ทราบ' };
}
