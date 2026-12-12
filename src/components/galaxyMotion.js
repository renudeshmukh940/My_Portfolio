const turn = Math.PI * 2;

// Phase, orbital radius and apparent planet diameter for each skill.
const orbits = [
  [6, .98, 1.31], [53, .73, .89], [96, 1, 1.13], [145, .88, 1.04],
  [185, .68, .84], [222, 1, 1.1], [267, .83, .92], [319, .96, 1.26],
];

// Seed the spiral arms once so each star follows a continuous path.
function makeStars() {
  let seed = 91;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }

  return Array.from({ length: 8200 }, (_, index) => {
    const radius = .06 + random() ** 1.5 * 1.72;
    const scatter = random() + random() + random() - 1.5;
    return {
      radius,
      angle: index % 3 * turn / 3 + radius * 4.2 + scatter * .73,
      altitude: (random() + random() - 1) * (.042 + .09 * radius),
      size: .35 + random() ** 6 * 1.65,
      speed: .08 / (.35 + radius),
      color: Math.floor(random() * 4),
    };
  });
}

const stars = makeStars();
const palette = ['#40548277', '#166a7777', '#8387c388', '#ffffffef'];
const nightPalette = ['#b4ceffbb', '#6fffffcc', '#b59affcf', '#ffffff'];

