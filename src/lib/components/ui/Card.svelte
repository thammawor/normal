<script>
	let { header, children, footer } = $props();
</script>

<div class="card animate-fade-in">
	{#if header}
		<div class="card-header">
			{@render header()}
		</div>
	{/if}

	<div class="card-content">
		{@render children()}
	</div>

	{#if footer}
		<div class="card-footer mt-4">
			{@render footer()}
		</div>
	{/if}
</div>
