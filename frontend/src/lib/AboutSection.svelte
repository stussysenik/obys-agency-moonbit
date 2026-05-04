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

  const hoverImages = [
    'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=400&h=520&q=80',
    'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400&h=520&q=80',
    'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=520&q=80',
  ];

  let hoveredIndex = -1;
  let hoverImage = '';
  let hoverVisible = false;

  function onHoverEnter(index: number) {
    hoveredIndex = index;
    hoverImage = hoverImages[index % hoverImages.length];
    hoverVisible = true;
  }

  function onHoverLeave() {
    hoveredIndex = -1;
    hoverVisible = false;
  }
</script>

<section class="about-section" id="about">
  <!-- Floating hover image -->
  <div class="about-hover-image" class:visible={hoverVisible}>
    {#if hoverVisible}
      <img src={hoverImage} alt="About" loading="lazy" />
    {/if}
  </div>

  <div class="about-content">
    <div class="about-text">
      {#each aboutText as line, i}
        <span class="ln_">
          {#if i === 2}
            <span
              class="ln about-underline"
              style="transform: translateY({aboutLines[i]}%)"
              onmouseenter={() => onHoverEnter(0)}
              onmouseleave={onHoverLeave}
            >
              {line}
            </span>
          {:else if i === 3}
            <span
              class="ln about-underline"
              style="transform: translateY({aboutLines[i]}%)"
              onmouseenter={() => onHoverEnter(1)}
              onmouseleave={onHoverLeave}
            >
              {line}
            </span>
          {:else if i === 5}
            <span
              class="ln about-underline"
              style="transform: translateY({aboutLines[i]}%)"
              onmouseenter={() => onHoverEnter(2)}
              onmouseleave={onHoverLeave}
            >
              {line}
            </span>
          {:else}
            <span class="ln" style="transform: translateY({aboutLines[i]}%)">
              {line}
            </span>
          {/if}
        </span>
        <br />
      {/each}
    </div>
  </div>

  <div class="about-footer">
    <div>
      <h2 style="color:#c9c9c9">Our Awards</h2>
      <p>Awwwards SOTD ×3</p>
      <p>FWA Site of the Day</p>
      <p>CSS Design Awards</p>
    </div>
    <div>
      <a href="#contact">
        <span>Get in touch</span>
        <span><div class="l"><div></div></div></span>
      </a>
    </div>
  </div>
</section>
