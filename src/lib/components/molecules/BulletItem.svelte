<script>
    let { label, description } = $props();
</script>

<div class="bullet-item">
    <span class="dot">•</span>
    <span class="label">{label}:</span>
    <span class="desc">{description}</span>
</div>

<style>
    .bullet-item {
        margin-bottom: 0.75rem;
        display: flex;
        gap: 0.5rem;
        align-items: flex-start;
    }
    .dot { color: var(--primary); font-weight: bold; }
    .label { font-weight: 700; color: var(--text-main); min-width: fit-content; }
    .desc { color: var(--text-muted); }
</style>