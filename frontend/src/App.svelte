<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { computedFrame, rawScroll, startAnimationLoop, stopAnimationLoop, send } from './lib/stores';
  import Preloader from './lib/Preloader.svelte';
  import Logo from './lib/Logo.svelte';
  import Header from './lib/Header.svelte';
  import FixedInfo from './lib/FixedInfo.svelte';
  import HeroWork from './lib/HeroWork.svelte';
  import WorkGrid from './lib/WorkGrid.svelte';
  import AboutSection from './lib/AboutSection.svelte';
  import Footer from './lib/Footer.svelte';
  import WebGLCanvas from './lib/WebGLCanvas.svelte';

  let preloaderDone = false;
  let pageHeight = 0;

  $: if ($computedFrame.isPreloaderComplete && !preloaderDone) {
    preloaderDone = true;
    document.body.classList.remove('loading');
    send({ type: 'PRELOADER_COMPLETE' });
  }

  onMount(() => {
    startAnimationLoop();

    const onScroll = () => rawScroll.set(window.scrollY);
    const onResize = () => {
      pageHeight = document.documentElement.scrollHeight - window.innerHeight;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    onResize();

    return () => {
      stopAnimationLoop();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  });
</script>

<WebGLCanvas />

{#if !preloaderDone}
  <Preloader />
{/if}

<Logo />
<Header />
<FixedInfo />

<main>
  <div class="page_">
    <div class="page">
      <HeroWork />
      <WorkGrid />
      <AboutSection />
      <div style="height:100svh;pointer-events:none" aria-hidden="true"></div>
      <Footer />
    </div>
  </div>
</main>
