<script lang="ts">
  import { computedFrame, siteContext } from './stores';

  $: logoW = $computedFrame.logoW;
  $: logoY = $computedFrame.logoY;
  $: isSpread = $siteContext.logoSpread;

  // Moonbit-computed CSS variables
  $: cssVars = `
    --logo-w: ${logoW}rem;
    --logo-y: ${logoY}px;
  `;

  // Dynamic <style> for CSS variable injection
  let logoEl: HTMLDivElement;
  $: if (logoEl) {
    logoEl.style.setProperty('--logo-w', `${logoW}rem`);
    logoEl.style.setProperty('--logo-y', `${logoY}px`);
  }
</script>

<div
  class="logo"
  class:is-spread={isSpread}
  class:is-on={$computedFrame.isPreloaderComplete}
  bind:this={logoEl}
>
  <svg viewBox="0 0 120 60" fill="none" xmlns="http://www.w3.org/2000/svg" class="logo-svg">
    <!-- Left part of O -->
    <g class="logo-l">
      <path
        d="M30 10C18 10 10 20 10 30C10 40 18 50 30 50"
        stroke="currentColor"
        stroke-width="4"
        fill="none"
        stroke-linecap="round"
      />
    </g>
    <!-- Right part of B -->
    <g class="logo-r">
      <path
        d="M90 10l20 0l0 15l-15 0l15 0l0 15l-20 0"
        stroke="currentColor"
        stroke-width="4"
        fill="none"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </g>
    <!-- Y -->
    <g class="logo-center">
      <path
        d="M55 10l10 20l10 -20"
        stroke="currentColor"
        stroke-width="4"
        fill="none"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M65 30l0 20"
        stroke="currentColor"
        stroke-width="4"
        fill="none"
        stroke-linecap="round"
      />
    </g>
    <!-- S -->
    <g class="logo-s">
      <path
        d="M110 15l-10 -5l-10 0l0 10l10 0l0 10l-10 0l10 5"
        stroke="currentColor"
        stroke-width="4"
        fill="none"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </g>
  </svg>
</div>
