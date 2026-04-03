<script>
    let { number, title, icon, children } = $props();
</script>

<section class="section-container animate-fade-in">
    <div class="header">
        <span class="number">{number}.</span>
        <h2>{title} {icon}</h2>
    </div>
    
    <div class="content">
        {@render children()}
    </div>
</section>

<style>
    .section-container { margin-bottom: 2.5rem; }
    .header {
        display: flex;
        align-items: baseline;
        gap: 0.5rem;
        margin-bottom: 1rem;
        border-bottom: 1px solid var(--border-color);
        padding-bottom: 0.5rem;
    }
    .number {
        font-size: 1.5rem;
        font-weight: 800;
        color: var(--primary);
    }
    .content {
        color: var(--text-main);
        line-height: 1.8;
    }
</style>