# Project Context: normal

## Project Overview

This is a **Svelte 5 + SvelteKit** web application, scaffolded using [`sv`](https://github.com/sveltejs/cli). It is configured as a minimal TypeScript project with **Tailwind CSS v4**, **ESLint**, **Prettier**, **mdsvex** (Markdown + Svelte), and deployed via **Vercel adapter**.

The project includes a Bazi (八字 / Four Pillars of Destiny) calculator using `lunar-javascript` with translations (TH/EN), Ten Gods (十神) analysis, and Western zodiac lookup.

---

## Tech Stack

| Category        | Technology                                      |
|-----------------|-------------------------------------------------|
| Framework       | Svelte 5 (runes mode) + SvelteKit               |
| Language        | TypeScript                                      |
| Styling         | Tailwind CSS v4 + custom CSS variables          |
| Build Tool      | Vite 7                                          |
| Deployment      | Vercel (`@sveltejs/adapter-vercel`)             |
| Markdown        | mdsvex (`.md` / `.svx` → Svelte components)     |
| Linting         | ESLint 10 + typescript-eslint + eslint-plugin-svelte |
| Formatting      | Prettier 3 + prettier-plugin-svelte + prettier-plugin-tailwindcss |

---

## Project Structure

```
src/
├── lib/
│   ├── assets/              # Static assets (e.g., favicon.svg)
│   ├── components/          # Reusable Svelte components
│   │   ├── Bazi.svelte      # Bazi calculator (Ten Gods, elements, translations)
│   │   ├── Navbar.svelte
│   │   └── SideMenu.svelte
│   ├── bazi-translations.ts # TH/EN translations for stems, branches, NaYin, elements
│   ├── bazi-ten-gods.ts     # Ten Gods (十神) logic, hidden stems, element relationships
│   ├── lunar-javascript.d.ts # Type declarations for lunar-javascript
│   └── index.ts             # Barrel export file ($lib alias)
├── routes/
│   ├── +layout.svelte       # Root layout (wraps all pages)
│   ├── +page.svelte         # Home page
│   └── layout.css           # Global styles + CSS variables
├── app.d.ts                 # TypeScript declarations (App namespace)
└── app.html                 # HTML shell template
```

### Key Configuration Files

| File                | Purpose                                        |
|---------------------|------------------------------------------------|
| `svelte.config.js`  | SvelteKit config, mdsvex preprocess, Vercel adapter, runes mode |
| `vite.config.ts`    | Vite plugins (Tailwind CSS + SvelteKit)        |
| `tsconfig.json`     | TypeScript config (extends `.svelte-kit/tsconfig.json`), strict mode, bundler module resolution |
| `eslint.config.js`  | Flat config: JS, TS, Svelte, Prettier compatibility |
| `.prettierrc`       | Tabs, single quotes, 100 char print width, Tailwind plugin |

---

## Commands

| Command                | Description                           |
|------------------------|---------------------------------------|
| `npm run dev`          | Start dev server (add `-- --open` to auto-open browser) |
| `npm run build`        | Production build                      |
| `npm run preview`      | Preview production build locally      |
| `npm run check`        | Type-check with `svelte-check`        |
| `npm run check:watch`  | Type-check in watch mode              |
| `npm run lint`         | Run Prettier check + ESLint           |
| `npm run format`       | Auto-format all files with Prettier   |
| `npm run prepare`      | Sync SvelteKit (runs on install)      |

---

## Development Conventions

### Svelte 5 Runes — Complete Guide

#### `$state`
- Only use `$state` for variables that trigger updates in `$effect`, `$derived`, or template expressions. Use normal variables for everything else.
- Arrays and plain objects become **deeply reactive proxies** — mutations (`.push()`, `obj.prop = x`) trigger UI updates.
- **`$state.raw`** — for large objects/arrays that are only **reassigned** (e.g., API responses). No proxy overhead.
- **`$state.snapshot()`** — converts reactive proxy to plain JS object (for `console.log`, `structuredClone`, external APIs).
- Destructuring `$state` loses reactivity — use getter functions or keep the object reference.
- **Anti-pattern:** Using `$state` for non-reactive data, deeply reactive `$state({...})` for large reassign-only objects.

```ts
let count = $state(0);                  // primitive
let todos = $state([{ done: false }]);  // deeply reactive — todos[0].done = true triggers update
let apiData = $state.raw(largeResponse); // only reassignment triggers
```

#### `$derived`
- Use `$derived` to compute state **instead of `$effect`**. Expressions must be side-effect-free.
- Use `$derived.by(() => { ... })` for complex logic or multi-statement.
- **Lazy evaluation** — only recalculates when read.
- **Referential equality check** — skips downstream updates if value hasn't changed.
- Derived values are writable — ideal for optimistic UI patterns.
- Returned objects/arrays are **not** deeply reactive (nest `$state` inside `$derived.by` if needed).
- **Anti-pattern:** Using `$effect` to compute values, or passing a function directly into `$derived()`.

```ts
let { type } = $props();
let color = $derived(type === 'danger' ? 'red' : 'green');  // ✅ reactive
// let color = type === 'danger' ? 'red' : 'green';          // ❌ breaks on prop update
let total = $derived.by(() => { let t = 0; for (const n of numbers) t += n; return t; });
```

#### `$effect`
- Treat as an **escape hatch** — avoid when possible. **Never update state inside effects.**
- Effects do not run on the server.
- Alternatives: `{@attach ...}` for external libs, event handlers for UI interaction, `$inspect` for debugging, `createSubscriber` for external observation.
- **Anti-pattern:** Updating state inside effects, using `$effect`/`onMount` for simple event listeners, wrapping in `if (browser) {...}`.

```ts
// ✅ Good: external library integration
$effect(() => {
  const observer = new IntersectionObserver(callback);
  observer.observe(element);
  return () => observer.disconnect(); // cleanup
});

// ❌ Bad: updating state inside effect
$effect(() => { doubled = count * 2; }); // use $derived instead
```

#### `$props`
- Destructure with `let { prop } = $props();`.
- Treat props as **mutable**. Always use `$derived` for values that depend on props.
- Use `withDefaults` for default values: `let { count = 0 } = $props();`.
- **Anti-pattern:** Assigning prop-dependent values directly without `$derived`.

```ts
let { items = [], title } = $props();
let itemCount = $derived(items.length);  // ✅ reactive
```

#### `$bindable`
- Enables two-way binding from parent: `let { value } = $bindable();`.
- Parent uses `bind:value={parentValue}`.
- Use sparingly — prefer explicit event handlers for clarity.

#### `$inspect` / `$inspect.trace`
- Debug reactivity: `$inspect(someState)` logs changes to console.
- `$inspect.trace(label)` inside `$effect` or `$derived.by` shows dependency graph.
- Remove in production code.

```ts
$effect(() => {
  $inspect.trace('myEffect');
  console.log('count changed to', count);
});
```

#### Snippets
- Define reusable markup: `{#snippet name(args)}...{/snippet}`.
- Render with: `{@render name(args)}`.
- Top-level snippets can be referenced inside `<script>`.
- Stateless snippets in `<script module>` for export.
- Replaces legacy `<slot>`, `$$slots`, `<svelte:fragment>`.

```svelte
{#snippet greeting(name)}<p>hello {name}!</p>{/snippet}
{@render greeting('world')}
```

#### Each Blocks
- Always use **keyed** `each`: `{#each items as item (item.id)}`.
- **Anti-pattern:** Using array index as key, destructuring items when mutation is needed.

#### Event Handlers
- Use `on*` attributes: `onclick={handler}`, `onsubmit={(e) => {...}}`.
- Shorthand `{onclick}` and spread `{...props}` supported.
- Global listeners: `<svelte:window onkeydown={handleKey} />`.
- **Anti-pattern:** Using `onMount` or `$effect` to attach event listeners, legacy `on:click`.

#### Context
- Prefer `context` over shared module state to scope data and prevent cross-user leakage during SSR.
- Use `createContext` for type safety instead of `setContext`/`getContext`.
- **Anti-pattern:** Declaring state in shared JS modules.

#### Styling
- **Scoped CSS** by default in `<style>`.
- Prefer **CSS custom properties** for parent-to-child style control.
- Use `style:` directive: `<div style:--columns={columns}>`.
- Use `:global` only as a fallback for third-party components.
- Pass JS variables to CSS via `style:` directive.

### Legacy API Mappings (avoid these)

| Legacy (❌)                   | Modern (✅)                          |
|-------------------------------|--------------------------------------|
| Implicit reactivity (`let x = 0`) | `$state`                        |
| `$:` statements               | `$derived` / `$effect` (last resort) |
| `export let`, `$$props`       | `$props()`                           |
| `on:click={...}`              | `onclick={...}`                      |
| `<slot>`, `$$slots`           | `{#snippet}`, `{@render}`            |
| `<svelte:component this={}>`  | `<DynamicComponent>`                 |
| `<svelte:self>`               | `import Self from './This.svelte'`   |
| Stores (cross-component)      | Classes with `$state` fields         |
| `use:action`                  | `{@attach ...}`                      |
| `class:` directive            | `clsx`-style arrays/objects          |
| `onMount` for listeners       | `<svelte:window>` / `on*` attributes |

### Aliases
- `$lib` → `src/lib/`
- `$lib/*` → `src/lib/*`
- SvelteKit route aliases (`$app/...`) are auto-generated

### TypeScript
- **Strict mode** enabled
- `moduleResolution: "bundler"`
- `rewriteRelativeImportExtensions: true` (Svelte 5 feature — `.svelte` extensions handled automatically)

### mdsvex
- `.md` and `.svx` files are treated as Svelte components
- Can embed Svelte syntax directly in Markdown files

---

## Layout Architecture

The root layout (`+layout.svelte`) wraps all pages with this structure:

```
<div class="layout">
  <Navbar />
  <SideMenu />
  <main>
    {@render children()}
  </main>
</div>
```

The layout CSS defines a design system with custom properties (CSS variables) for colors, borders, shadows, and a card component class (`.card`).

---

## Bazi Component Architecture

### Files
| File | Purpose |
|------|---------|
| `Bazi.svelte` | Main component — date input, calculation, display |
| `bazi-translations.ts` | TH/EN translations for stems, branches, NaYin, elements, Western zodiac |
| `bazi-ten-gods.ts` | Ten Gods logic: element relationships, hidden stems, polarity detection |

### Ten Gods (十神)
| Type | TH | EN |
|------|-----|-----|
| 比 (Friend) | เพื่อนร่วม | Peers, equals |
| 劫 (Rob Wealth) | คู่แข่ง | Competitors |
| 正印 (Direct Resource) | แม่, การศึกษา | Mother, education |
| 偏印 (Indirect Resource) | ความรู้พิเศษ | Unconventional knowledge |
| 食神 (Eating God) | พรสวรรค์ | Talent, creativity |
| 伤官 (Hurting Officer) | กบฏ, ฉลาด | Rebellion, brilliance |
| 正财 (Direct Wealth) | รายได้มั่นคง | Stable income |
| 偏财 (Indirect Wealth) | ลาภลอย | Windfall, business |
| 正官 (Direct Officer) | ผู้บังคับบัญชา | Boss, discipline |
| 七杀 (Seven Killings) | อำนาจรุนแรง | Aggressive power |

---

## Notes

- The project is set up for **Vercel** deployment via `@sveltejs/adapter-vercel`
- The `npm run prepare` script handles `svelte-kit sync` automatically on `npm install`
- ESLint's `no-undef` rule is disabled (recommended for TypeScript projects)
- `.npmrc` and `.prettierignore` exist — check those for registry and formatting exclusions
- Always use `$derived` for computed values — never `$effect`
- Use `$state.raw` for large read-only datasets
- Use `$inspect` for debugging reactivity issues
