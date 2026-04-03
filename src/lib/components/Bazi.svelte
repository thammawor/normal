<script lang="ts">
	import { Solar } from 'lunar-javascript';
	import {
		STEM_COLORS,
		STEMS,
		BRANCHES,
		NA_YIN,
		ELEMENT_CHAR,
		BRANCH_ELEMENT,
		ELEMENTS,
		PILLAR_LABELS,
		getWesternZodiac
	} from '$lib/bazi-translations';
	import {
		getStemTenGod,
		getBranchHiddenTenGods,
		type TenGodInfo
	} from '$lib/bazi-ten-gods';

	interface Pillar {
		ganzhi: string;
		gan: string;
		zhi: string;
		shengXiao: string;
		naYin: string;
		element: string;
		color: string;
		tenGod: TenGodInfo | null;
		hiddenTenGods: TenGodInfo[];
	}

	interface BaziResult {
		pillars: Pillar[];
		dayMaster: string;
		dayMasterElement: string;
		dayMasterColor: string;
		westernZodiac: { sign: string; th: string };
		solarDate: string;
	}

	let birthDate = $state('');
	let birthTime = $state('');

	

	let parsedDate = $derived(
		birthDate && birthTime
			? {
				y: Number(birthDate.split('-')[0]),
				m: Number(birthDate.split('-')[1]),
				d: Number(birthDate.split('-')[2]),
				h: Number(birthTime.split(':')[0]),
				min: Number(birthTime.split(':')[1])
			}
			: null
	);

	let isValidDate = $derived(
		parsedDate !== null &&
		!isNaN(parsedDate.y) && !isNaN(parsedDate.m) && !isNaN(parsedDate.d)
	);

	let error = $derived(
		birthDate && birthTime && !isValidDate
			? 'วันที่หรือเวลาไม่ถูกต้อง'
			: null
	);

	let baziResult = $derived<BaziResult | null>(
		isValidDate && parsedDate
			? computeBazi(parsedDate.y, parsedDate.m, parsedDate.d, parsedDate.h, parsedDate.min)
			: null
	);


	function computeBazi(y: number, m: number, d: number, h: number, min: number): BaziResult {
		const solar = Solar.fromYmdHms(y, m, d, h, min, 0);
		const lunar = solar.getLunar();

		const dayGan = lunar.getDayGan();
		const dayZhi = lunar.getDayZhi();

		const buildPillar = (
			gan: string,
			zhi: string,
			shengXiao: string,
			naYin: string,
			isDay: boolean
		): Pillar => ({
			ganzhi: gan + zhi,
			gan,
			zhi,
			shengXiao,
			naYin,
			element: ELEMENT_CHAR[gan] || '',
			color: STEM_COLORS[gan] || '#000',
			tenGod: isDay ? null : getStemTenGod(dayGan, gan),
			hiddenTenGods: getBranchHiddenTenGods(dayGan, zhi)
		});

		return {
			pillars: [
				buildPillar(lunar.getYearGan(), lunar.getYearZhi(), lunar.getYearShengXiao(), lunar.getYearNaYin(), false),
				buildPillar(lunar.getMonthGan(), lunar.getMonthZhi(), lunar.getMonthShengXiao(), lunar.getMonthNaYin(), false),
				buildPillar(dayGan, dayZhi, lunar.getDayShengXiao(), lunar.getDayNaYin(), true),
				buildPillar(lunar.getTimeGan(), lunar.getTimeZhi(), lunar.getTimeShengXiao(), lunar.getTimeNaYin() ?? '', false)
			],
			dayMaster: dayGan,
			dayMasterElement: ELEMENT_CHAR[dayGan] || '',
			dayMasterColor: STEM_COLORS[dayGan] || '#000',
			westernZodiac: getWesternZodiac(m, d),
			solarDate: solar.toYmd()
		};
	}

	let translatedPillars = $derived(
		(baziResult?.pillars ?? []).map((p) => {
			const stem = STEMS[p.gan] ?? { th: '', en: '' };
			const branch = BRANCHES[p.zhi] ?? { th: '', en: '', western: '' };
			const nayin = NA_YIN[p.naYin] ?? { th: '', en: '' };
			const element = ELEMENTS[p.element] ?? { th: '', en: '' };

			return {
				pillar: p,
				ganTh: stem.th,
				ganEn: stem.en,
				zhiTh: branch.th,
				zhiEn: branch.en,
				zhiWestern: branch.western,
				naYinTh: nayin.th,
				naYinEn: nayin.en,
				elementTh: element.th,
				elementEn: element.en
			};
		})
	);
