<script lang="ts">
    import { onMount } from 'svelte';
    import { auth } from '#lib/auth.svelte.ts';
    import type { LayoutProps } from './$types';

    import './layout.css';
    import '#lib/styles/globals.css';

    import Navbar from '#lib/components/Navbar.svelte';
    import Footer from '#lib/components/Footer.svelte';

    let { children }: LayoutProps = $props();
    onMount(() => auth.load());
</script>

<svelte:head>
    <link rel="icon" 
        href="/images/claymorphism.webp"
        type="image/webp"
    />
</svelte:head>

<div class="app-container">
    <Navbar />

    <main class="main-content">
        {@render children()}
    </main>

    <Footer />
</div>

<style>
    .app-container {
        min-height: 100vh;
        min-height: 100dvh;
        display: flex;
        flex-direction: column;
    }

    .main-content {
        flex: 1;
    }
</style>