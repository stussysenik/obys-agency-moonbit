<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { startAnimationLoop, stopAnimationLoop, rawScroll, computedFrame, viewport, siteContext } from './lib/stores';
  import Preloader from './lib/Preloader.svelte';
  import Logo from './lib/Logo.svelte';
  import Header from './lib/Header.svelte';
  import HeroSection from './lib/HeroSection.svelte';
  import AboutSection from './lib/AboutSection.svelte';
  import WorkSection from './lib/WorkSection.svelte';
  import Footer from './lib/Footer.svelte';

  let mainEl: HTMLElement;
  let scrollHeight = 0;
  let isPreloaderDone = false;

  $: if ($computedFrame?.isPreloaderComplete) {
    isPreloaderDone = true;
    document.body.classList.remove('loading');
    document.body.classList.remove('preloader-active');
  }

  onMount(() => {
    document.body.classList.add('preloader-active');
    document.body.classList.add('loading');

    viewport.set({ width: window.innerWidth, height: window.innerHeight });

    const onResize = () => viewport.set({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', onResize);

    // Use wheel event for scroll tracking (no actual scrolling needed - we're using a virtual scroller)
    const onWheel = (e: WheelEvent) => {
      // In production, we'd use a virtual scroll container
      // For now, track actual page scroll
    };
    window.addEventListener('wheel', onWheel, { passive: true });

    // Track real scroll position
    const onScroll = () => {
      rawScroll.set(window.scrollY);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    startAnimationLoop();

    return () => {
      stopAnimationLoop();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', onScroll);
    };
  });

  onDestroy(() => {
    stopAnimationLoop();
  });
</script>

<div class="app-container">
  {#if !isPreloaderDone}
    <Preloader />
  {/if}

  <Logo />
  <Header />

  <main bind:this={mainEl}>
    <HeroSection />
    <AboutSection />
    <WorkSection />
    <Footer />
  </main>
</div>

<!-- Spacer for scroll height -->
<div style="height:400vh;pointer-events:none;" aria-hidden="true"></div>
