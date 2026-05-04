<script lang="ts">
  import { computedFrame } from './stores';
  import { getEngine } from './moonbit-bridge';

  $: progress = $computedFrame.heroProgress;
  $: smoothY = $computedFrame.smoothY;

  const workItems = [
    {
      title: 'Brand Identity',
      subtitle: 'For Digital Products',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80',
      message: 'Concept-driven design studio based in the EU.',
    },
    {
      title: 'Web Experience',
      subtitle: 'Immersive Stories',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80',
      message: 'Crafting award-winning brand and web experiences.',
    },
    {
      title: 'Digital Art',
      subtitle: 'Visual Systems',
      image: 'https://images.unsplash.com/photo-1618172193763-c511deb635ca?w=800&q=80',
      message: 'Shaped by storytelling and strong visual systems.',
    },
  ];

  let currentSlide = 0;

  // Moonbit-calculated values for each line in the stagger
  function getLineY(lineIndex: number, totalLines: number): number {
    const engine = getEngine();
    if (engine) {
      return engine.lineStagger(lineIndex, totalLines, progress);
    }
    // Fallback
    const staggerStart = lineIndex * 0.05;
    const local = Math.max(0, Math.min(1, (progress - staggerStart) / (totalLines * 0.05)));
    const eased = 1 - Math.pow(1 - local, 3);
    return 102 * (1 - eased);
  }

  $: slideTitle = workItems[currentSlide].title;
  $: slideSubtitle = workItems[currentSlide].subtitle;
  $: slideImage = workItems[currentSlide].image;
  $: slideMessage = workItems[currentSlide].message;

  // Moonbit-computed image scale
  $: imageScale = 1 + (1 - progress) * 0.15;
</script>

<section class="hero-section">
  <div class="hero-work">
    <!-- Title area -->
    <div class="hero-work-title">
      <div>
        <span class="ln_" style="margin-block:-1rem;padding-block:1rem">
          <span class="ln" style="transform: translateY({getLineY(0, 2)}%)">
            {slideTitle}
          </span>
        </span>
        <span class="ln_" style="margin-block:-1rem;padding-block:1rem">
          <span class="ln" style="transform: translateY({getLineY(1, 2)}%)">
            {slideSubtitle}
          </span>
        </span>
      </div>
    </div>

    <!-- Message area -->
    <div class="hero-work-message">
      <p
        style="transform: translateY({getLineY(0, 1)}%)"
      >
        {slideMessage}
      </p>
    </div>

    <!-- Image area -->
    <div
      class="hero-work-image"
      style="clip-path: inset(0 0 {100 - progress * 100}% 0)"
    >
      <img
        src={slideImage}
        alt={slideTitle}
        style="transform: scale({imageScale})"
        loading="lazy"
      />
    </div>
  </div>
</section>
