const turn = 2 * Math.PI;

// Sample a trefoil in 3D, then paint its polished tube from back to front.
const knot = Array.from({ length: 460 }, (_, index) => {
  const angle = turn * index / 460;
  const radius = 2 + Math.cos(3 * angle);
  return [radius * Math.cos(2 * angle), radius * Math.sin(2 * angle), Math.sin(3 * angle)];
});

function drawKnot(context, time, size, tilt) {
  const spin = time * .24;
  const pitch = .55 * Math.sin(time * .36) + tilt;
  const points = knot.map(([x, y, z]) => {
    const horizontal = x * Math.cos(spin) - y * Math.sin(spin);
    const vertical = x * Math.sin(spin) + y * Math.cos(spin);
    const depth = vertical * Math.sin(pitch) + z * Math.cos(pitch);
    const scale = size / (3.8 - depth * .18);
    return { x: horizontal * scale, y: (vertical * Math.cos(pitch) - z * Math.sin(pitch)) * scale, depth, scale };
  });

  points.sort((a, b) => a.depth - b.depth);
  for (const { x, y, scale, depth } of points) {
    const radius = scale * .65;
    const sheen = context.createRadialGradient(x - radius * .34, y - radius * .48, 0, x, y, radius);
    sheen.addColorStop(0, '#ffffff');
    sheen.addColorStop(.23, '#bdfaed');
    sheen.addColorStop(.5, depth > 0 ? '#5bc3ad' : '#358f82');
    sheen.addColorStop(.82, '#0b4846');
    sheen.addColorStop(.96, '#488d86');
    sheen.addColorStop(1, '#c2e8e2');
    context.fillStyle = sheen;
    context.beginPath();
    context.arc(x, y, radius, 0, turn);
    context.fill();
  }
}

export function animateGalaxy(stage) {
  const canvas = stage.querySelector('canvas');
  const context = canvas.getContext('2d');
  if (!context) return;
  const nodes = Array.from(stage.querySelectorAll('button'));
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let width = stage.clientWidth;
  let height = stage.clientHeight;
  let frame, previous;
  let elapsed = 0;
  let visible = false;
  let pointer = 0;
  let tilt = 0;

  function draw() {
    const rx = width * .5 - (width < 440 ? 43 : 51);
    const ry = height * .37;
    const core = Math.min(rx * .46, ry * .56);
    context.clearRect(-width, -height, width * 2, height * 2);
    context.strokeStyle = 'rgba(46, 112, 99, .21)';
    context.lineWidth = .8;
    for (const radius of [.55, .76, 1, 1.22, 1.49, 1.81, 2.2]) {
      context.beginPath();
      context.ellipse(0, 0, rx * radius, ry * radius, 0, 0, turn);
      context.stroke();
    }

    // Dust travels in concentric bands. Near particles are larger and sharper.
    for (let i = 0; i < 730; i++) {
      const radius = .38 + (i * .618034 % 1) ** 1.5 * 1.55;
      const angle = i * 2.4 + elapsed * .12 / radius;
      const depth = Math.sin(angle);
      const x = Math.cos(angle) * radius * rx;
      const y = depth * radius * ry + Math.sin(i * 12.23) * (15 + tilt * 40);
      const size = (i % 29 === 0 ? 2.8 : .82) * (1 + .34 * depth);
      context.fillStyle = i % 7 ? '#27584e55' : '#53978888';
      context.beginPath();
      context.arc(x, y, size, 0, turn);
      context.fill();
    }
    drawKnot(context, elapsed, core, tilt);

    nodes.forEach((node, index) => {
      const angle = turn * index / nodes.length + elapsed * .075 - .25;
      const depth = Math.sin(angle);
      const x = rx * Math.cos(angle);
      const y = ry * depth;
      const scale = 1 + depth * .09;
      node.style.transform = `translate(-50%, -50%) translate3d(${x}px, ${y}px, 0) scale(${scale})`;
      const cluster = Math.min(64, width * .106) * scale;
      for (let j = 0; j < 28; j++) {
        const theta = j * 2.4 + elapsed * .4;
        const distance = cluster * (.6 + .5 * (j * .37 % 1));
        const dx = x + Math.cos(theta) * distance;
        const dy = y + Math.sin(theta) * distance * .68;
        context.beginPath();
        context.moveTo(x, y);
        context.lineTo(dx, dy);
        context.stroke();
        context.fillStyle = j % 5 ? '#34605b66' : '#367c73bb';
        context.beginPath();
        context.arc(dx, dy, scale * (j % 4 === 0 ? 2.6 : 1.25), 0, turn);
        context.fill();
      }
    });
  }

  function tick(now) {
    const delta = Math.min((now - previous) / 1000, .05);
    previous = now;
    elapsed += delta;
    tilt += (pointer - tilt) * .07;
    draw();
    frame = requestAnimationFrame(tick);
  }

  function sync() {
    cancelAnimationFrame(frame);
    const frozen = stage.dataset.paused === 'true' || nodes.some((node) => node.matches(':focus-visible, :hover'));
    if (visible && !reduced.matches && !frozen && !document.hidden) {
      previous = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }

  const resize = new ResizeObserver(() => {
    width = stage.clientWidth;
    height = stage.clientHeight;
    const ratio = Math.min(window.devicePixelRatio, 2);
    canvas.width = width * 2 * ratio;
    canvas.height = height * 2 * ratio;
    context.setTransform(ratio, 0, 0, ratio, width * ratio, height * ratio);
    draw();
  });
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  const changes = new MutationObserver(sync);
  const move = (event) => {
    pointer = ((event.clientY - stage.getBoundingClientRect().top) / height - .5) * .7;
  };
  const reset = () => { pointer = 0; };
  const events = ['pointerover', 'pointerout', 'focusin', 'focusout'];
  let refreshFrame;
  const refresh = () => {
    cancelAnimationFrame(refreshFrame);
    refreshFrame = requestAnimationFrame(sync);
  };
  events.forEach((event) => stage.addEventListener(event, refresh));
  stage.addEventListener('pointermove', move);
  stage.addEventListener('pointerleave', reset);
  reduced.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  resize.observe(stage);
  intersection.observe(stage);
  changes.observe(stage, { attributes: true, attributeFilter: ['data-paused'] });
  return () => {
    cancelAnimationFrame(frame);
    cancelAnimationFrame(refreshFrame);
    resize.disconnect();
    intersection.disconnect();
    changes.disconnect();
    events.forEach((event) => stage.removeEventListener(event, refresh));
    stage.removeEventListener('pointermove', move);
    stage.removeEventListener('pointerleave', reset);
    reduced.removeEventListener('change', sync);
    document.removeEventListener('visibilitychange', sync);
  };
}
