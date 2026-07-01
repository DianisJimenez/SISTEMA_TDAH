<script>
  import bgImage from "../../assets/img/brain.jpg";
  import { setSession } from "../stores/auth.js";

  let username = "";
  let password = "";
  let remember = true;
  let showPassword = false;
  let loading = false;
  let error = "";

  async function handleSubmit() {
    error = "";
    if (!username || !password) {
      error = "Completa usuario y contraseña.";
      return;
    }
    loading = true;
    try {
      // Endpoint de autenticación. Ajustar la URL según la API del backend (FastAPI).
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });

      if (!res.ok) {
        throw new Error("Credenciales inválidas");
      }

      const data = await res.json();
      // El backend responde con { access_token: "...", current_user: {...} } (ajustar cuando el back esté listo)
      setSession(data.access_token, data.current_user ?? null);
      // No hace falta redirigir manualmente: App.svelte reacciona solo al cambio de isAuthenticated.
    } catch (err) {
      error = err instanceof Error ? err.message : "No se pudo iniciar sesión.";
    } finally {
      loading = false;
    }
  }

  // ============================================================
  // TEMPORAL - SOLO PARA DESARROLLO SIN BACKEND
  // Borra esta función y el botón de abajo cuando se
  // tenga el endpoint /api/login funcionando.
  // ============================================================
  function handleDemoSkip() {
    setSession("fake-demo-token", {
      nombre: "Jonathan",
      apellidoP: "Hernández",
      apellidoM: "Capistran",
      rol: "Médico"
    });
  }
</script>

