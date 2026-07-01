<script>
  import { createEventDispatcher } from 'svelte';

  // "data" con los mismos campos que en Angular: idUsuario, urlImg, nombre, apellidoP, apellidoM, fechaRegistro
  export let data = [];

  const dispatch = createEventDispatcher();

  function openProfile(d) {
    dispatch('openprofile', { idUsuario: d.idUsuario });
  }

  function goFullList() {
    dispatch('viewall');
  }
</script>

<div class="recent-card">
  <div class="recent-header">
    <h4>Pacientes Añadidos Recientemente</h4>
  </div>

  <div class="recent-list">
    {#each data as d (d.idUsuario)}
      <button class="patient-row" on:click={() => openProfile(d)}>
        <span class="avatar">
          {#if d.urlImg}
            <img src={d.urlImg} alt={d.nombre} />
          {:else}
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="8" r="3.6" stroke="currentColor" stroke-width="1.6"/>
              <path d="M5 19c0-3.3 3.1-5.5 7-5.5s7 2.2 7 5.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
            </svg>
          {/if}
        </span>
        <span class="patient-info">
          <strong>{d.nombre} {d.apellidoP} {d.apellidoM}</strong>
          <small>{d.fechaRegistro}</small>
        </span>
        <span class="chevron">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M9 6l6 6-6 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </span>
      </button>
    {/each}

    {#if data.length === 0}
      <p class="empty">Aún no hay pacientes registrados.</p>
    {/if}
  </div>

  <div class="recent-footer">
    <button class="full-list-btn" on:click={goFullList}>Lista Completa de Pacientes</button>
  </div>
</div>

<style>
  .recent-card {
    background: var(--surface);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-card);
    overflow: hidden;
    height: 100%;
    display: flex;
    flex-direction: column;
  }

  .recent-header {
    padding: 18px 20px;
    background: linear-gradient(120deg, var(--primary), var(--accent-cyan));
    text-align: center;
  }

  .recent-header h4 {
    margin: 0;
    color: #fff;
    font-size: 0.98rem;
  }

  .recent-list {
    padding: 14px 12px;
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .patient-row {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
    text-align: left;
    background: transparent;
    border: none;
    border-radius: var(--radius-sm);
    padding: 10px 12px;
    cursor: pointer;
    transition: background 0.15s ease;
  }

  .patient-row:hover {
    background: var(--surface-muted);
  }

  .avatar {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 46px;
    height: 46px;
    border-radius: 50%;
    background: var(--primary-light);
    color: var(--primary);
    overflow: hidden;
    flex-shrink: 0;
  }

  .avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .patient-info {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
  }

  .patient-info strong {
    font-size: 0.88rem;
    color: var(--ink-900);
  }

  .patient-info small {
    color: var(--ink-500);
    font-size: 0.75rem;
  }

  .chevron {
    color: var(--accent-cyan);
    flex-shrink: 0;
  }

  .empty {
    text-align: center;
    color: var(--ink-500);
    font-size: 0.85rem;
    padding: 20px 0;
  }

  .recent-footer {
    padding: 14px 18px 18px;
  }

  .full-list-btn {
    display: block;
    width: 100%;
    padding: 10px;
    border-radius: 999px;
    border: 1.5px solid var(--accent-cyan);
    background: transparent;
    color: var(--accent-cyan);
    font-size: 0.85rem;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.15s ease, color 0.15s ease;
  }

  .full-list-btn:hover {
    background: var(--accent-cyan);
    color: #fff;
  }
</style>