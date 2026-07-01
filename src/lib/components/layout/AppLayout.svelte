<script>
  import Sidebar from './Sidebar.svelte';
  import Topbar from './Topbar.svelte';
  import { createEventDispatcher } from 'svelte';

  export let activePage = 'inicio';
  export let pageTitle = 'INICIO';
  export let breadcrumb = ['Inicio'];
  export let current_user = { nombre: '', apellidoP: '', apellidoM: '', rol: '' };

  const dispatch = createEventDispatcher();
</script>

<div class="shell">
  <Sidebar
    {activePage}
    on:navigate={(e) => dispatch('navigate', e.detail)}
    on:logout={() => dispatch('logout')}
  />

  <div class="main">
    <Topbar
      {pageTitle}
      {breadcrumb}
      {current_user}
      on:logout={() => dispatch('logout')}
      on:profile={() => dispatch('profile')}
      on:search={(e) => dispatch('search', e.detail)}
    />

    <div class="content">
      <slot />
    </div>
  </div>
</div>

<style>
  .shell {
    display: flex;
    min-height: 100vh;
    background: var(--bg-app);
  }

  .main {
    flex: 1;
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  .content {
    padding: 24px 28px 40px;
    flex: 1;
  }
</style>