<div class="wrapper">
  <div class="card">
    <!-- Panel izquierdo -->
    <div class="brand-panel" style="background-image: url({bgImage})">
      <div class="brand-overlay"></div>
      <div class="brand-content">
        <h1>DETEC <span>TDAH</span></h1>
        <p>Plataforma de seguimiento y diagnóstico</p>
      </div>
    </div>

    <!-- Panel derecho: formulario -->
    <div class="form-panel">
      <div class="form-content">
        <h2>Iniciar sesión</h2>
        <p class="subtitle">Ingresa tus datos para acceder a tu cuenta.</p>

        <form on:submit|preventDefault={handleSubmit}>
          <label for="usuario">Usuario</label>
          <div class="input-group">
            <svg class="icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="18" height="18">
              <path d="M12 12a5 5 0 100-10 5 5 0 000 10zM4 21a8 8 0 0116 0" stroke="#94a3b8" stroke-width="1.6" stroke-linecap="round"/>
            </svg>
            <input
              id="usuario"
              type="text"
              placeholder="usuario"
              bind:value={username}
              autocomplete="username"
            />
          </div>

          <label for="password">Contraseña</label>
          <div class="input-group">
            <svg class="icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="18" height="18">
              <rect x="4" y="10" width="16" height="10" rx="2" stroke="#94a3b8" stroke-width="1.6"/>
              <path d="M8 10V7a4 4 0 018 0v3" stroke="#94a3b8" stroke-width="1.6"/>
            </svg>
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              bind:value={password}
              autocomplete="current-password"
            />
            <button
              type="button"
              class="toggle-pass"
              on:click={() => (showPassword = !showPassword)}
              aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
            >
              {#if showPassword}
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="18" height="18">
                  <path d="M3 3l18 18" stroke="#94a3b8" stroke-width="1.6" stroke-linecap="round"/>
                  <path d="M10.6 10.6a2 2 0 002.8 2.8" stroke="#94a3b8" stroke-width="1.6" stroke-linecap="round"/>
                  <path d="M9.4 5.3A9.7 9.7 0 0112 5c5 0 9 4 10 7-.5 1.4-1.4 2.9-2.6 4.1M6.6 6.6C4.6 7.9 3.1 9.8 2 12c1 3 5 7 10 7 1.3 0 2.6-.3 3.7-.8" stroke="#94a3b8" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              {:else}
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="18" height="18">
                  <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z" stroke="#94a3b8" stroke-width="1.6" stroke-linejoin="round"/>
                  <circle cx="12" cy="12" r="3" stroke="#94a3b8" stroke-width="1.6"/>
                </svg>
              {/if}
            </button>
          </div>

          <div class="row">
            <label class="checkbox">
              <input type="checkbox" bind:checked={remember} />
              Recuérdame
            </label>
            <a href="/forgot-password" class="link">¿Olvidaste tu contraseña?</a>
          </div>

          {#if error}
            <p class="error">{error}</p>
          {/if}

          <button type="submit" class="btn-primary" disabled={loading}>
            {loading ? "Entrando..." : "Entrar"}
          </button>

          <p class="signup">
            ¿No tienes cuenta? <a href="/solicitar-cuenta" class="link">Solicitar una cuenta</a>
          </p>

          <!-- TEMPORAL: borrar este botón cuando el backend esté listo -->
          <button type="button" class="btn-demo" on:click={handleDemoSkip}>
            Entrar sin backend
          </button>
        </form>
      </div>
    </div>
  </div>
</div>

<style>
  
  /* Todo esto es scoped por Svelte: solo aplica dentro de este componente,
     ya no vive en global.css para que no choque con el resto de la app. */

  .wrapper {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #eff0f1;
    padding: 24px;
  }

  .card {
    display: flex;
    width: 100%;
    max-width: 900px;
    min-height: 520px;
    background: #ffffff;
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0 20px 50px rgba(15, 23, 42, 0.12);
  }

  /* Panel izquierdo */
  .brand-panel {
    flex: 1;
    position: relative;
    background-size: cover;
    background-position: 78% center;
    background-repeat: no-repeat;
    display: flex;
    align-items: flex-end;
    justify-content: center;
    padding: 40px;
    overflow: hidden;
  }

  .brand-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(
      180deg,
      rgba(6, 14, 16, 0.35) 0%,
      rgba(6, 14, 16, 0.55) 55%,
      rgba(6, 20, 22, 0.92) 100%
    );
  }

  .brand-content {
    position: relative;
    z-index: 1;
    text-align: center;
    color: #fff;
  }

  .brand-content h1 {
    font-size: 30px;
    font-weight: 800;
    letter-spacing: 3px;
    margin: 0 0 6px;
    text-transform: uppercase;
  }

  .brand-content h1 span {
    color: #2dd4bf;
    font-weight: 300;
    letter-spacing: 4px;
  }

  .brand-content p {
    font-size: 13px;
    color: #cbd5d1;
    margin: 0;
    line-height: 1.5;
    letter-spacing: 0.3px;
  }

  /* Panel derecho */
  .form-panel {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 48px 40px;
  }

  .form-content {
    width: 100%;
    max-width: 320px;
  }

  .form-content h2 {
    font-size: 24px;
    font-weight: 700;
    margin: 0 0 6px;
    color: #0f172a;
  }

  .subtitle {
    font-size: 13px;
    color: #94a3b8;
    margin: 0 0 28px;
  }

  label {
    display: block;
    font-size: 13px;
    font-weight: 600;
    color: #334155;
    margin: 16px 0 6px;
  }

  .input-group {
    display: flex;
    align-items: center;
    gap: 8px;
    border: 1px solid #e2e8f0;
    border-radius: 10px;
    padding: 10px 12px;
    background: #fff;
    transition: border-color 0.15s ease;
  }

  .input-group:focus-within {
    border-color: #356a6b;
  }

  .input-group input {
    border: none;
    outline: none;
    flex: 1;
    font-size: 14px;
    color: #0f172a;
    background: transparent;
  }

  .toggle-pass {
    border: none;
    background: none;
    cursor: pointer;
    font-size: 14px;
    padding: 0;
  }

  .row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin: 18px 0 20px;
    font-size: 13px;
  }

  .checkbox {
    display: flex;
    align-items: center;
    gap: 6px;
    color: #475569;
    font-weight: 400;
    margin: 0;
  }

  .link {
    color: #1e1e20;
    text-decoration: none;
    font-weight: 500;
  }

  .link:hover {
    text-decoration: underline;
  }

  .error {
    color: #dc2626;
    font-size: 13px;
    margin: -8px 0 12px;
  }

  .btn-primary {
    width: 100%;
    padding: 12px;
    border: none;
    border-radius: 10px;
    background: linear-gradient(135deg, #3a3ab7, #020202);
    color: #fff;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: opacity 0.15s ease;
  }

  .btn-primary:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }

  .btn-primary:hover:not(:disabled) {
    opacity: 0.92;
  }

  .signup {
    text-align: center;
    font-size: 13px;
    color: #64748b;
    margin-top: 18px;
  }

  /* TEMPORAL: borrar junto con el botón cuando haya backend */
  .btn-demo {
    width: 100%;
    margin-top: 14px;
    padding: 10px;
    border: 1.5px dashed #f59e0b;
    border-radius: 10px;
    background: #fff7ed;
    color: #b45309;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
  }

  .btn-demo:hover {
    background: #fef3c7;
  }

  @media (max-width: 720px) {
    .card {
      flex-direction: column;
    }
    .brand-panel {
      padding: 28px;
      min-height: 220px;
    }
  }
</style>