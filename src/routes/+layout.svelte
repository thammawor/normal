<script>
	import './layout.css'; // สมมติว่าไฟล์ CSS ที่ส่งมาถูกเก็บไว้ที่นี่
	let { children } = $props();

	// ตัวอย่างการใช้ $state สำหรับจัดการ Mobile Sidebar (ถ้าต้องการขยายผลในอนาคต)
	let isSidebarOpen = $state(false);
</script>

<div class="app-layout">
	<aside class="sidebar">
		<div class="brand">
			<h3 class="text-primary font-bold">SvelteKit 5</h3>
		</div>

		<nav class="mt-8 flex flex-col gap-2">
			<a href="/" class="btn justify-start">Dashboard</a>
			<a href="/settings" class="btn justify-start">Settings</a>
		</nav>

		<div class="mt-auto border-t border-[var(--border-color)] pt-4">
			<div class="badge">v5.0.0-next</div>
		</div>
	</aside>

	<main class="content-area animate-fade-in">
		<header class="mb-8 flex items-center justify-between">
			<div>
				<h1>Dashboard</h1>
				<p class="text-muted">Welcome back to your workspace.</p>
			</div>

			<div class="flex gap-4">
				<button class="btn btn-primary">Create New</button>
			</div>
		</header>

		{@render children()}
	</main>
</div>

<style>
	/* เพิ่มเติมเฉพาะจุดที่ Tailwind อาจจะไม่ได้คุม */
	:global(body) {
		margin: 0;
		transition: background-color 0.3s ease;
	}
</style>
