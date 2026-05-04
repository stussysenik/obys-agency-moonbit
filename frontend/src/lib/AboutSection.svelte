<script lang="ts">
  import { computedFrame } from './stores';

  $: aboutLines = $computedFrame.aboutLines;

  const aboutText = [
    "We create digital experiences",
    "that feel alive — blending",
    "motion with meaning.",
    "Every project is a",
    "dialogue between brand",
    "and audience.",
  ];

  // Hover image state for underlined links
  let hoveredLine = -1;
  let showHoverImg = false;
  const hoverImgs = [
    'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=400&h=520&q=80',
    'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400&h=520&q=80',
    'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=520&q=80',
  ];

  function onHover(idx: number) { hoveredLine = idx; showHoverImg = true; }
  function onLeave() { hoveredLine = -1; showHoverImg = false; }

  // Underlined lines have href
  const underlined = [2, 3, 5];
</script>

<section id="ab-co">
  <!-- Hover image (appears when hovering underlined lines) -->
  <div id="ab-fo-hover" style="opacity:{showHoverImg ? 1 : 0};transition:opacity 0.6s cubic-bezier(0.16,1,0.3,1)">
    {#if showHoverImg}
      <div class="ab-fo-img">
        <img src={hoverImgs[hoveredLine % hoverImgs.length]} alt="About work" />
      </div>
    {/if}
  </div>

  <!-- Main about text -->
  <div id="ab-co-ma">
    <div>
      {#each aboutText as line, i}
        <span class="ln_">
          {#if underlined.includes(i)}
            <!-- svelte-ignore a11y_no_static_element_interactions -->
            <u class="ln"
               style="transform:translateY({aboutLines[i] ?? 102}%)"
               onmouseenter={() => onHover(i)}
               onmouseleave={onLeave}
            >{line}</u>
          {:else}
            <span class="ln" style="transform:translateY({aboutLines[i] ?? 102}%)">{line}</span>
          {/if}
        </span>
        <br />
      {/each}
    </div>
  </div>

  <!-- Overview text -->
  <div id="ab-co-ov">
    <p>
      At Obys, we believe that the best digital products come from a deep understanding of both brand and user. Our process is rooted in strategic thinking, meticulous design, and precise execution.
    </p>
  </div>

  <!-- Awards section -->
  <div id="ab-me">
    <div>
      <div>
        <h2>Awards</h2>
        <p>Awwwards SOTD &times;3</p>
        <p>FWA Site of the Day</p>
        <p>CSS Design Awards</p>
      </div>
      <div>
        <div>
          <a href="mailto:hello@obys.agency">
            Get in touch
            <span></span><span></span>
          </a>
        </div>
        <div>
          <div>
            <p>Based in the EU</p>
            <p>Working worldwide</p>
          </div>
          <div>
            <a href="https://instagram.com" target="_blank" rel="noopener">Instagram</a>
            <a href="https://linkedin.com" target="_blank" rel="noopener">LinkedIn</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
