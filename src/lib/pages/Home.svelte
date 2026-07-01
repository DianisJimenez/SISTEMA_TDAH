<script>
  import StatsCards from '../components/home/StatsCards.svelte';
  import DiagnosisChart from '../components/home/DiagnosisChart.svelte';
  import RecentPatients from '../components/home/RecentPatients.svelte';

  // Estos props vendrían del backend 
  export let current_user = {
    nombre: 'Jonathan',
    apellidoP: 'Hernández',
    apellidoM: 'Capistran',
    rol: 'Médico'
  };

  export let count_patients = 13;
  export let count_patients_adhd = 0;

  export let diagnosisCategories = ['Sin TDAH', 'TDAH Inatento', 'TDAH Hiperactivo', 'TDAH Mixto'];
  export let diagnosisValues = [0, 0, 0, 0];

  export let data = [
    { idUsuario: 1, urlImg: '', nombre: 'Jonathan Isaac', apellidoP: 'Trujillo', apellidoM: 'Sesma', fechaRegistro: '2025-10-01' },
    { idUsuario: 2, urlImg: '', nombre: 'Luis', apellidoP: 'Balderas', apellidoM: 'Morales', fechaRegistro: '2025-10-01' },
    { idUsuario: 3, urlImg: '', nombre: 'Diego Alexander', apellidoP: 'Santos', apellidoM: 'Salazar', fechaRegistro: '2025-10-01' }
  ];

  function handleFilterChange(e) {
    console.log('Filtro de diagnóstico cambiado:', e.detail);
    // Se conecta la llamada al backend según mes/año
  }

  function handleOpenProfile(e) {
    console.log('Abrir perfil de paciente:', e.detail.idUsuario);
    // navegación a /app/patients/patient-profile/:id
  }

  function handleViewAll() {
    console.log('Ir a lista completa de pacientes');
    // navegación a /app/patients
  }
</script>

<div class="home">
  <StatsCards {current_user} {count_patients} {count_patients_adhd} />

  <div class="home-grid">
    <div class="col-main">
      <DiagnosisChart
        categories={diagnosisCategories}
        values={diagnosisValues}
        on:filterchange={handleFilterChange}
      />
    </div>
    <div class="col-side">
      <RecentPatients
        {data}
        on:openprofile={handleOpenProfile}
        on:viewall={handleViewAll}
      />
    </div>
  </div>
</div>

<style>
  .home {
    display: flex;
    flex-direction: column;
    gap: 18px;
  }

  .home-grid {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 18px;
    align-items: stretch;
  }

  @media (max-width: 980px) {
    .home-grid {
      grid-template-columns: 1fr;
    }
  }
</style>