<script lang="ts">
    import type { LayoutProps } from './$types';

    import './layout.css';
    import '#lib/styles/globals.css';

    import favicon from '#lib/assets/favicon.svg';
    import Navbar from '#lib/components/Navbar.svelte';
    import Footer from '#lib/components/Footer.svelte';

    let { children }: LayoutProps = $props();
</script>

<svelte:head>
    <link rel="icon" href={favicon} />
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