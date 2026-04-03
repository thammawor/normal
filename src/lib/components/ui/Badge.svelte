<script>
    let { children, color = 'var(--primary)' } = $props();
</script>

<span class="badge" style:color style:background-color="var(--primary-soft)">
    {@render children()}
</span>