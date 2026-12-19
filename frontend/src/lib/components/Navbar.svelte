<script lang="ts">
  import { Navbar, NavBrand, NavHamburger, NavUl, NavLi } from 'flowbite-svelte';
  import { goto } from '$app/navigation';
  import { resolve } from '$app/paths';
  import { auth } from '#lib/auth.svelte.ts';
  import '../styles/NavbarFooter.css';

  async function handleLogout(e: MouseEvent) {
    e.preventDefault();
    try {
      await auth.logout();
    } catch {
      // tidak apa-apa: auth.logout() tetap mengosongkan user di frontend
    }
    await goto(resolve('/login'));
  }
</script>

<Navbar>
  <NavBrand href="/">
    <span class="navbar-brand">
      <img
        src="/images/claymorphism.webp"
        alt="K-Craft Logo"
        class="navbar-logo"
      />
      <span class="navbar-brand-name">K-Craft</span>
    </span>
  </NavBrand>
  
  <NavHamburger />
  <NavUl ulClass="gap-6">
    <NavLi href="/">Home</NavLi>
    <NavLi href="/color-studio">Color Studio</NavLi>
    <NavLi href="/design-library">Design Library</NavLi>
    <NavLi href="/my-creation">My Creation</NavLi>
    {#if auth.loaded}
      {#if auth.user}
        <NavLi href="/login" onclick={handleLogout}>Log Out</NavLi>
      {:else}
        <NavLi href="/login">Log In</NavLi>
      {/if}
    {/if}
  </NavUl>
</Navbar>
