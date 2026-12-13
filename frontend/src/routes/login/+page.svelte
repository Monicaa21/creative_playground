<script lang="ts">
    import { goto } from '$app/navigation';
    import { resolve } from '$app/paths';
    import { auth } from '#lib/auth.svelte.ts';

    let email = $state('');
    let password = $state('');
    let remember = $state(true);
    let error = $state('');
    let loading = $state(false);

    async function submit(e: SubmitEvent) {
      e.preventDefault();
      error = '';
      loading = true;
      try {
        await auth.login(email, password, remember);
        await goto(resolve('/my-creation'));
      } catch (err) {
        error = err instanceof Error ? err.message : 'Gagal login';
      } finally {
        loading = false;
      }
    }
</script>

<form class="lg clay w-[calc(100%-2rem)] mx-auto mb-8 mt-4" onsubmit={submit}>
  <div class="lg-logo clay clay-circle clay-accent">🐣</div>

  <div class="lg-head">
    <h2>Welcome back!</h2>
    <p class="muted">Log in to acess all features on k-craft</p>
  </div>

  <label class="lg-field">
    <span>Email</span>
    <input class="clay clay-inset clay-input" type="email" placeholder="Ex: monica@gmail.com"  bind:value={email} required />
  </label>

  <label class="lg-field">
    <span>Password</span>
    <input class="clay clay-inset clay-input" type="password" placeholder="••••••••" bind:value={password} required />
  </label>

  <div class="lg-row">
    <label class="lg-remember">
      <input class="clay clay-inset clay-toggle" type="checkbox" bind:checked={remember} />
      <span>Remember me</span>
    </label>
    <span class="lg-link">Forgot password?</span>
  </div>

  {#if error}<p class="lg-error">{error}</p>{/if}

  <button type="submit" class="clay clay-btn clay-primary" disabled={loading}>
    {loading ? 'Loading...' : 'Log In'}
  </button>

  <div class="lg-divider"><span>or</span></div>

  <div class="lg-social">
    <button type="button" class="clay clay-sm clay-btn">Google</button>
    <button type="button" class="clay clay-sm clay-btn">GitHub</button>
  </div>

  <div class="lg-end">
    <p class="muted">Don't have an account? </p>
    <a class="a-regist" href={resolve('/register')}>Click Here!</a>
  </div>
</form>

<style>
  .lg {
    display: grid;
    gap: 1.1rem;
    max-width: 24rem;
    padding: 2rem;
  }

  .lg-logo {
    width: 4.2rem;
    height: 4.2rem;
    display: grid;
    place-items: center;
    font-size: 1.8rem;
    justify-self: center;
  }
  
  .lg-head {
    display: grid;
    gap: 0.3rem;
    text-align: center;
  }
  
  .lg-field {
    display: grid;
    gap: 0.45rem;
    font-size: 0.9rem;
    font-weight: 500;
  }
  
  .lg-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    font-size: 0.85rem;
  }
  
  .lg-remember {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    cursor: pointer;
  }
  
  .lg-link {
    color: var(--c-primary);
    font-weight: 500;
  }
  
  .lg-divider {
    display: flex;
    align-items: center;
    gap: 0.8rem;
    font-size: 0.8rem;
    opacity: 0.6;
  }
  
  .lg-divider::before, .lg-divider::after {
    content: '';
    flex: 1;
    height: 2px;
    border-radius: 2px;
    background: currentColor;
    opacity: 0.25;
  }
  
  .lg-social {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
  }

  .lg-end {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.3rem;
    text-align: center;
  }
</style>
