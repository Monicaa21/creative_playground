<script lang="ts">
  import type { Component as SvelteComponent } from 'svelte';
  import type { ThemeColors } from '../../types';
  import { themeVars } from './theme';
  import '../../styles/design-library.css';

  // `Component: Tpl` = ganti nama supaya bisa dipakai sebagai tag <Tpl />
  let { Component: Tpl, colors }: { Component: SvelteComponent; colors: ThemeColors } = $props();
</script>

<!-- Semua warna di bawah elemen ini otomatis mengikuti variable --c-* -->
<div class="tpl" style={themeVars(colors)}>
  <Tpl />
</div>
