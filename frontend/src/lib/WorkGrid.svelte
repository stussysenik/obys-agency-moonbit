<script lang="ts">
  import { computedFrame } from './stores';

  const projects = [
    { title: 'Makhno', type: 'Brand Identity', year: '2025', image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&h=450&q=80' },
    { title: 'Source Unknown', type: 'Web Experience', year: '2025', image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&h=450&q=80' },
    { title: 'Autex', type: 'Digital Product', year: '2024', image: 'https://images.unsplash.com/photo-1618172193763-c511deb635ca?w=600&h=450&q=80' },
    { title: "Odin's Crow", type: 'Brand Strategy', year: '2024', image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=450&q=80' },
    { title: 'Olga Prudka', type: 'UI/UX Design', year: '2024', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&h=450&q=80' },
    { title: 'Yulia', type: 'Art Direction', year: '2023', image: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=600&h=450&q=80' },
    { title: 'The Ways We Work', type: 'Web Design', year: '2023', image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=450&q=80' },
    { title: 'Design Education', type: 'Education', year: '2023', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=450&q=80' },
  ];

  const gridL = [
    { gr: '1', gc: '1 / span 4' },
    { gr: '1', gc: '6 / span 4' },
    { gr: '2', gc: '3 / span 4' },
    { gr: '2', gc: '8 / span 4' },
    { gr: '3', gc: '1 / span 3' },
    { gr: '3', gc: '6 / span 3' },
    { gr: '4', gc: '2 / span 4' },
    { gr: '4', gc: '7 / span 4' },
  ];

  const gridM = [
    { gr: '1', gc: '1 / span 4' },
    { gr: '1', gc: '5 / span 4' },
    { gr: '2', gc: '2 / span 4' },
    { gr: '2', gc: '5 / span 4' },
    { gr: '3', gc: '1 / span 3' },
    { gr: '3', gc: '4 / span 3' },
    { gr: '4', gc: '2 / span 3' },
    { gr: '4', gc: '5 / span 3' },
  ];

  const gridS = [
    { gr: '1', gc: '1 / span 3' },
    { gr: '1', gc: '4 / span 3' },
    { gr: '2', gc: '1 / span 3' },
    { gr: '2', gc: '4 / span 3' },
    { gr: '3', gc: '1 / span 3' },
    { gr: '3', gc: '4 / span 3' },
    { gr: '4', gc: '1 / span 3' },
    { gr: '4', gc: '4 / span 3' },
  ];

  const gridXs = [
    { gr: '1', gc: '1 / span 4' },
    { gr: '2', gc: '1 / span 4' },
    { gr: '3', gc: '1 / span 4' },
    { gr: '4', gc: '1 / span 4' },
    { gr: '5', gc: '1 / span 4' },
    { gr: '6', gc: '1 / span 4' },
    { gr: '7', gc: '1 / span 4' },
    { gr: '8', gc: '1 / span 4' },
  ];

  let hoverIndex = -1;
</script>

<div id="ho-wo-2" class="ho-wo-s_">
  <div class="ho-wo-s">
    <div>
      {#each projects as project, i}
        {@const gl = gridL[i]}
        {@const gm = gridM[i]}
        {@const gs = gridS[i]}
        {@const gxs = gridXs[i]}
        <div
          class="ho-wo-2-li visible"
          role="listitem"
          style="--gr:{gl.gr};--gc:{gl.gc};--gr-m:{gm.gr};--gc-m:{gm.gc};--gr-s:{gs.gr};--gc-s:{gs.gc};--gr-xs:{gxs.gr};--gc-xs:{gxs.gc}"
          onmouseenter={() => hoverIndex = i}
          onmouseleave={() => hoverIndex = -1}
        >
          <a href="/work" class="ho-wo-2-img" class:is-hv={hoverIndex === i}>
            <img src={project.image} alt={project.title} loading="lazy" />
          </a>
          <div style="display:flex;justify-content:space-between;align-items:start;margin-top:0.75rem;font-size:1rem">
            <div>
              <strong>{project.title}</strong>
              <p style="color:#999;font-size:0.9rem">{project.type}</p>
            </div>
            <span style="color:#999;font-size:0.9rem">{project.year}</span>
          </div>
        </div>
      {/each}
      <div class="ho-wo-2-empty ho-wo-2-empty-l" style="grid-row:4;grid-column:9/span 4"></div>
      <div class="ho-wo-2-empty ho-wo-2-empty-m" style="grid-row:4;grid-column:7/span 2"></div>
      <div class="ho-wo-2-empty ho-wo-2-empty-s" style="grid-row:4;grid-column:5/span 2"></div>
      <div class="ho-wo-2-empty ho-wo-2-empty-xs" style="grid-row:8;grid-column:1/span 4"></div>
    </div>
  </div>
</div>
