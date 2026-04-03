<script lang="ts">
	import { Solar } from 'lunar-javascript';
	import {
		STEM_COLORS,
		ELEMENT_CHAR,
		BRANCH_ELEMENT,
		ELEMENTS,
		BRANCHES
	} from '$lib/bazi-translations';
	import {
		getStemTenGod,
		getBranchHiddenTenGods,
		TEN_GODS,
		type TenGodInfo
	} from '$lib/bazi-ten-gods';

	interface PillarGods {
		position: string;
		stem: string;
		branch: string;
		stemGod: TenGodInfo | null;
		hiddenGods: TenGodInfo[];
		stemElement: string;
		branchElement: string;
	}

	interface GodCount {
		key: string;
		god: TenGodInfo;
		count: number;
		percentage: number;
	}

	let birthDate = $state('');
	let birthTime = $state('');

	$inspect(birthDate, birthTime);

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

	let pillarsGods = $derived<PillarGods[]>(
		isValidDate && parsedDate
			? computePillarsGods(parsedDate.y, parsedDate.m, parsedDate.d, parsedDate.h, parsedDate.min)
			: []
	);

	let dayMaster = $derived(
		isValidDate && parsedDate
			? (() => {
				const lunar = Solar.fromYmdHms(parsedDate.y, parsedDate.m, parsedDate.d, parsedDate.h, parsedDate.min, 0).getLunar();
				return lunar.getDayGan();
			})()
			: ''
	);

	let godCounts = $derived<GodCount[]>(
		pillarsGods.length > 0 ? computeGodCounts(pillarsGods) : []
	);

	function computePillarsGods(y: number, m: number, d: number, h: number, min: number): PillarGods[] {
		const solar = Solar.fromYmdHms(y, m, d, h, min, 0);
		const lunar = solar.getLunar();

		const dayGan = lunar.getDayGan();

		const buildPillar = (
			gan: string,
			zhi: string,
			pos: string
		): PillarGods => ({
			position: pos,
			stem: gan,
			branch: zhi,
			stemGod: pos === 'วัน' ? null : getStemTenGod(dayGan, gan),
			hiddenGods: getBranchHiddenTenGods(dayGan, zhi),
			stemElement: ELEMENT_CHAR[gan] || '',
			branchElement: BRANCH_ELEMENT[zhi] || ''
		});

		return [
			buildPillar(lunar.getYearGan(), lunar.getYearZhi(), 'ปี'),
			buildPillar(lunar.getMonthGan(), lunar.getMonthZhi(), 'เดือน'),
			buildPillar(lunar.getDayGan(), lunar.getDayZhi(), 'วัน'),
			buildPillar(lunar.getTimeGan(), lunar.getTimeZhi(), 'ชั่วโมง')
		];
	}

	function computeGodCounts(pillars: PillarGods[]): GodCount[] {
		const countMap = new Map<string, number>();
		let total = 0;

		for (const p of pillars) {
			// Stem god
			if (p.stemGod) {
				const key = p.stemGod.abbr;
				countMap.set(key, (countMap.get(key) ?? 0) + 1);
				total++;
			}
			// Hidden gods
			for (const hg of p.hiddenGods) {
				const key = hg.abbr;
				countMap.set(key, (countMap.get(key) ?? 0) + 1);
				total++;
			}
		}

		return [...countMap.entries()]
			.map(([key, count]) => ({
				key,
				god: TEN_GODS[key],
				count,
				percentage: total > 0 ? Math.round((count / total) * 100) : 0
			}))
			.sort((a, b) => b.count - a.count);
	}

	const CATEGORY_COLORS: Record<string, string> = {
		'比的': '#6366f1',
		'印枭': '#22c55e',
		'食伤': '#f59e0b',
		'财才': '#eab308',
		'官杀': '#ef4444'
	};

	const POSITION_LABELS: Record<string, string> = {
		'ปี': 'Year — บรรพบุรุษ, วัยเด็ก',
		'เดือน': 'Month — พ่อแม่, อาชีพ, วัยรุ่น',
		'วัน': 'Day — ตัวเอง, คู่ชีวิต, วัยกลางคน',
		'ชั่วโมง': 'Hour — ลูกน้อง, ความสำเร็จ, วัยชรา'
	};
</script>