</script>

<div class="bazi-container">
	<h2>八字 — Four Pillars of Destiny</h2>

	<div class="input-group">
		<label>
			วันเกิด
			<input type="date" bind:value={birthDate} />
		</label>
		<label>
			เวลาเกิด
			<input type="time" bind:value={birthTime} />
		</label>
	</div>

	{#if error}
		<p class="error">{error}</p>
	{/if}

	{#if baziResult}
		<div class="summary">
			<p><strong>วันที่:</strong> {baziResult.solarDate}</p>
			<p>
				<strong>Day Master (日主):</strong>
				<span class="day-master" style:color={baziResult.dayMasterColor}
					>{baziResult.dayMaster} ({ELEMENTS[baziResult.dayMasterElement]?.th ?? ''})</span
				>
			</p>
			<p>
				<strong>Raasri (ตะวันตก):</strong>
				{baziResult.westernZodiac.sign} / {baziResult.westernZodiac.th}
			</p>
		</div>

		<div class="pillars">
			{#each translatedPillars as tp, i}
				{@const p = tp.pillar}
				<div class="pillar-card">
					<span class="label-zh">{PILLAR_LABELS.zh[i]}</span>
					<span class="label">{PILLAR_LABELS.th[i]} / {PILLAR_LABELS.en[i]}</span>

					<div class="divider"></div>

					<span class="ganzhi" style:color={p.color}>{p.ganzhi}</span>

					{#if p.tenGod}
						<span class="ten-god">{p.tenGod.abbr} — {p.tenGod.categoryTh}</span>
					{/if}
					{#if i === 2}
						<span class="ten-god day-master-label">日主 Day Master</span>
					{/if}

					<div class="details">
						<div class="detail-row">
							<span class="stem-char" style:color={p.color}>{p.gan}</span>
							<span class="detail-text">
								<span class="th">{tp.ganTh}</span>
								<span class="en">{tp.ganEn}</span>
							</span>
							<span class="detail-label">天干:</span>
							<span class="detail-text elem" style:color={p.color}
								>{ELEMENTS[p.element]?.th} ({ELEMENTS[p.element]?.en})</span
							>
						</div>
						<div class="detail-row">
							<span class="branch-char">{p.zhi}</span>
							<span class="detail-text">
								<span class="th">{tp.zhiTh}</span>
								<span class="en">{tp.zhiEn}</span>
							</span>
							<span class="detail-label">地支:</span>
							<span
								class="detail-text elem"
								style:color={STEM_COLORS[BRANCH_ELEMENT[p.zhi] ?? '']}
								>{ELEMENTS[BRANCH_ELEMENT[p.zhi]]?.th} ({ELEMENTS[BRANCH_ELEMENT[p.zhi]]
									?.en})</span
							>
						</div>
						{#if p.hiddenTenGods.length > 0}
							<div class="detail-row">
								<span class="detail-label">藏干:</span>
								<span class="detail-text hidden-gods">
									{#each p.hiddenTenGods as tg}
										<span class="god-tag">{tg.abbr} {tg.categoryTh}</span>
									{/each}
								</span>
							</div>
						{/if}
						<div class="detail-row">
							<span class="detail-label">纳音:</span>
							<span class="detail-text">
								<span class="th">{tp.naYinTh}</span>
								<span class="en">{tp.naYinEn}</span>
							</span>
						</div>
					</div>
				</div>
			{/each}
		</div>
	{/if}
</div>

<style>
	.bazi-container {
		max-width: 900px;
		margin: 2rem auto;
		padding: 2rem;
		background: var(--bg-card);
		border: 1px solid var(--border-color);
		border-radius: var(--radius);
		box-shadow: var(--shadow);
	}

	h2 {
		margin-bottom: 1.5rem;
		text-align: center;
	}

	.input-group {
		display: flex;
		gap: 1rem;
		margin-bottom: 1rem;
	}

	.input-group label {
		flex: 1;
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
		font-size: 0.875rem;
		color: var(--text-muted);
	}

	.input-group input {
		padding: 0.5rem;
		border: 1px solid var(--border-color);
		border-radius: 6px;
		font-size: 1rem;
	}

	.error {
		color: #ef4444;
		margin-top: 1rem;
		text-align: center;
	}

	.summary {
		margin-top: 1.5rem;
		padding: 0.75rem 1rem;
		background: rgba(99, 102, 241, 0.05);
		border: 1px solid var(--border-color);
		border-radius: 8px;
		font-size: 0.875rem;
	}

	.summary p {
		margin: 0.25rem 0;
	}

	.day-master {
		font-size: 1.1rem;
		font-weight: 700;
	}

	.ten-god {
		font-size: 0.7rem;
		padding: 0.15rem 0.5rem;
		background: rgba(99, 102, 241, 0.1);
		border: 1px solid rgba(99, 102, 241, 0.2);
		border-radius: 4px;
		color: var(--text-main);
	}

	.day-master-label {
		background: rgba(239, 68, 68, 0.1);
		border-color: rgba(239, 68, 68, 0.2);
		font-weight: 600;
	}

	.god-tag {
		display: inline-block;
		font-size: 0.65rem;
		padding: 0.1rem 0.35rem;
		background: rgba(168, 85, 247, 0.1);
		border: 1px solid rgba(168, 85, 247, 0.2);
		border-radius: 3px;
		margin-right: 0.25rem;
		color: var(--text-muted);
	}

	.hidden-gods {
		display: flex;
		flex-wrap: wrap;
		gap: 0.2rem;
	}

	.pillars {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 1rem;
		margin-top: 1.5rem;
	}

	.pillar-card {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.25rem;
		padding: 1rem 0.75rem;
		background: rgba(255, 255, 255, 0.5);
		border: 1px solid var(--border-color);
		border-radius: 8px;
	}

	.label-zh {
		font-size: 0.875rem;
		font-weight: 600;
		color: var(--primary);
	}

	.label {
		font-size: 0.7rem;
		color: var(--text-muted);
	}

	.divider {
		width: 100%;
		height: 1px;
		background: var(--border-color);
		margin: 0.25rem 0;
	}

	.ganzhi {
		font-size: 2rem;
		font-weight: 700;
	}

	.details {
		width: 100%;
		margin-top: 0.5rem;
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}

	.detail-row {
		display: flex;
		align-items: center;
		gap: 0.35rem;
		font-size: 0.75rem;
	}

	.stem-char,
	.branch-char {
		font-size: 1.1rem;
		font-weight: 700;
		min-width: 1.25rem;
		text-align: center;
	}

	.detail-text {
		display: flex;
		flex-direction: column;
		line-height: 1.3;
	}

	.detail-text .th {
		font-size: 0.75rem;
		color: var(--text-main);
	}

	.detail-text .en {
		font-size: 0.65rem;
		color: var(--text-muted);
	}

	.detail-text.elem {
		font-size: 0.7rem;
		font-weight: 600;
		min-width: 3.5rem;
		text-align: right;
	}

	.detail-label {
		color: var(--text-muted);
		min-width: 3rem;
	}

	@media (max-width: 768px) {
		.pillars {
			grid-template-columns: repeat(2, 1fr);
		}
		.input-group {
			flex-direction: column;
		}
	}
</style>
