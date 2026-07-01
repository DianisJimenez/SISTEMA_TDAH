<script>
  import { createEventDispatcher } from 'svelte';

  // categories/values con los mismos nombres/orden que en Angular
  export let categories = ['Sin TDAH', 'TDAH Inatento', 'TDAH Hiperactivo', 'TDAH Mixto'];
  export let values = [0, 0, 0, 0];
  export let maxValue = 10;

  export let months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
  export let years = [2024, 2023];

  export let selectedMonth = 'Febrero';
  export let selectedYear = 2024;

  const dispatch = createEventDispatcher();

  const colors = ['#9aa2b3', '#2f6fed', '#17b7c7', '#f7a11a'];

  $: steps = Array.from({ length: maxValue + 1 }, (_, i) => maxValue - i);

  function onFilterChange() {
    dispatch('filterchange', { month: selectedMonth, year: selectedYear });
  }
</script>

<div class="chart-card">
  <div class="chart-header">
    <h4>Historial de Diagnósticos Realizados</h4>
    <div class="filters">
      <select bind:value={selectedMonth} on:change={onFilterChange}>
        {#each months as m}
          <option value={m}>{m}</option>
        {/each}
      </select>
      <select bind:value={selectedYear} on:change={onFilterChange}>
        {#each years as y}
          <option value={y}>{y}</option>
        {/each}
      </select>
    </div>
  </div>

  <div class="chart-body">
    <div class="y-axis">
      {#each steps as s}
        <span>{s}</span>
      {/each}
    </div>

    <div class="bars-area">
      {#each steps as s}
        <div class="grid-line" style="bottom: {(s / maxValue) * 100}%"></div>
      {/each}

      <div class="bars">
        {#each categories as cat, i}
          <div class="bar-col">
            <div class="bar-track">
              <div
                class="bar-fill"
                style="height: {(values[i] / maxValue) * 100}%; background: {colors[i % colors.length]};"
              >
                <span class="bar-value">{values[i]}</span>
              </div>
            </div>
            <span class="bar-label">{cat}</span>
          </div>
        {/each}
      </div>
    </div>
  </div>
</div>

<style>
  .chart-card {
    background: var(--surface);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-card);
    padding: 22px;
    height: 100%;
  }

  .chart-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: 18px;
  }

  .chart-header h4 {
    margin: 0;
    font-size: 1.02rem;
    color: var(--ink-900);
  }

  .filters {
    display: flex;
    gap: 8px;
  }

  .filters select {
    border: 1px solid var(--border-soft);
    border-radius: var(--radius-sm);
    padding: 7px 10px;
    font-size: 0.85rem;
    color: var(--ink-700);
    background: var(--surface);
  }

  .chart-body {
    display: flex;
    gap: 10px;
    height: 320px;
  }

  .y-axis {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    font-size: 0.75rem;
    color: var(--ink-300);
    padding-bottom: 30px;
  }

  .bars-area {
    position: relative;
    flex: 1;
  }

  .grid-line {
    position: absolute;
    left: 0;
    right: 0;
    height: 1px;
    background: var(--border-soft);
  }

  .bars {
    position: absolute;
    inset: 0 0 30px 0;
    display: flex;
    align-items: flex-end;
    justify-content: space-around;
    gap: 24px;
    padding-top: 10px;
  }

  .bar-col {
    display: flex;
    flex-direction: column;
    align-items: center;
    height: 100%;
    flex: 1;
  }

  .bar-track {
    flex: 1;
    width: 46px;
    display: flex;
    align-items: flex-end;
  }

  .bar-fill {
    width: 100%;
    border-radius: 8px 8px 3px 3px;
    min-height: 4px;
    display: flex;
    justify-content: center;
    position: relative;
    transition: height 0.3s ease;
  }

  .bar-value {
    position: absolute;
    top: -20px;
    font-size: 0.8rem;
    font-weight: 700;
    color: var(--ink-700);
  }

  .bar-label {
    margin-top: 10px;
    font-size: 0.72rem;
    color: var(--ink-500);
    text-align: center;
  }
</style>