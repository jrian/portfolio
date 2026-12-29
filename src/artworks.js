// Original procedural concept covers. No third-party project media is used.
const TAU = Math.PI * 2;
function text(ctx, value, x, y, size, color, weight = 700) {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px "Manrope Variable", sans-serif`;
  ctx.fillText(value, x, y);
}
function ellipse(ctx, x, y, rx, ry, color) {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.fillStyle = color; ctx.fill();
}
function grain(ctx, w, h, seed = 42) {
  // Seeded, cached texture; not rebuilt on every animation frame.
  const texture = document.createElement('canvas'); texture.width = w; texture.height = h;
  const g = texture.getContext('2d'); const data = g.createImageData(w, h);
  let v = seed;
  for (let i = 0; i < data.data.length; i += 4) {
    v = (v * 1664525 + 1013904223) >>> 0;
    const c = v >>> 24;
    data.data[i] = c; data.data[i + 1] = c; data.data[i + 2] = c; data.data[i + 3] = 18;
  }
  g.putImageData(data, 0, 0); return texture;
}
function landscape(ctx, w, h, phase) {
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#8b8caa'); sky.addColorStop(.43, '#dbaca7'); sky.addColorStop(.75, '#f0c9ad'); sky.addColorStop(1, '#b97f6e');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);
  const sx = w * .57, sy = h * .43 + Math.sin(phase) * 8, r = Math.min(w * .205, h * .215);
  const halo = ctx.createRadialGradient(sx, sy, r * .8, sx, sy, r * 1.7);
  halo.addColorStop(0, 'rgba(255,222,183,.25)'); halo.addColorStop(1, 'rgba(255,222,183,0)');
  ellipse(ctx, sx, sy, r * 1.7, r * 1.7, halo);
  const planet = ctx.createRadialGradient(sx - r * .35, sy - r * .4, r * .05, sx + r * .2, sy + r * .2, r * 1.25);
  planet.addColorStop(0, '#f7e5c7'); planet.addColorStop(.58, '#d3a7a0'); planet.addColorStop(1, '#84647a');
  ellipse(ctx, sx, sy, r, r, planet);
  for (let i = 0; i < 7; i++) {
    const y = h * (.65 + i * .053);
    ctx.beginPath(); ctx.moveTo(-20, y);
    ctx.bezierCurveTo(w * .18, y - h * .12, w * .25, y + h * .10, w * .49, y - h * .035);
    ctx.bezierCurveTo(w * .73, y - h * .2 + i * 12, w * .83, y + h * .05, w + 20, y - h * .03);
    ctx.lineTo(w + 20, h); ctx.lineTo(-20, h); ctx.closePath();
    const ridge = ctx.createLinearGradient(0, y - h * .1, 0, y + h * .13);
    ridge.addColorStop(0, ['#b67f80', '#c28b83', '#d39d8a', '#b48075', '#9e6a65', '#865a58', '#704d51'][i]);
    ridge.addColorStop(1, ['#d29a91', '#ddaa97', '#bd8476', '#ac796a', '#885c58', '#71494a', '#65444a'][i]);
    ctx.fillStyle = ridge; ctx.fill();
  }
}
function door(ctx, w, h, phase) {
  const sky = ctx.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, '#326f88'); sky.addColorStop(.62, '#91c8c9'); sky.addColorStop(1, '#d5e3d3');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);
  const ground = ctx.createLinearGradient(0, h * .63, 0, h); ground.addColorStop(0, '#b7cdbe'); ground.addColorStop(1, '#6a9d9a');
  ctx.fillStyle = ground; ctx.fillRect(0, h * .64, w, h * .36);
  const x = w * .47, y = h * .25, dw = w * .25, dh = h * .5, depth = w * .055;
  ctx.fillStyle = '#397578'; ctx.beginPath(); ctx.moveTo(x, y + dh); ctx.lineTo(x + dw, y + dh); ctx.lineTo(w * .97, h * .99); ctx.lineTo(w * .45, h * .99); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#d9dfcc'; ctx.fillRect(x - 14, y - 14, dw + 28, dh + 28);
  ctx.fillStyle = '#789a90'; ctx.beginPath(); ctx.moveTo(x + dw + 14, y - 14); ctx.lineTo(x + dw + 14 + depth, y - 14 - depth * .5); ctx.lineTo(x + dw + 14 + depth, y + dh - depth * .5); ctx.lineTo(x + dw + 14, y + dh + 14); ctx.closePath(); ctx.fill();
  const inside = ctx.createLinearGradient(x, y, x, y + dh); inside.addColorStop(0, '#e99871'); inside.addColorStop(.56, '#f4c7a0'); inside.addColorStop(1, '#b58468');
  ctx.fillStyle = inside; ctx.fillRect(x, y, dw, dh);
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, dw, dh); ctx.clip();
  ellipse(ctx, x + dw * .64, y + dh * .43 + Math.sin(phase) * 4, dw * .22, dw * .22, '#f9e2b7');
  ctx.fillStyle = '#c39477'; ctx.beginPath(); ctx.moveTo(x, y + dh * .72); ctx.quadraticCurveTo(x + dw * .5, y + dh * .52, x + dw, y + dh * .78); ctx.lineTo(x + dw, y + dh); ctx.lineTo(x, y + dh); ctx.fill(); ctx.restore();
  const glow = ctx.createLinearGradient(x, y + dh, x - dw * .6, h); glow.addColorStop(0, 'rgba(255,207,140,.35)'); glow.addColorStop(1, 'rgba(255,207,140,0)');
  ctx.fillStyle = glow; ctx.beginPath(); ctx.moveTo(x, y + dh); ctx.lineTo(x + dw, y + dh); ctx.lineTo(x + dw * .9, h); ctx.lineTo(x - dw * .8, h); ctx.fill();
}
function type(ctx, w, h, phase) {
  ctx.fillStyle = '#e95830'; ctx.fillRect(0, 0, w, h);
  ctx.save(); ctx.translate(w * .51, h * .55); ctx.rotate(-.42 + phase * .1);
  for (let i = 15; i >= 0; i--) {
    const rx = w * .33 + Math.sin(i * .22 + phase) * 9, ry = h * .31;
    ctx.beginPath(); ctx.ellipse(0, (i - 7) * 5, rx, ry, 0, 0, TAU);
    ctx.strokeStyle = i % 2 ? '#1f2925' : '#f4d9b5'; ctx.lineWidth = 8; ctx.stroke();
  }
  ctx.restore();
  ctx.save(); ctx.translate(w * .5, h * .62); ctx.rotate(-.12);
  ctx.textAlign = 'center'; text(ctx, 'F', -w * .25, 0, w * .27, '#f6e9ca', 800); text(ctx, '&', w * .01, h * .12, w * .23, '#f6e9ca', 750); text(ctx, 'F', w * .27, 0, w * .27, '#f6e9ca', 800); ctx.restore();
  text(ctx, 'MAKE IT MOVE.', w * .045, h * .86, w * .022, '#f6e9ca', 650);
}
function echo(ctx, w, h, phase) {
  ctx.fillStyle = '#25275f'; ctx.fillRect(0, 0, w, h);
  ctx.save(); ctx.translate(w * .52, h * .62); ctx.rotate(-.35);
  for (let i = 22; i > 0; i--) {
    const wave = Math.sin(phase + i * .12);
    ctx.beginPath(); ctx.ellipse(wave * w * .035, 0, i * w * .026, i * h * .014, 0, 0, TAU);
    ctx.strokeStyle = i % 3 ? '#f2a75b' : '#f2d59c'; ctx.lineWidth = Math.max(2, w * .006); ctx.stroke();
  }
  ctx.restore();
}
const painters = { type, echo, landscape, door };

export function mountArtwork(host, project, { interactive = false } = {}) {
  let disposed = false, impl, observer, motionQuery = matchMedia('(prefers-reduced-motion: reduce)');
  const canvas = document.createElement('canvas'); canvas.setAttribute('aria-hidden', 'true'); host.append(canvas);
  const ready = (async () => {
    if (project.category === '3d') {
      try {
        const { createThreeArtwork } = await import('./three-art.js');
        if (disposed) return;
        impl = createThreeArtwork(canvas, project.art, { interactive, reduced: motionQuery.matches });
      } catch (error) {
        console.warn('WebGL unavailable; displaying a geometric fallback.', error);
        const fallback = document.createElement('canvas'); canvas.replaceWith(fallback);
        const ctx = fallback.getContext('2d'); fallback.width = 1000; fallback.height = 700;
        ctx.fillStyle = project.color; ctx.fillRect(0, 0, 1000, 700);
        ctx.lineWidth = 60; ctx.strokeStyle = '#eee8d8'; ctx.beginPath(); ctx.ellipse(500, 390, 240, 150, -.5, 0, TAU); ctx.stroke();
        return;
      }
    } else {
      const ctx = canvas.getContext('2d'); const w = 1100, h = Math.round(w / Math.max(.8, host.clientWidth / Math.max(1, host.clientHeight)));
      canvas.width = w; canvas.height = h; const noise = grain(ctx, w, h);
      const draw = (phase = 0) => { painters[project.art](ctx, w, h, phase); ctx.drawImage(noise, 0, 0); };
      let raf, start, moving = false;
      impl = {
        play() { if (moving || motionQuery.matches) return; moving = true; start = performance.now(); const loop = (now) => { if (!moving) return; draw((now - start) / 1200); raf = requestAnimationFrame(loop); }; raf = requestAnimationFrame(loop); },
        pause() { moving = false; cancelAnimationFrame(raf); },
        dispose() { this.pause(); },
      };
      draw();
    }
    if (disposed) { impl?.dispose(); return; }
    observer = new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) impl.pause(); else if (interactive && !motionQuery.matches) impl.play(); }, { threshold: .05 });
    observer.observe(host);
    if (interactive) impl.play();
  })();
  const play = () => { if (!motionQuery.matches) impl?.play(); }, pause = () => { if (!interactive) impl?.pause(); };
  host.parentElement.addEventListener('pointerenter', play); host.parentElement.addEventListener('pointerleave', pause);
  const preferenceChanged = () => { if (motionQuery.matches) impl?.pause(); };
  motionQuery.addEventListener('change', preferenceChanged);
  return { ready, dispose() { disposed = true; observer?.disconnect(); impl?.dispose(); host.parentElement?.removeEventListener('pointerenter', play); host.parentElement?.removeEventListener('pointerleave', pause); motionQuery.removeEventListener('change', preferenceChanged); } };
}
