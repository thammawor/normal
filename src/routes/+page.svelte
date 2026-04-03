<script>
	// นำเข้าจากที่แยกไฟล์ไว้
	import Tag from '$lib/components/ui/Tag.svelte';
	import SectionHeader from '$lib/components/molecules/SectionHeader.svelte';
	import BulletItem from '$lib/components/molecules/BulletItem.svelte';

	let topics = $state(['Psychology', 'Mindset']);
</script>

<SectionHeader number="1" title="Psychology" icon="🧠">
	<BulletItem label="Mindset" description="ทัศนคติคือทุกอย่าง" />
</SectionHeader>
