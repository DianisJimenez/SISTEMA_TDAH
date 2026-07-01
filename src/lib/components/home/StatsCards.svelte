<script>
  // Mismos nombres de campo que en Angular
  export let current_user = { nombre: '', apellidoP: '', apellidoM: '', rol: '' };
  export let count_patients = 0;
  export let count_patients_adhd = 0;
</script>

<div class="stats-row">
  <div class="stat-card profile">
    <div class="avatar-ring">
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="8" r="3.6" stroke="currentColor" stroke-width="1.6"/>
        <path d="M5 19c0-3.3 3.1-5.5 7-5.5s7 2.2 7 5.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
      </svg>
    </div>
    <div class="info">
      <h4>Dr. {current_user.nombre} {current_user.apellidoP} {current_user.apellidoM}</h4>
      <p>{current_user.rol}</p>
      <div class="bar"><span style="width: 75%; background: var(--accent-red);"></span></div>
    </div>
  </div>

  <div class="stat-card">
    <div class="badge cyan">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="9" cy="8" r="3" stroke="currentColor" stroke-width="1.7"/>
        <path d="M3.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
        <circle cx="17" cy="8.5" r="2.3" stroke="currentColor" stroke-width="1.6"/>
        <path d="M15.2 13.6c2.6.2 4.3 2 4.3 4.4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
      </svg>
    </div>
    <div class="info">
      <h4>Total Pacientes</h4>
      <p>Asignados</p>
      <div class="bar"><span style="width: 75%; background: var(--accent-cyan);"></span></div>
    </div>
    <div class="count">{count_patients}</div>
  </div>

  <div class="stat-card">
    <div class="badge amber">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 21c-4.5-2.7-8-6-8-10.2A4.8 4.8 0 0 1 12 7.5a4.8 4.8 0 0 1 8 3.3C20 15 16.5 18.3 12 21Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M9 12h2l1.2 2.4L13.5 9l1 3h2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </div>
    <div class="info">
      <h4>Pacientes con TDAH</h4>
      <p>Confirmado</p>
      <div class="bar"><span style="width: 75%; background: var(--accent-amber);"></span></div>
    </div>
    <div class="count">{count_patients_adhd}</div>
  </div>
</div>

<style>
  .stats-row {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 18px;
  }

  .stat-card {
    background: var(--surface);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-card);
    padding: 20px;
    display: flex;
    align-items: center;
    gap: 16px;
    position: relative;
    overflow: hidden;
  }

  .stat-card.profile {
    background: linear-gradient(135deg, var(--surface) 60%, var(--primary-light));
  }

  .avatar-ring {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 58px;
    height: 58px;
    border-radius: 50%;
    border: 2px solid var(--primary);
    color: var(--primary);
    flex-shrink: 0;
  }

  .badge {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 54px;
    height: 54px;
    border-radius: 16px;
    color: #fff;
    flex-shrink: 0;
  }

  .badge.cyan { background: linear-gradient(135deg, var(--accent-cyan), #47d9e6); }
  .badge.amber { background: linear-gradient(135deg, var(--accent-amber), #ffc466); }

  .info {
    flex: 1;
    min-width: 0;
  }

  .info h4 {
    margin: 0 0 2px;
    font-size: 0.95rem;
    color: var(--ink-900);
    font-weight: 700;
  }

  .info p {
    margin: 0 0 8px;
    font-size: 0.8rem;
    color: var(--ink-500);
  }

  .bar {
    height: 5px;
    background: var(--surface-muted);
    border-radius: 999px;
    overflow: hidden;
  }

  .bar span {
    display: block;
    height: 100%;
    border-radius: 999px;
  }

  .count {
    font-size: 1.9rem;
    font-weight: 800;
    color: var(--ink-900);
  }

  @media (max-width: 980px) {
    .stats-row {
      grid-template-columns: 1fr;
    }
  }
</style>