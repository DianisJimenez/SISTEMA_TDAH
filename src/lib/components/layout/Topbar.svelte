<script>
  import { createEventDispatcher } from 'svelte';

  // Nombre de la sección mostrada en el título de la izquierda, ej: 'INICIO'
  export let pageTitle = 'INICIO';

  // Breadcrumb como arreglo de strings, ej: ['Inicio', 'Dashboard']
  export let breadcrumb = ['Inicio'];

  // Datos del usuario (mismos nombres que en Angular: current_user)
  export let current_user = { nombre: '', apellidoP: '', apellidoM: '', rol: '' };

  const dispatch = createEventDispatcher();

  let searchValue = '';
  let userMenuOpen = false;
  let darkMode = false;

  function toggleDark() {
    darkMode = !darkMode;
    document.body.classList.toggle('dark', darkMode);
    dispatch('themechange', { darkMode });
  }

  function toggleUserMenu() {
    userMenuOpen = !userMenuOpen;
  }

  function onSearch() {
    dispatch('search', { term: searchValue });
  }
</script>

<header class="topbar">
  <div class="left">
    <h1 class="title">{pageTitle}</h1>
  </div>

  <div class="right">
    <button class="icon-btn" on:click={toggleDark} title="Cambiar tema">
      {#if darkMode}
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="4.5" stroke="currentColor" stroke-width="1.7"/>
          <path d="M12 2.5v2M12 19.5v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2.5 12h2M19.5 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
        </svg>
      {:else}
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
          <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
        </svg>
      {/if}
    </button>

    <span class="flag" title="Español (México)">
      <svg width="22" height="16" viewBox="0 0 24 16">
        <rect width="8" height="16" fill="#2b8a3e"/>
        <rect x="8" width="8" height="16" fill="#ffffff"/>
        <rect x="16" width="8" height="16" fill="#e03131"/>
        <circle cx="12" cy="8" r="2.1" fill="#7a4a20"/>
      </svg>
    </span>

    <div class="search">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <circle cx="11" cy="11" r="6.5" stroke="currentColor" stroke-width="1.7"/>
        <path d="M20 20l-3.8-3.8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
      </svg>
      <input
        type="text"
        placeholder="Buscar..."
        bind:value={searchValue}
        on:keydown={(e) => e.key === 'Enter' && onSearch()}
      />
    </div>

    <div class="user-menu">
      <button class="user-trigger" on:click={toggleUserMenu}>
        <span class="avatar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="8" r="3.6" stroke="currentColor" stroke-width="1.6"/>
            <path d="M5 19c0-3.3 3.1-5.5 7-5.5s7 2.2 7 5.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
          </svg>
        </span>
        <span class="user-name">Dr. {current_user.nombre}</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" class="chevron">
          <path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>

      {#if userMenuOpen}
        <div class="dropdown">
          <div class="dropdown-header">
            <strong>Dr. {current_user.nombre} {current_user.apellidoP} {current_user.apellidoM}</strong>
            <span>{current_user.rol}</span>
          </div>
          <button class="dropdown-item" on:click={() => dispatch('profile')}>Mi Perfil</button>
          <button class="dropdown-item danger" on:click={() => dispatch('logout')}>Cerrar Sesión</button>
        </div>
      {/if}
    </div>
  </div>
</header>

<div class="breadcrumb-bar">
  {#each breadcrumb as item, i}
    <span class="crumb {i === breadcrumb.length - 1 ? 'current' : ''}">{item}</span>
    {#if i < breadcrumb.length - 1}<span class="sep">/</span>{/if}
  {/each}
</div>

<style>
  .topbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 28px;
    background: linear-gradient(120deg, var(--primary), var(--accent-cyan));
    color: #fff;
  }

  .title {
    font-size: 0.95rem;
    letter-spacing: 1.5px;
    font-weight: 700;
    margin: 0;
    opacity: 0.95;
  }

  .right {
    display: flex;
    align-items: center;
    gap: 14px;
  }

  .icon-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 34px;
    height: 34px;
    border-radius: 50%;
    border: none;
    background: rgba(255,255,255,0.18);
    color: #fff;
    cursor: pointer;
    transition: background 0.15s ease;
  }
  .icon-btn:hover { background: rgba(255,255,255,0.3); }

  .flag {
    display: flex;
    align-items: center;
    border-radius: 4px;
    overflow: hidden;
    box-shadow: 0 0 0 1px rgba(255,255,255,0.4);
  }

  .search {
    display: flex;
    align-items: center;
    gap: 8px;
    background: rgba(255,255,255,0.95);
    border-radius: 999px;
    padding: 7px 14px;
    color: var(--ink-500);
  }

  .search input {
    border: none;
    outline: none;
    background: transparent;
    font-size: 0.85rem;
    width: 140px;
    color: var(--ink-900);
  }

  .user-menu {
    position: relative;
  }

  .user-trigger {
    display: flex;
    align-items: center;
    gap: 8px;
    border: none;
    background: rgba(255,255,255,0.18);
    color: #fff;
    padding: 6px 12px;
    border-radius: 999px;
    cursor: pointer;
    transition: background 0.15s ease;
  }
  .user-trigger:hover { background: rgba(255,255,255,0.3); }

  .avatar {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 26px;
    height: 26px;
    border-radius: 50%;
    background: rgba(255,255,255,0.3);
  }

  .user-name {
    font-size: 0.88rem;
    font-weight: 600;
  }

  .chevron {
    opacity: 0.85;
  }

  .dropdown {
    position: absolute;
    right: 0;
    top: calc(100% + 10px);
    background: var(--surface);
    color: var(--ink-900);
    border-radius: var(--radius-md);
    box-shadow: var(--shadow-card);
    width: 220px;
    overflow: hidden;
    z-index: 20;
  }

  .dropdown-header {
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 14px 16px;
    background: var(--surface-muted);
    font-size: 0.85rem;
  }

  .dropdown-header span {
    color: var(--ink-500);
    font-size: 0.78rem;
  }

  .dropdown-item {
    display: block;
    width: 100%;
    text-align: left;
    border: none;
    background: transparent;
    padding: 11px 16px;
    font-size: 0.85rem;
    cursor: pointer;
    color: var(--ink-700);
  }
  .dropdown-item:hover { background: var(--surface-muted); }
  .dropdown-item.danger { color: var(--accent-red); }

  .breadcrumb-bar {
    background: var(--surface);
    padding: 14px 28px;
    font-size: 0.85rem;
    color: var(--ink-500);
    border-bottom: 1px solid var(--border-soft);
  }

  .crumb.current {
    color: var(--primary);
    font-weight: 600;
  }

  .sep {
    margin: 0 6px;
    color: var(--ink-300);
  }
</style>