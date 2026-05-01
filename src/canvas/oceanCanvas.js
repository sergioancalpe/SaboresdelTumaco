export function initOceanCanvas(scene) {
  const cv = document.createElement('canvas');
  cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block';
  scene.appendChild(cv);

  const ctx = cv.getContext('2d');
  let W, H, t = 0;

  function resize() {
    W = cv.width = scene.offsetWidth;
    H = cv.height = scene.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const pts = Array.from({ length: 300 }, () => ({
    x: Math.random(), y: Math.random(),
    r: .8 + Math.random() * 2.4,
    vy: .00007 + Math.random() * .00019,
    vx: (Math.random() - .5) * .00006,
    ph: Math.random() * Math.PI * 2,
    pf: .4 + Math.random() * 1.5,
    big: Math.random() < .14,
    hue: Math.random() < .7 ? 180 : (Math.random() < .5 ? 164 : 200),
  }));

  const jelly = Array.from({ length: 7 }, () => ({
    x: .08 + Math.random() * .84, y: .08 + Math.random() * .75,
    r: 55 + Math.random() * 95,
    vy: .00003 + Math.random() * .00008,
    ph: Math.random() * Math.PI * 2,
    al: .022 + Math.random() * .042,
    hue: [178, 164, 194, 148][Math.floor(Math.random() * 4)],
  }));

  const rays = Array.from({ length: 5 }, (_, i) => ({
    x: .12 + i * .17 + (Math.random() - .5) * .06,
    w: .016 + Math.random() * .026,
    al: .04 + Math.random() * .065,
    sp: .0003 + Math.random() * .0004,
    ph: Math.random() * Math.PI * 2,
    ln: (Math.random() - .5) * .06,
  }));

  const bubs = Array.from({ length: 45 }, () => ({
    x: Math.random(), y: .45 + Math.random() * .55,
    r: 1 + Math.random() * 3.8,
    vy: .0003 + Math.random() * .0009,
    wx: (Math.random() - .5) * .003,
    wph: Math.random() * Math.PI * 2,
    al: .14 + Math.random() * .32,
  }));

  function frame() {
    ctx.clearRect(0, 0, W, H);

    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0,   '#010D1A');
    bg.addColorStop(.15, '#010B14');
    bg.addColorStop(.4,  '#010810');
    bg.addColorStop(.7,  '#01060C');
    bg.addColorStop(1,   '#010408');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const st = ctx.createLinearGradient(0, 0, 0, H * .22);
    st.addColorStop(0, 'rgba(0,80,140,0.16)');
    st.addColorStop(1, 'transparent');
    ctx.fillStyle = st;
    ctx.fillRect(0, 0, W, H * .22);

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    rays.forEach(ray => {
      const cx = ray.x * W + Math.sin(t * ray.sp * 6 + ray.ph) * W * .03;
      const tw = ray.w * W, bw = tw * 2.8, ln = ray.ln * W;
      const rg = ctx.createLinearGradient(0, 0, 0, H * .86);
      const a = ray.al * (.7 + Math.sin(t * ray.sp * 8 + ray.ph) * .3);
      rg.addColorStop(0,   `rgba(38,175,255,${a})`);
      rg.addColorStop(.4,  `rgba(18,138,220,${a * .5})`);
      rg.addColorStop(1,   'rgba(0,80,180,0)');
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.moveTo(cx - tw / 2, 0);
      ctx.lineTo(cx + tw / 2, 0);
      ctx.lineTo(cx + bw / 2 + ln, H * .86);
      ctx.lineTo(cx - bw / 2 + ln, H * .86);
      ctx.closePath();
      ctx.fill();
    });
    ctx.restore();

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    jelly.forEach(jl => {
      jl.y -= jl.vy;
      if (jl.y < -.15) { jl.y = 1.1; jl.x = .05 + Math.random() * .9; }
      const jx = jl.x * W, jy = jl.y * H;
      const pulse = .55 + Math.sin(t * .8 + jl.ph) * .45;
      const rr = jl.r * pulse;
      const jg = ctx.createRadialGradient(jx, jy, 0, jx, jy, rr);
      jg.addColorStop(0,   `hsla(${jl.hue},100%,75%,${jl.al * pulse})`);
      jg.addColorStop(.42, `hsla(${jl.hue},100%,55%,${jl.al * .5 * pulse})`);
      jg.addColorStop(1,   `hsla(${jl.hue},100%,40%,0)`);
      ctx.fillStyle = jg;
      ctx.beginPath();
      ctx.arc(jx, jy, rr, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    pts.forEach(p => {
      p.y -= p.vy;
      p.x += p.vx + Math.sin(t * .6 + p.ph) * .00014;
      if (p.y < -.02) { p.y = 1.02; p.x = Math.random(); }
      if (p.x < 0) p.x = 1;
      if (p.x > 1) p.x = 0;
      const pulse = .45 + Math.sin(t * p.pf + p.ph) * .55;
      const al = pulse * (p.big ? .82 : .58);
      const rad = p.r * (p.big ? 1 + pulse * .5 : 1);
      const px = p.x * W, py = p.y * H;
      const pg = ctx.createRadialGradient(px, py, 0, px, py, rad * 4);
      pg.addColorStop(0,   `hsla(${p.hue},100%,80%,${al})`);
      pg.addColorStop(.35, `hsla(${p.hue},100%,65%,${al * .38})`);
      pg.addColorStop(1,   `hsla(${p.hue},100%,50%,0)`);
      ctx.fillStyle = pg;
      ctx.beginPath();
      ctx.arc(px, py, rad * 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = `rgba(200,255,255,${al * .9})`;
      ctx.beginPath();
      ctx.arc(px, py, rad * .55, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();

    ctx.save();
    bubs.forEach(b => {
      b.y -= b.vy;
      b.x += Math.sin(t * 2 + b.wph) * b.wx;
      if (b.y < -.02) { b.y = 1.0; b.x = Math.random(); }
      const bx = b.x * W, by = b.y * H;
      ctx.beginPath();
      ctx.arc(bx, by, b.r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(155,228,255,${b.al})`;
      ctx.lineWidth = .8;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(bx - b.r * .3, by - b.r * .3, b.r * .25, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${b.al * .55})`;
      ctx.fill();
    });
    ctx.restore();

    for (let wi = 0; wi < 3; wi++) {
      ctx.beginPath();
      const y0 = H * .055;
      ctx.moveTo(0, y0);
      for (let x = 0; x <= W; x += 6) {
        ctx.lineTo(x, y0 + Math.sin(x * .009 + t * (1.1 + wi * .28) + wi * 1.1) * 7 + Math.sin(x * .017 - t * (.7 + wi * .18) + wi * .7) * 4);
      }
      ctx.strokeStyle = `rgba(0,229,255,${0.06 - wi * .016})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    const hl = H * .05;
    const hg = ctx.createLinearGradient(0, hl - 6, 0, hl + 6);
    hg.addColorStop(0,   'rgba(0,180,255,0)');
    hg.addColorStop(.5,  'rgba(0,200,255,0.14)');
    hg.addColorStop(1,   'rgba(0,150,200,0)');
    ctx.fillStyle = hg;
    ctx.fillRect(0, hl - 6, W, 12);

    t += .016;
    requestAnimationFrame(frame);
  }

  frame();
}