<div class="tengods-container">
	<h2>十神 — Ten Gods Analysis</h2>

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

	{#if pillarsGods.length > 0}
		<div class="day-master-badge">
			Day Master (日主):
			<span class="dm-char" style:color={STEM_COLORS[dayMaster] ?? '#000'}>{dayMaster}</span>
		</div>

		<!-- Pillars Grid -->
		<div class="pillars-grid">
			{#each pillarsGods as pillar}
				<div class="pillar-god-card">
					<span class="pos-label">{pillar.position}</span>
					<span class="pos-desc">{POSITION_LABELS[pillar.position]}</span>

					<div class="divider"></div>

					<div class="stem-row">
						<span class="stem-char" style:color={STEM_COLORS[pillar.stem] ?? '#000'}>{pillar.stem}</span>
						<span class="element-badge" style:color={STEM_COLORS[pillar.stem] ?? '#000'}>
							{ELEMENTS[pillar.stemElement]?.th}
						</span>
						{#if pillar.stemGod}
							<span class="god-badge" style:background={CATEGORY_COLORS[pillar.stemGod.category] + '20'} style:border-color={CATEGORY_COLORS[pillar.stemGod.category] + '40'} style:color={CATEGORY_COLORS[pillar.stemGod.category]}>
								{pillar.stemGod.abbr} {pillar.stemGod.categoryTh}
							</span>
						{:else}
							<span class="god-badge dm">日主</span>
						{/if}
					</div>

					<div class="branch-row">
						<span class="branch-char">{pillar.branch}</span>
						<span class="element-badge" style:color={STEM_COLORS[pillar.branchElement] ?? '#000'}>
							{ELEMENTS[pillar.branchElement]?.th}
						</span>
						<span class="branch-label">({BRANCHES[pillar.branch]?.th})</span>
					</div>

					{#if pillar.hiddenGods.length > 0}
						<div class="hidden-row">
							<span class="hidden-label">藏干:</span>
							{#each pillar.hiddenGods as hg}
								<span class="god-badge" style:background={CATEGORY_COLORS[hg.category] + '20'} style:border-color={CATEGORY_COLORS[hg.category] + '40'} style:color={CATEGORY_COLORS[hg.category]}>
									{hg.abbr}
								</span>
							{/each}
						</div>
					{/if}
				</div>
			{/each}
		</div>

		<!-- Ten Gods Strength Chart -->
		{#if godCounts.length > 0}
			<div class="strength-section">
				<h3>十神 Strength — จำนวน十神ในดวงชะตา</h3>
				<div class="god-bars">
					{#each godCounts as gc}
						<div class="god-bar-row">
							<div class="god-bar-info">
								<span class="god-bar-abbr" style:color={CATEGORY_COLORS[gc.god.category] ?? '#000'}>{gc.god.abbr}</span>
								<span class="god-bar-name">{gc.god.categoryTh}</span>
								<span class="god-bar-full">{gc.god.th.split('—')[0]}</span>
							</div>
							<div class="god-bar-track">
								<div class="god-bar-fill" style:width={gc.percentage + '%'} style:background={CATEGORY_COLORS[gc.god.category] ?? '#000'}></div>
							</div>
							<span class="god-bar-count">{gc.count} ({gc.percentage}%)</span>
						</div>
					{/each}
				</div>
			</div>
		{/if}
	{/if}
</div>

<style>
	.tengods-container {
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

	h3 {
		margin-bottom: 1rem;
		font-size: 1.1rem;
		color: var(--text-muted);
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

	.day-master-badge {
		text-align: center;
		font-size: 0.875rem;
		color: var(--text-muted);
		margin-bottom: 1rem;
	}

	.dm-char {
		font-size: 1.5rem;
		font-weight: 700;
	}

	.pillars-grid {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 1rem;
		margin-bottom: 2rem;
	}

	.pillar-god-card {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.25rem;
		padding: 1rem 0.5rem;
		background: rgba(255, 255, 255, 0.5);
		border: 1px solid var(--border-color);
		border-radius: 8px;
	}

	.pos-label {
		font-size: 0.875rem;
		font-weight: 600;
		color: var(--primary);
	}

	.pos-desc {
		font-size: 0.6rem;
		color: var(--text-muted);
		text-align: center;
	}

	.divider {
		width: 100%;
		height: 1px;
		background: var(--border-color);
		margin: 0.25rem 0;
	}

	.stem-row,
	.branch-row {
		display: flex;
		align-items: center;
		gap: 0.35rem;
	}

	.stem-char,
	.branch-char {
		font-size: 1.5rem;
		font-weight: 700;
	}

	.element-badge {
		font-size: 0.7rem;
		font-weight: 600;
	}

	.branch-label {
		font-size: 0.65rem;
		color: var(--text-muted);
	}

	.god-badge {
		font-size: 0.65rem;
		padding: 0.1rem 0.4rem;
		border: 1px solid;
		border-radius: 3px;
		white-space: nowrap;
	}

	.god-badge.dm {
		background: rgba(239, 68, 68, 0.1);
		border-color: rgba(239, 68, 68, 0.3);
		color: #ef4444;
	}

	.hidden-row {
		display: flex;
		align-items: center;
		gap: 0.35rem;
		flex-wrap: wrap;
		justify-content: center;
	}

	.hidden-label {
		font-size: 0.65rem;
		color: var(--text-muted);
	}

	.strength-section {
		border-top: 1px solid var(--border-color);
		padding-top: 1.5rem;
	}

	.god-bars {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.god-bar-row {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.god-bar-info {
		display: flex;
		align-items: center;
		gap: 0.4rem;
		min-width: 12rem;
	}

	.god-bar-abbr {
		font-size: 1.1rem;
		font-weight: 700;
		min-width: 1.5rem;
		text-align: center;
	}

	.god-bar-name {
		font-size: 0.75rem;
		color: var(--text-muted);
	}

	.god-bar-full {
		font-size: 0.6rem;
		color: var(--text-muted);
	}

	.god-bar-track {
		flex: 1;
		height: 1.25rem;
		background: rgba(0, 0, 0, 0.05);
		border-radius: 4px;
		overflow: hidden;
	}

	.god-bar-fill {
		height: 100%;
		border-radius: 4px;
		transition: width 0.3s ease;
	}

	.god-bar-count {
		font-size: 0.75rem;
		font-weight: 600;
		color: var(--text-main);
		min-width: 4rem;
		text-align: right;
	}

	@media (max-width: 768px) {
		.pillars-grid {
			grid-template-columns: repeat(2, 1fr);
		}
		.input-group {
			flex-direction: column;
		}
		.god-bar-info {
			min-width: 8rem;
		}
	}
</style>
