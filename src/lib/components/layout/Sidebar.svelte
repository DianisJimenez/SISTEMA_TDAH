<script>
  import { createEventDispatcher } from 'svelte';
import logo from '../../../assets/img/logo.png';
  // Nombre de la sección activa, ej: 'inicio' | 'pacientes' | 'dispositivos'
  export let activePage = 'inicio';

  const dispatch = createEventDispatcher();

  const menuItems = [
    { key: 'inicio', label: 'Inicio', icon: 'home' },
    { key: 'pacientes', label: 'Pacientes', icon: 'users' },
    { key: 'dispositivos', label: 'Dispositivos', icon: 'device' }
  ];

  function go(key) {
    activePage = key;
    dispatch('navigate', { page: key });
  }
</script>

<aside class="sidebar">
  <div class="brand">
    <span class="brand-icon">
  <img src={logo} alt="Logo TDAH" class="logo" />
</span>
    <span class="brand-text">TDAH</span>
  </div>

  <nav class="menu">
    {#each menuItems as item}
      <button
        class="menu-item {activePage === item.key ? 'active' : ''}"
        on:click={() => go(item.key)}
      >
        <span class="menu-icon">
          {#if item.icon === 'home'}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M3 11.5 12 4l9 7.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M5.5 10v9a1 1 0 0 0 1 1H9a1 1 0 0 0 1-1v-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v4a1 1 0 0 0 1 1h2.5a1 1 0 0 0 1-1v-9" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
            </svg>
          {:else if item.icon === 'users'}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <circle cx="9" cy="8" r="3" stroke="currentColor" stroke-width="1.7"/>
              <path d="M3.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
              <circle cx="17" cy="8.5" r="2.3" stroke="currentColor" stroke-width="1.6"/>
              <path d="M15.2 13.6c2.6.2 4.3 2 4.3 4.4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
            </svg>
          {:else}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <rect x="4" y="4" width="16" height="12" rx="2" stroke="currentColor" stroke-width="1.7"/>
              <path d="M9 20h6M12 16v4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
            </svg>
          {/if}
        </span>
        <span class="menu-label">{item.label}</span>
      </button>
    {/each}
  </nav>

  <button class="logout" on:click={() => dispatch('logout')}>
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M9 8V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6a2 2 0 0 1-2-2v-2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M14 12H3m3.5-3.5L3 12l3.5 3.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
    <span>Cerrar Sesión</span>
  </button>
</aside>
<style>
  .sidebar {
  width: 240px;
  min-height: 100vh;
  background: linear-gradient(180deg, #0B1F3A 0%, #102B4E 100%);
  color: #EAF2FF;
  display: flex;
  flex-direction: column;
  padding: 22px 16px;
  position: sticky;
  top: 0;
}

.brand {
  display: flex;
  align-items: center;
  gap: 14px;
  color: white;
  padding: 0 6px 22px;
  margin-bottom: 12px;
  border-bottom: 1px solid rgba(255,255,255,.12);
}

.brand-icon{
  display:flex;
  align-items:center;
  justify-content:center;
  width:70px;
  height:70px;
  background:transparent;
}

.brand-text{
  font-size:1.35rem;
  font-weight:700;
  color:white;
}

.menu{
  display:flex;
  flex-direction:column;
  gap:8px;
  flex:1;
}

.menu-item{
  display:flex;
  align-items:center;
  gap:12px;
  padding:13px 16px;
  border:none;
  background:transparent;
  color:#D8E6F8;
  border-radius:12px;
  cursor:pointer;
  font-size:.95rem;
  transition:.25s;
}

.menu-item svg{
  color:#AFCFFF;
}

.menu-item:hover{
  background:#1D4E89;
  color:white;
}

.menu-item:hover svg{
  color:white;
}

.menu-item.active{
  background:linear-gradient(90deg,#2563EB,#3B82F6);
  color:white;
  box-shadow:0 8px 20px rgba(37,99,235,.35);
}

.menu-item.active svg{
  color:white;
}

.logout{
  display:flex;
  align-items:center;
  gap:12px;
  padding:13px 16px;
  border:none;
  background:transparent;
  color:#C7D8EE;
  border-radius:12px;
  cursor:pointer;
  transition:.25s;
}

.logout:hover{
  background:#173B68;
  color:white;
}

.logo{
  width:100%;
  height:100%;
  object-fit:contain;
}
</style>
