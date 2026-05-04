<script lang="ts">
  import { computedFrame, siteContext, send } from './stores';

  $: slideY = $computedFrame.headerSlide;
  $: isShrink = $computedFrame.isPreloaderComplete;
</script>

<header id="header">
  <div id="header-title" class:is-shrink={isShrink}>
    <svg viewBox="0 0 120 25" fill="none">
      <path d="M5 18l15 -8l0 16M25 8l0 16M40 8l0 16M55 8l0 16M70 8l0 16l15 0l0 -8l-8 0M95 8l0 16M110 8l15 0l0 16l-15 0z"
        stroke="currentColor" stroke-width="2.5" fill="none"/>
    </svg>
  </div>

  <div id="header-right">
    <nav id="header-menu">
      {#each ['Work', 'About', 'Contact'] as item}
        <a href="#{item.toLowerCase()}" style="transform:translateY({slideY}%)">
          <span>{item}</span>
        </a>
      {/each}
    </nav>

    <div id="header-time">
      <span style="transform:translateY({slideY}%)">
        {new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})}
      </span>
    </div>

    <div id="header-contact_">
      <button id="header-contact" type="button"
        style="transform:translateY({slideY}%)"
        onclick={() => send({ type: 'TOGGLE_MENU' })}>
        {#if $siteContext.menuOpen}Close{:else}Menu{/if}
      </button>
    </div>
  </div>
</header>
