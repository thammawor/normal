<script>
    let { 
        value = $bindable(), 
        label, 
        placeholder, 
        type = 'text',
        ...rest
    } = $props();
</script>

<div class="form-group">
    {#if label}
        <label for={rest.id}>{label}</label>
    {/if}
    <input 
        {type}
        {placeholder}
        bind:value={value}
        {...rest}
    />
</div>