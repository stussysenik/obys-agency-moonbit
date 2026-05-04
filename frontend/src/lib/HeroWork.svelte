<script lang="ts">
  import { computedFrame } from './stores';
  import { getEngine } from './moonbit-bridge';

  $: heroProgress = $computedFrame.heroProgress;

  const workItems = [
    {
      title: 'Brand Identity',
      subtitle: 'For Digital Products',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80',
      message: 'Concept-driven design studio based in the EU.',
      client: 'Various Clients',
      type: 'Branding',
      year: '2025',
    },
    {
      title: 'Web Experience',
      subtitle: 'Immersive Stories',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80',
      message: 'Crafting award-winning brand and web experiences.',
      client: 'Global Brands',
      type: 'Web Design',
      year: '2024',
    },
    {
      title: 'Digital Art',
      subtitle: 'Visual Systems',
      image: 'https://images.unsplash.com/photo-1618172193763-c511deb635ca?w=800&q=80',
      message: 'Shaped by storytelling and strong visual systems.',
      client: 'Creative Studios',
      type: 'Art Direction',
      year: '2024',
    },
  ];

  let currentSlide = 0;
  let slideProgress = 0;

  $: slideProgress = heroProgress % 1;
  $: currentSlide = Math.min(Math.floor(heroProgress * 3), 2);

  $: slideTitle = workItems[currentSlide]?.title ?? '';
  $: slideSubtitle = workItems[currentSlide]?.subtitle ?? '';
  $: slideMessage = workItems[currentSlide]?.message ?? '';
  $: slideClient = workItems[currentSlide]?.client ?? '';
  $: slideType = workItems[currentSlide]?.type ?? '';
  $: slideYear = workItems[currentSlide]?.year ?? '';

  function getLineY(lineIndex: number, totalLines: number): number {
    const engine = getEngine();
    if (engine) {
      return engine.lineStagger(lineIndex, totalLines, slideProgress * 2, 0.05);
    }
    const staggerStart = lineIndex * 0.05;
    const local = Math.max(0, Math.min(1, (slideProgress * 2 - staggerStart) / (totalLines * 0.05)));
    const eased = 1 - Math.pow(1 - local, 3);
    return 102 * (1 - eased);
  }
</script>

<div id="ho-wo">
  <!-- Horizontal Gallery -->
  <div id="ho-wo-0" class="ho-wo-s_">
    <div class="ho-wo-s">
      <a href="/work/makhno" style="aspect-ratio:1.00;width:13.2rem" aria-label="Makhno">
        <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=264&h=264&q=80" alt="Makhno" loading="lazy" />
      </a>
      <a href="/work/source-unknown" style="aspect-ratio:0.80;width:17.5rem" aria-label="Source Unknown">
        <img src="https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=350&h=437&q=80" alt="Source Unknown" loading="lazy" />
      </a>
      <a href="/work/autex" style="aspect-ratio:1.00;width:18.4rem" aria-label="Autex">
        <img src="https://images.unsplash.com/photo-1618172193763-c511deb635ca?w=368&h=368&q=80" alt="Autex" loading="lazy" />
      </a>
      <a href="/work/odins-crow" style="aspect-ratio:0.67;width:13.2rem" aria-label="Odin's Crow">
        <img src="https://images.unsplash.com/photo-1561070791-2526d30994b5?w=264&h=394&q=80" alt="Odin's Crow" loading="lazy" />
      </a>
      <a href="/work/olga-prudka" style="aspect-ratio:1.50;width:19.6rem" aria-label="Olga Prudka">
        <img src="https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=392&h=261&q=80" alt="Olga Prudka" loading="lazy" />
      </a>
      <a href="/work/yulia" style="aspect-ratio:1.00;width:13.2rem" aria-label="Yulia">
        <img src="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=264&h=264&q=80" alt="Yulia" loading="lazy" />
      </a>
      <a href="/work/the-ways-we-work" style="aspect-ratio:0.80;width:17.5rem" aria-label="The Ways We Work">
        <img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=350&h=437&q=80" alt="The Ways We Work" loading="lazy" />
      </a>
      <a href="/work/design-education" style="aspect-ratio:1.00;width:18.4rem" aria-label="Design Education">
        <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=368&h=368&q=80" alt="Design Education" loading="lazy" />
      </a>
    </div>

    <div id="ho-wo-0-ti">
      <div>
        <span class="ln_" style="margin-block:-1rem;padding-block:1rem">
          <span class="ln" style="transform:translateY({getLineY(0, 2)}%)">{slideTitle}</span>
        </span>
        <span class="ln_" style="margin-block:-1rem;padding-block:1rem;padding-left:3rem">
          <span class="ln" style="transform:translateY({getLineY(1, 2)}%)">{slideSubtitle}</span>
        </span>
      </div>
    </div>

    <div id="ho-wo-0-me_">
      <div id="ho-wo-0-me">
        <div class:is-on={slideProgress > 0.3}>
          <span>{slideClient}</span>
          <span>{slideType}</span>
          <span>{slideYear}</span>
        </div>
      </div>
    </div>

    <div id="ho-wo-mo">
      <span class:is-on={slideProgress > 0.5}>Scroll to explore</span>
    </div>

    <div id="ho-cp">
      {String(currentSlide + 1).padStart(2, '0')} / 03
    </div>
  </div>

  <!-- Showcase Slide -->
  <div id="ho-wo-1" class="ho-wo-s_">
    <div class="ho-wo-s">
      <div>
        <a href="/work" style="aspect-ratio:1.00;width:18rem" aria-label="Featured">
          <img src={workItems[1]?.image} alt="Featured" loading="lazy" />
        </a>
      </div>
    </div>

    <div id="ho-wo-1-ti">
      <div>
        <a href="/work">
          <span class="ln_" style="margin-block:-0.5rem;padding-block:0.5rem">
            <span class="ln" style="transform:translateY({getLineY(0, 1)}%)">View all work</span>
          </span>
        </a>
      </div>
    </div>

    <div id="ho-wo-1-me_">
      <div id="ho-wo-1-me">
        <div>
          <div class:is-on={slideProgress > 0.3}>
            <span>{slideClient}</span>
            <span>{slideType}</span>
          </div>
        </div>
      </div>
      <span class="l"><div></div></span>
    </div>
  </div>
</div>
