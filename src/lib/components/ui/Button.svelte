<script>
	let { children, type = 'button', variant = 'primary', onclick, ...rest } = $props();
</script>

<button {type} class="btn btn-{variant}" {onclick} {...rest}>
	{@render children()}
</button>
