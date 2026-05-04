<script lang="ts">
  import { computedFrame } from './stores';
</script>

{#if !$computedFrame.isPreloaderComplete}
  <div class="preloader">
    <div class="preloader-bg"></div>

    <div class="preloader-bar">
      <div
        class="preloader-bar-inner"
        style="transform: translateX({$computedFrame.preloaderX}%)"
      ></div>
    </div>

    <div class="preloader-pct">
      <span>{Math.round($computedFrame.preloaderPct * 100)}%</span>
    </div>
  </div>
{/if}
