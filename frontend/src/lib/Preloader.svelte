<script lang="ts">
  import { computedFrame } from './stores';

  $: pct = $computedFrame.preloaderPct;
  $: barX = $computedFrame.preloaderX;
  $: displayPct = Math.round(pct * 100);
</script>

<div id="preloader">
  <div id="preloader-bg"></div>
  <div id="prg">
    <div style="transform:translateX({barX}%)"></div>
  </div>
  <div id="preloader-prg">
    {displayPct < 10 ? '0' + displayPct : String(displayPct)}
  </div>
</div>
