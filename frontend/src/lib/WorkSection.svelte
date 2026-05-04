<script lang="ts">
  import { computedFrame } from './stores';

  $: smoothY = $computedFrame.smoothY;
  $: gridC = $computedFrame.gridC;
  $: gridG = $computedFrame.gridG;

  const projects = [
    { title: 'Nova Finance', type: 'Brand Identity', year: '2025', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=450&q=80' },
    { title: 'Aether Studios', type: 'Web Experience', year: '2025', image: 'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=600&h=450&q=80' },
    { title: 'Lumina Health', type: 'Digital Product', year: '2024', image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=450&q=80' },
    { title: 'Vertex Labs', type: 'Brand Strategy', year: '2024', image: 'https://images.unsplash.com/photo-1559028012-481c04fa702d?w=600&h=450&q=80' },
    { title: 'Prism Media', type: 'UI/UX Design', year: '2023', image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=600&h=450&q=80' },
    { title: 'Helios Energy', type: 'Visual Identity', year: '2023', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=450&q=80' },
  ];

  // Grid positions for 12-column grid
  const gridPositions = [
    { gr: '1 / span 1', gc: '1 / span 4' },
    { gr: '1 / span 1', gc: '6 / span 4' },
    { gr: '2 / span 1', gc: '3 / span 4' },
    { gr: '2 / span 1', gc: '8 / span 4' },
    { gr: '3 / span 1', gc: '1 / span 3' },
    { gr: '3 / span 1', gc: '5 / span 5' },
  ];
</script>

<section class="work-section" id="work">
  {#each projects as project, i}
    {@const pos = gridPositions[i] || gridPositions[0]}
    <div
      class="work-item"
      style="--gr: {pos.gr}; --gc: {pos.gc}"
    >
      <a href="#work" class="work-item-image">
        <img src={project.image} alt={project.title} loading="lazy" />
      </a>
      <div style="display:flex;justify-content:space-between;align-items:start">
        <div>
          <strong>{project.title}</strong>
          <p style="color:#999;font-size:0.9rem">{project.type}</p>
        </div>
        <span style="color:#999;font-size:0.9rem">{project.year}</span>
      </div>
    </div>
  {/each}
</section>
