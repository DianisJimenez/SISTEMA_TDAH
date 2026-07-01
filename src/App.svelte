<script>
  import Login from "./lib/pages/Login.svelte";
  import Home from "./lib/pages/Home.svelte";
  import AppLayout from "./lib/components/layout/AppLayout.svelte";
  import { isAuthenticated, current_user, logout } from "./lib/stores/auth.js";

  // Sección activa dentro del área autenticada.
  // Cuando agregue más pantallas (Pacientes, Dispositivos), solo debo de agregar
  // su entrada aquí y su bloque {#if} más abajo -- Sidebar/Topbar no cambian.
  let activePage = "inicio";

  const titles = {
    inicio: "INICIO",
    pacientes: "PACIENTES",
    dispositivos: "DISPOSITIVOS"
  };

  const breadcrumbs = {
    inicio: ["Inicio", "Dashboard"],
    pacientes: ["Inicio", "Pacientes"],
    dispositivos: ["Inicio", "Dispositivos"]
  };

  function handleNavigate(e) {
    activePage = e.detail.page;
  }

  function handleLogout() {
    logout();
    activePage = "inicio";
  }
</script>

{#if $isAuthenticated}
  <AppLayout
    {activePage}
    pageTitle={titles[activePage]}
    breadcrumb={breadcrumbs[activePage]}
    current_user={$current_user ?? { nombre: "", apellidoP: "", apellidoM: "", rol: "" }}
    on:navigate={handleNavigate}
    on:logout={handleLogout}
  >
    {#if activePage === "inicio"}
      <Home current_user={$current_user ?? undefined} />
    {:else if activePage === "pacientes"}
      <p>Lista de Pacientes</p>
    {:else if activePage === "dispositivos"}
      <p>Lista de Dispotivos</p>
    {/if}
  </AppLayout>
{:else}
  <Login />
{/if}