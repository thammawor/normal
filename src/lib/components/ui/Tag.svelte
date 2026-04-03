<script>
    let { label } = $props();
</script>

<span class="tag">
    #{label}
</span>

<style>
    .tag {
        display: inline-flex;
        padding: 0.25rem 0.75rem;
        background: var(--primary-soft);
        color: var(--primary);
        border-radius: 9999px;
        font-size: 0.8125rem;
        font-weight: 500;
        cursor: pointer;
        transition: var(--transition);
    }
    .tag:hover {
        filter: brightness(0.9);
    }
</style>