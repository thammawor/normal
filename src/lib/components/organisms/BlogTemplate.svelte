<script>
	import Tag from './Tag.svelte';
	import SectionHeader from './SectionHeader.svelte';
	import BulletItem from './BulletItem.svelte';

	let tags = $state(['Psychology', 'SelfMastery', 'Mindset', 'Logic']);
</script>

<article class="mx-auto max-w-3xl py-10">
	<header class="mb-10 text-center">
		<h1 class="mb-4">Beyond the Stars: What Actually Shapes Your Reality? 🚀</h1>
		<div class="flex flex-wrap justify-center gap-2">
			{#each tags as tag}
				<Tag label={tag} />
			{/each}
		</div>
	</header>

	<p class="intro text-muted mb-12 text-lg italic">
		ในฐานะนักวิเคราะห์ชีวิต เราต้องกล้าที่จะมองข้าม "โชคชะตา" เพื่อไปดูว่าอะไรคือกลไกเบื้องหลัง...
	</p>

	<SectionHeader number="1" title="โครงสร้างทางจิตวิทยาและทัศนคติ" icon="🧠">
		<p class="mb-4">สิ่งที่มีผลต่อการตัดสินใจของคุณมากที่สุดไม่ใช่ดาวพฤหัสย้าย...</p>

		<BulletItem
			label="Self-Fulfilling Prophecy"
			description="หากคุณเชื่อว่า วันนี้ดวงซวย สมองของคุณจะคอยสอดส่องหาแต่เรื่องแย่ๆ"
		/>
		<BulletItem
			label="Subconscious Programming"
			description="ประสบการณ์ในวัยเด็กที่ฝังอยู่ในจิตใต้สำนึก คือสิ่งที่คอยควบคุมปฏิกิริยา"
		/>
	</SectionHeader>

	<SectionHeader number="2" title="สภาพแวดล้อมและสังคม" icon="🌍"></SectionHeader>
</article>
