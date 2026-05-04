<script lang="ts">
  import { computedFrame, siteContext, send } from './stores';

  $: slideY = $computedFrame.headerSlide;

  function onMenuEnter() {
    send({ type: 'LOGO_SPREAD' });
  }

  function onMenuLeave() {
    send({ type: 'LOGO_SHRINK' });
  }
</script>

<header class="header">
  <div class="header-title">
    <svg viewBox="0 0 200 30" fill="none">
      <path
        d="M10 20l20 -10l0 20M35 10l0 20M50 10l0 20M65 10l0 20M80 10l0 20l20 0l0 -10l-10 0M110 10l0 20M125 10l20 0l0 20l-20 0z"
        stroke="currentColor"
        stroke-width="2"
        fill="none"
      />
    </svg>
  </div>

  <div class="header-right">
    <nav
      class="header-menu"
      onmouseenter={onMenuEnter}
      onmouseleave={onMenuLeave}
    >
      <a href="#work" style="transform: translateY({slideY}%)">
        <span>Work</span>
      </a>
      <a href="#about" style="transform: translateY({slideY}%)">
        <span>About</span>
      </a>
      <a href="#contact" style="transform: translateY({slideY}%)">
        <span>Contact</span>
      </a>
    </nav>

    <div class="header-time">
      <span style="transform: translateY({slideY}%)">
        {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
      </span>
    </div>

    <div class="header-contact">
      <button
        type="button"
        style="transform: translateY({slideY}%); cursor: pointer"
        onclick={() => send({ type: 'TOGGLE_MENU' })}
      >
        {#if $siteContext.menuOpen}
          Close
        {:else}
          Menu
        {/if}
      </button>
    </div>
  </div>
</header>
