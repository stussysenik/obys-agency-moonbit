<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { computedFrame } from './stores';

  let canvas: HTMLCanvasElement;
  let gl: WebGL2RenderingContext;
  let animId: number;
  let startTime = 0;

  const vsSource = `#version 300 es
    in vec2 a_pos;
    out vec2 v_uv;
    void main() {
      v_uv = a_pos * 0.5 + 0.5;
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }`;

  const fsSource = `#version 300 es
    precision highp float;
    in vec2 v_uv;
    uniform vec2 u_res;
    uniform float u_time;
    uniform float u_scroll;
    uniform float u_mouse_x;
    uniform float u_mouse_y;
    out vec4 fragColor;

    float noise(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
    }

    float smoothNoise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(noise(i), noise(i + vec2(1.0, 0.0)), f.x),
        mix(noise(i + vec2(0.0, 1.0)), noise(i + vec2(1.0, 1.0)), f.x),
        f.y
      );
    }

    void main() {
      vec2 uv = v_uv;
      vec2 center = vec2(0.5 + u_mouse_x * 0.15, 0.5 + u_mouse_y * 0.15);
      float dist = length(uv - center) * 1.5;

      float n = smoothNoise(uv * 3.0 + u_time * 0.1);
      float n2 = smoothNoise(uv * 6.0 - u_time * 0.05);

      float grad = 1.0 - dist;
      grad += n * 0.25;
      grad += n2 * 0.1;
      grad = clamp(grad, 0.0, 1.0);

      float scrollFade = clamp(u_scroll * 0.001, 0.0, 1.0);
      grad = mix(grad, grad * 0.3 + 0.2, scrollFade);

      vec3 col1 = vec3(0.95, 0.97, 1.0);
      vec3 col2 = vec3(0.8, 0.88, 0.95);
      vec3 col3 = vec3(0.6, 0.7, 0.85);
      vec3 color = mix(col1, col2, grad);
      color = mix(color, col3, n * grad * 0.3);

      float alpha = 0.35 + grad * 0.15;
      fragColor = vec4(color, alpha);
    }`;

  function createShader(gl: WebGL2RenderingContext, type: number, source: string): WebGLShader {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.warn('Shader compile error:', gl.getShaderInfoLog(shader));
    }
    return shader;
  }

  function createProgram(gl: WebGL2RenderingContext, vs: WebGLShader, fs: WebGLShader): WebGLProgram {
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.warn('Program link error:', gl.getProgramInfoLog(prog));
    }
    return prog;
  }

  let mouseX = 0;
  let mouseY = 0;

  onMount(() => {
    if (!canvas) return;

    gl = canvas.getContext('webgl2', { alpha: true, antialias: true })!;
    if (!gl) {
      console.warn('WebGL2 not supported, background will be plain');
      return;
    }

    const vs = createShader(gl, gl.VERTEX_SHADER, vsSource);
    const fs = createShader(gl, gl.FRAGMENT_SHADER, fsSource);
    const prog = createProgram(gl, vs, fs);

    const posLoc = gl.getAttribLocation(prog, 'a_pos');
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);

    const va = gl.createVertexArray();
    gl.bindVertexArray(va);
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, 'u_res');
    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uScroll = gl.getUniformLocation(prog, 'u_scroll');
    const uMouseX = gl.getUniformLocation(prog, 'u_mouse_x');
    const uMouseY = gl.getUniformLocation(prog, 'u_mouse_y');

    const onMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', onMouseMove);

    function resize() {
      if (!canvas || !gl) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth * dpr;
      const h = canvas.clientHeight * dpr;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    }

    function render(time: number) {
      if (!gl) return;
      resize();

      if (!startTime) startTime = time;
      const elapsed = (time - startTime) * 0.001;

      gl.useProgram(prog);
      gl.bindVertexArray(va);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, elapsed);
      gl.uniform1f(uScroll, window.scrollY);
      gl.uniform1f(uMouseX, mouseX);
      gl.uniform1f(uMouseY, mouseY);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      animId = requestAnimationFrame(render);
    }

    animId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
    };
  });

  onDestroy(() => {
    if (animId) cancelAnimationFrame(animId);
  });
</script>

<canvas id="gl" bind:this={canvas}></canvas>
