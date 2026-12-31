interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  depth: number;
  alpha: number;
  phase: number;
}

interface BurstParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  tone: number;
}

interface PulseRing {
  x: number;
  y: number;
  radius: number;
  life: number;
  maxLife: number;
}

type NetworkInformationLike = { saveData?: boolean };

const LINK_COLOR = '169, 139, 255';
const CORE_COLOR = '214, 199, 255';
const HOT_COLOR = '255, 180, 138';

export function initSignalField(): void {
  const canvasEl = document.getElementById('signal-canvas') as HTMLCanvasElement | null;
  if (!canvasEl) return;
  const context = canvasEl.getContext('2d', { alpha: true });
  if (!context) return;
  const canvas: HTMLCanvasElement = canvasEl;
  const ctx: CanvasRenderingContext2D = context;

  const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const coarseQuery = window.matchMedia('(hover: none), (pointer: coarse)');
  const connection = (navigator as Navigator & { connection?: NetworkInformationLike }).connection;
  const saveData = connection?.saveData === true;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let particles: Particle[] = [];
  let bursts: BurstParticle[] = [];
  let rings: PulseRing[] = [];
  let raf = 0;
  let running = false;
  let lastTime = 0;
  let lastDraw = 0;
  let elapsed = 0;

  const pointer = { x: -9999, y: -9999, active: false };

  const isStill = (): boolean => reduceQuery.matches || saveData;

  function makeParticle(): Particle {
    const depth = 0.45 + Math.random() * 0.95;
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.26,
      vy: (Math.random() - 0.5) * 0.26,
      size: 0.55 + Math.random() * 1.25 * depth,
      depth,
      alpha: 0.2 + Math.random() * 0.48,
      phase: Math.random() * Math.PI * 2,
    };
  }

  function particleTarget(): number {
    if (isStill()) return 30;
    if (width < 600) return 32;
    if (width < 1024) return 54;
    return Math.min(96, Math.round((width * height) / 17500));
  }

  function seedParticles(): void {
    const count = particleTarget();
    particles = Array.from({ length: count }, makeParticle);
  }

  function resize(): void {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(width * dpr));
    canvas.height = Math.max(1, Math.round(height * dpr));
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seedParticles();
    if (isStill()) drawStill();
  }

  function drawStill(): void {
    ctx.clearRect(0, 0, width, height);
    for (const p of particles) {
      ctx.beginPath();
      ctx.fillStyle = `rgba(${CORE_COLOR}, ${p.alpha * 0.62})`;
      ctx.arc(p.x, p.y, p.size * 0.85, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function spawnBurst(x: number, y: number): void {
    if (isStill()) return;
    const count = width < 600 ? 10 : 18;
    for (let i = 0; i < count; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.6 + Math.random() * 2.7;
      const life = 520 + Math.random() * 520;
      bursts.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 0.7 + Math.random() * 1.7,
        life,
        maxLife: life,
        tone: Math.random(),
      });
    }
    if (bursts.length > 140) bursts = bursts.slice(bursts.length - 140);
    rings.push({ x, y, radius: 3, life: 620, maxLife: 620 });
    if (rings.length > 8) rings.shift();
  }

  function update(dt: number): void {
    elapsed += dt * 0.001;

    for (const p of particles) {
      p.x += p.vx * dt * 0.06 + Math.sin(elapsed * 0.22 + p.phase + p.y * 0.0022) * 0.05 * p.depth;
      p.y += p.vy * dt * 0.06 + Math.cos(elapsed * 0.19 + p.phase + p.x * 0.0018) * 0.045 * p.depth;

      if (pointer.active) {
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const distance = Math.hypot(dx, dy);
        if (distance < 230 && distance > 0.01) {
          const force = (1 - distance / 230) * p.depth;
          const nx = dx / distance;
          const ny = dy / distance;
          p.x += nx * force * 0.42 + -ny * force * 0.26;
          p.y += ny * force * 0.42 + nx * force * 0.26;
        }
      }

      const margin = 30;
      if (p.x < -margin) p.x = width + margin;
      if (p.x > width + margin) p.x = -margin;
      if (p.y < -margin) p.y = height + margin;
      if (p.y > height + margin) p.y = -margin;
    }

    for (const b of bursts) {
      b.x += b.vx * dt * 0.06;
      b.y += b.vy * dt * 0.06;
      b.vx *= 0.985;
      b.vy *= 0.985;
      b.vy += 0.004 * dt;
      b.life -= dt;
    }
    bursts = bursts.filter((b) => b.life > 0);

    for (const ring of rings) {
      ring.life -= dt;
      ring.radius += dt * 0.085;
    }
    rings = rings.filter((ring) => ring.life > 0);
  }

  function drawLinks(near: Particle[]): void {
    if (!pointer.active || near.length === 0) return;

    for (const p of near) {
      const dx = p.x - pointer.x;
      const dy = p.y - pointer.y;
      const distance = Math.hypot(dx, dy);
      if (distance < 200) {
        const alpha = (1 - distance / 200) * 0.22;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(pointer.x, pointer.y);
        ctx.strokeStyle = `rgba(${LINK_COLOR}, ${alpha})`;
        ctx.lineWidth = 0.7;
        ctx.stroke();
      }
    }

    for (let i = 0; i < near.length; i += 1) {
      const a = near[i];
      if (!a) continue;
      for (let j = i + 1; j < near.length; j += 1) {
        const b = near[j];
        if (!b) continue;
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const distance = Math.hypot(dx, dy);
        if (distance < 108) {
          const alpha = (1 - distance / 108) * 0.2;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(${LINK_COLOR}, ${alpha})`;
          ctx.lineWidth = 0.65;
          ctx.stroke();
        }
      }
    }
  }

  function draw(): void {
    ctx.clearRect(0, 0, width, height);

    const near: Particle[] = [];
    if (pointer.active) {
      for (const p of particles) {
        if (Math.hypot(p.x - pointer.x, p.y - pointer.y) < 200) near.push(p);
      }
      drawLinks(near);
    }

    for (const p of particles) {
      const twinkle = 0.74 + Math.sin(elapsed * 0.9 + p.phase) * 0.26;
      const isNear = pointer.active && Math.hypot(p.x - pointer.x, p.y - pointer.y) < 160;
      const alpha = Math.min(0.95, p.alpha * twinkle * (isNear ? 1.45 : 1));
      ctx.beginPath();
      ctx.fillStyle = isNear ? `rgba(${CORE_COLOR}, ${alpha})` : `rgba(${LINK_COLOR}, ${alpha})`;
      ctx.arc(p.x, p.y, p.size * (isNear ? 1.25 : 1), 0, Math.PI * 2);
      ctx.fill();
    }

    for (const ring of rings) {
      const t = ring.life / ring.maxLife;
      ctx.beginPath();
      ctx.arc(ring.x, ring.y, ring.radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${LINK_COLOR}, ${t * 0.38})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    for (const b of bursts) {
      const t = Math.max(0, b.life / b.maxLife);
      const color = b.tone > 0.82 ? HOT_COLOR : CORE_COLOR;
      ctx.beginPath();
      ctx.moveTo(b.x - b.vx * 1.7, b.y - b.vy * 1.7);
      ctx.lineTo(b.x, b.y);
      ctx.strokeStyle = `rgba(${color}, ${t * 0.8})`;
      ctx.lineWidth = b.size;
      ctx.lineCap = 'round';
      ctx.stroke();
    }
  }

  function loop(now: number): void {
    if (!running) return;
    raf = window.requestAnimationFrame(loop);
    if (coarseQuery.matches) {
      if (now - lastDraw < 32) return;
      lastDraw = now;
    }
    const dt = Math.min(now - lastTime || 16.67, 48);
    lastTime = now;
    update(dt);
    draw();
  }

  function start(): void {
    if (running || isStill()) return;
    running = true;
    lastTime = performance.now();
    lastDraw = 0;
    raf = window.requestAnimationFrame(loop);
  }

  function stop(): void {
    running = false;
    if (raf) window.cancelAnimationFrame(raf);
    raf = 0;
  }

  function sync(): void {
    if (isStill() || document.hidden) {
      stop();
      drawStill();
    } else {
      start();
    }
  }

  window.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch') return;
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    pointer.active = true;
  }, { passive: true });

  window.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    const target = event.target as Element | null;
    if (target?.closest('input, textarea, select')) return;
    spawnBurst(event.clientX, event.clientY);
  }, { passive: true });

  document.addEventListener('mouseleave', () => {
    pointer.active = false;
  });
  window.addEventListener('blur', () => {
    pointer.active = false;
  });
  document.addEventListener('visibilitychange', sync);

  reduceQuery.addEventListener('change', sync);
  saveDataSync();

  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      resize();
      sync();
    }, 140);
  }, { passive: true });

  function saveDataSync(): void {
    pointer.active = false;
    resize();
    sync();
  }
}
