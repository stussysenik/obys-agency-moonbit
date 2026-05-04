<script lang="ts">
  import { computedFrame } from './stores';

  $: logoW = $computedFrame.logoW;
  $: logoY = $computedFrame.logoY;
  $: isDone = $computedFrame.isPreloaderComplete;

  let logoEl: HTMLElement;
  $: if (logoEl) {
    logoEl.style.setProperty('--logo-w', `${logoW}rem`);
    logoEl.style.setProperty('--logo-y', `${logoY}px`);
    logoEl.style.setProperty('--logo-y1', `${logoY * 0.7}px`);
  }
</script>

<div id="logo" class:is-on={isDone} bind:this={logoEl}>
  <svg viewBox="0 0 120 55" fill="none">
    <!-- O (left half of globe → O) -->
    <g id="logo-l" transform="translate(0,0)">
      <path d="M25 10C15 10 8 18 8 27.5C8 37 15 45 25 45"
        stroke="currentColor" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    </g>
    <!-- Center letters: B Y S (individual verticals) -->
    <g id="logo-c">
      <!-- B -->
      <path d="M35 10l0 35M42 10l0 35M49 10l0 35"
        stroke="currentColor" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <path d="M35 10l14 0l0 8l-14 0M35 22l10 0l0 8l-10 0M35 37l14 0"
        stroke="currentColor" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Y -->
      <path d="M56 10l8 13l0 22M56 10l8 13"
        stroke="currentColor" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- S -->
      <path d="M85 10l-12 0l0 9l10 0c2 0 4 1 4 4l0 0c0 3 -2 5 -4 5l-12 0"
        stroke="currentColor" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <!-- R (forms right half of globe → R) -->
    <g id="logo-r" transform="translate(0,0)">
      <path d="M108 10l0 35M108 10l12 0c3 0 5 2 5 5l0 3c0 3 -2 5 -5 5l-12 0"
        stroke="currentColor" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
  </svg>
</div>
