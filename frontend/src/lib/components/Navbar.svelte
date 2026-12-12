<script lang="ts">
  import { Navbar, NavBrand, NavHamburger, NavUl, NavLi } from 'flowbite-svelte';
  import '../styles/NavbarFooter.css';
</script>

<Navbar>
  <!-- <NavBrand href="/"> -->
    <!-- <img src="/images/flowbite-svelte-icon-logo.svg" class="me-3 h-6 sm:h-9" alt="Flowbite Logo" /> -->
    <!-- <span class="self-center text-xl font-semibold whitespace-nowrap dark:text-white">Flowbite</span> -->
  <!-- </NavBrand> -->

  <NavBrand href="/">
    <span class="navbar-logo">☁️ K-Craft</span>
  </NavBrand>
  
  <NavHamburger />
  <NavUl>
    <NavLi href="/">Home</NavLi>
    <NavLi href="/color-studio">Color Studio</NavLi>
    <NavLi href="/design-library">Design Library</NavLi>
    <NavLi href="/my-creation">My Creation</NavLi>
  </NavUl>
</Navbar>
