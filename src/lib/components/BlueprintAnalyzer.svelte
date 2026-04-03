<script lang="ts">
	import { Solar } from 'lunar-javascript';

	// 1. รับค่า Props พื้นฐานด้วย $props() ตามมาตรฐาน Svelte 5
	let { 
		birthDate = '1992-08-18', 
		mbti = 'INTJ', 
		enneagram = '5w4' 
	} = $props();

	// 2. คำนวณ Bazi แบบ Reactive ด้วย $derived.by() ป้องกันการเกิด Side Effects
	let bazi = $derived.by(() => {
		const [y, m, d] = birthDate.split('-').map(Number);
		const lunar = Solar.fromYmd(y, m, d).getLunar();
		
		return {
			dayMaster: lunar.getDayGan(), // 甲 (Jia)
			dayBranch: lunar.getDayZhi(), // 寅 (Yin)
			monthPillar: lunar.getMonthGan() + lunar.getMonthZhi(), // 戊申 (Wu Shen)
			yearPillar: lunar.getYearGan() + lunar.getYearZhi(), // 壬申 (Ren Shen)
		};
	});

	// 3. ประมวลผลบทวิเคราะห์เชิงลึกจากข้อมูลทั้ง 3 ศาสตร์
	let synthesisAnalysis = $derived.by(() => {
		return `
🎯 บทวิเคราะห์ Human Blueprint (Bazi + MBTI + Enneagram)

• Day Master: ${bazi.dayMaster}${bazi.dayBranch} (ไม้หยาง 甲寅)
ต้นไม้ใหญ่ที่มีรากฐานแข็งแกร่ง (${bazi.dayBranch}) แสดงถึงความหยิ่งทะนง ยึดมั่นในอุดมการณ์ และมีพลังในการเติบโตสูง แต่เกิดในเดือนโลหะ (申) ซึ่งเป็นธาตุที่ควบคุมไม้ (Seven Killings) มีการปะทะกัน (Clash) ระหว่าง 寅 (รากฐาน) กับ 申 (แรงกดดัน) บ่งบอกถึงสภาพแวดล้อมที่ต้องฝ่าฟันและแข่งขันเพื่อพิสูจน์จุดยืนของตัวเอง

• Cognitive Function: ${mbti} (Ni - Te - Fi - Se)
วิสัยทัศน์ที่คาดการณ์ล่วงหน้า (Ni) ผสานกับตรรกะเชิงโครงสร้าง (Te) สอดคล้องกับธรรมชาติของ "ไม้หยาง" ที่มุ่งหวังการเติบโตอย่างเป็นระบบ การใช้ Te จะช่วยให้คุณจัดการกับพลังของธาตุโลหะ (ระบบ/กฎเกณฑ์/ความกดดัน) ได้อย่างมีประสิทธิภาพสูงสุด

• Enneagram: ${enneagram} (The Iconoclast)
นักสืบเสาะผู้รักความสันโดษ (5) และมีเอกลักษณ์เฉพาะตัวที่ลึกซึ้ง (4) พลังงานนี้สอดคล้องกับธาตุน้ำ '壬' (Indirect Resource) ในปีเกิดของคุณ ซึ่งส่งเสริมสติปัญญาที่เฉียบคม การคิดนอกกรอบ และความหลงใหลในศาสตร์ที่ซับซ้อน

💡 สรุปการบูรณาการ (Synthesis):
คุณคือ "นักวางระบบผู้อิสระ (Independent System Builder)" ขับเคลื่อนด้วยความกระหายใคร่รู้เชิงลึก (5w4 + ทรัพยากรน้ำ) และสร้างผลลัพธ์ผ่านวิสัยทัศน์เชิงโครงสร้าง (INTJ) คุณมีรากฐานความยึดมั่นที่ทรงพลัง (${bazi.dayMaster}${bazi.dayBranch}) ทำให้สามารถทนทานต่อแรงกดดันภายนอกได้ดีเยี่ยม แต่อาจต้องระวังความขัดแย้งภายในตนเองเมื่อต้องทำงานในระบบที่ไม่สมเหตุสมผล
		`.trim();
	});
</script>

<div class="max-w-3xl mx-auto p-6 bg-white border border-gray-200 rounded-xl shadow-sm">
	<h2 class="text-xl font-bold text-gray-800 border-b pb-3 mb-4">
		Systematic Human Blueprint
	</h2>

	<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
		<div class="p-4 bg-emerald-50 rounded-lg text-center border border-emerald-100">
			<span class="block text-xs font-semibold text-emerald-600 uppercase tracking-wider">Day Master</span>
			<span class="block text-2xl font-bold text-gray-900 mt-1">{bazi.dayMaster}{bazi.dayBranch}</span>
			<span class="block text-xs text-gray-500 mt-1">Yang Wood Tiger</span>
		</div>
		
		<div class="p-4 bg-indigo-50 rounded-lg text-center border border-indigo-100">
			<span class="block text-xs font-semibold text-indigo-600 uppercase tracking-wider">MBTI</span>
			<span class="block text-2xl font-bold text-gray-900 mt-1">{mbti}</span>
			<span class="block text-xs text-gray-500 mt-1">Ni-Te-Fi-Se</span>
		</div>
		
		<div class="p-4 bg-orange-50 rounded-lg text-center border border-orange-100">
			<span class="block text-xs font-semibold text-orange-600 uppercase tracking-wider">Enneagram</span>
			<span class="block text-2xl font-bold text-gray-900 mt-1">{enneagram}</span>
			<span class="block text-xs text-gray-500 mt-1">Investigator / Individualist</span>
		</div>
	</div>

	<div class="bg-gray-50 p-5 rounded-lg border border-gray-100">
		<h3 class="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">Synthesis Analysis</h3>
		<div class="text-gray-700 whitespace-pre-wrap leading-relaxed text-sm md:text-base">
			{synthesisAnalysis}
		</div>
	</div>
</div>