function drawCore(ctx, size, time) {
  ctx.save();
  ctx.scale(size, size);
  const halo = ctx.createRadialGradient(0, 0, .7, 0, 0, 1.85);
  halo.addColorStop(0, '#faffff');
  halo.addColorStop(.32, '#b9ffff99');
  halo.addColorStop(1, '#91bfff00');
  ctx.fillStyle = halo;
  ctx.fillRect(-2, -2, 4, 4);

  // A solid planet occludes the far side of the accretion bands.
  const highlight = -.32 + Math.sin(time * .25) * .12;
  const surface = ctx.createRadialGradient(highlight, -.62, .03, 0, 0, 1);
  surface.addColorStop(0, '#ffffff');
  surface.addColorStop(.24, '#c5fff9');
  surface.addColorStop(.54, '#4abbba');
  surface.addColorStop(.83, '#124360');
  surface.addColorStop(.94, '#172e53');
  surface.addColorStop(1, '#94f5ee');
  ctx.fillStyle = surface;
  ctx.beginPath();
  ctx.arc(0, 0, 1, 0, turn);
  ctx.fill();
  ctx.restore();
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
  let pan = 0;
  let targetPan = 0;

  function draw() {
    if (width < 90 || height < 90 || !stage.isConnected) return;
    const night = stage.dataset.night === 'true';
    const colors = night ? nightPalette : palette;
    const compact = width < 460;
    const radius = width * .5 - (compact ? 39 : 24);
    const incline = Math.max(.12, Math.min(.39, height * .25 / radius) + tilt * .08);
    const core = Math.min(radius * .21, height * .15);
    const roll = -.09 + pan * .055;
    context.clearRect(-width, -height, width * 2, height * 2);
    if (night) {
      // Distant stars move much less than the foreground spiral.
      for (let i = 1; i < 800; i++) {
        const x = Math.sin(i * 37.16) * width * .86 + pan * 6;
        const y = Math.cos(i * 12.49) * height * .62 + tilt * 6;
        const brightness = .46 + .32 * Math.sin(elapsed * 1.5 + i);
        context.globalAlpha = brightness;
        context.fillStyle = '#f5faff';
        context.fillRect(x, y, 1.3, 1.3);
        if (i % 29 === 0) {
          context.fillRect(x - 4, y, 9, .65);
          context.fillRect(x, y - 4, .65, 9);
        }
      }
      context.globalAlpha = 1;
    }
    context.save();
    context.rotate(roll);

    // Perspective divide for an inclined orbital plane with vertical dispersion.
    function project(distance, angle, altitude = 0) {
      const depth = distance * Math.sin(angle);
      const scale = 1 / (1 - depth * .16);
      return {
        x: distance * Math.cos(angle) * radius * scale,
        y: (depth * incline + altitude) * radius * scale,
        scale,
      };
    }

    const starLayer = (front) => {
      for (const star of stars) {
        const angle = star.angle + elapsed * star.speed + pan * .12;
        if ((Math.sin(angle) > 0) !== front) continue;
        const point = project(star.radius, angle, star.altitude);
        const size = star.size * point.scale;
        context.fillStyle = colors[star.color];
        context.fillRect(point.x, point.y, size, size);
      }
    };

    for (const distance of [.48, .77, 1, 1.32, 1.65, 2]) {
      context.beginPath();
      for (let i = 0; i <= 128; i++) {
        const point = project(distance, i * turn / 128);
        context.lineTo(point.x, point.y);
      }
      context.strokeStyle = night ? '#a3bfee55' : '#536f8a42';
      context.lineWidth = .8;
      context.stroke();
    }

    function bands(front) {
      for (let i = 0; i < 54; i++) {
        const distance = core * (1.22 + i * .039);
        const start = front ? 0 : Math.PI;
        context.beginPath();
        context.ellipse(0, 0, distance, distance * incline * .68, 0, start, start + Math.PI);
        context.strokeStyle = i % 4 === 0 ? '#ecffffbb' : '#439baf32';
        context.lineWidth = i % 4 === 0 ? 1.1 : .7;
        context.stroke();
      }
    }

    starLayer(false);
    bands(false);
    drawCore(context, core, elapsed);
    bands(true);
    starLayer(true);
    context.restore();

    // Separate near and far lanes leave enough room for operable skill labels.
    nodes.forEach((node, index) => {
      const [phase, distance, diameter] = orbits[index];
      const orbit = compact ? .8 + (distance - .68) * .62 : distance;
      // Bounded differences in angular speed prevent planets overtaking one another.
      const angle = phase * turn / 360 + elapsed * .048 + pan * .1
        + (1 - orbit) * .25 * Math.sin(elapsed * .17);
      const depth = Math.sin(angle);
      const perspective = 1 + depth * .12;
      const scale = perspective * diameter;
      const x = radius * orbit * Math.cos(angle) * perspective;
      const y = height * (.15 + orbit * .21) * depth + x * roll + tilt * depth * 18;
      node.style.transform = `translate(-50%, -50%) translate3d(${x}px, ${y}px, 0)`;
      node.style.setProperty('--planet-size', scale);
      node.style.zIndex = String(Math.round(12 + depth * 10));
      const cluster = Math.min(72, width * .138) * scale;
      for (let j = 0; j < 36; j++) {
        const theta = j * 2.4 + elapsed * .23;
        const distance = cluster * (.5 + .6 * (j * .37 % 1));
        const dx = x + Math.cos(theta) * distance;
        const dy = y + Math.sin(theta) * distance * .48;
        context.beginPath();
        context.moveTo(x, y);
        context.lineTo(dx, dy);
        context.strokeStyle = night ? '#a6dfff55' : '#53637c38';
        context.stroke();
        context.fillStyle = night ? '#d1f5ffbb' : j % 5 ? '#53637c66' : '#354f65bb';
        context.beginPath();
        context.arc(dx, dy, scale * (j % 4 === 0 ? 2.7 : 1.2), 0, turn);
        context.fill();
      }
    });
  }

  function tick(now) {
    const delta = Math.min((now - previous) / 1000, .05);
    previous = now;
    elapsed += delta;
    pan += (targetPan - pan) * .065;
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
  const changes = new MutationObserver(() => {
    draw();
    sync();
  });
  const move = (event) => {
    targetPan = (event.clientX - stage.getBoundingClientRect().left) / width - .5;
    if (height) pointer = ((event.clientY - stage.getBoundingClientRect().top) / height - .5) * .7;
  };
  const reset = () => {
    pointer = 0;
    targetPan = 0;
  };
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
  changes.observe(stage, { attributes: true, attributeFilter: ['data-paused', 'data-night'] });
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
