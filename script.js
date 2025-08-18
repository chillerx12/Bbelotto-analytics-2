document.addEventListener('DOMContentLoaded', () => {
  // KPI sparkline with DPR scaling
  const el = document.getElementById('kpiChart');
  const c = document.createElement('canvas');
  el.appendChild(c);

  const draw = () => {
    const dpr = window.devicePixelRatio || 1;
    const w = el.offsetWidth || 320;
    const h = 160;
    c.style.width = w + 'px';
    c.style.height = h + 'px';
    c.width = Math.round(w * dpr);
    c.height = Math.round(h * dpr);
    const ctx = c.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const n = 28, pad = 10;
    const vals = Array.from({length:n}, (_,i)=> (Math.sin(i/3)+1)*50 + 20 + (Math.random()*18));
    const max = Math.max(...vals), min = Math.min(...vals);

    ctx.lineWidth = 2;
    ctx.beginPath();
    vals.forEach((v,i) => {
      const x = pad + i*( (w-2*pad)/(n-1) );
      const y = h - pad - ( (v-min)/(max-min) )*(h-2*pad);
      i===0 ? ctx.moveTo(x,y) : ctx.lineTo(x,y);
    });
    ctx.strokeStyle = 'rgba(255,255,255,.9)';
    ctx.stroke();
  };
  draw();
  window.addEventListener('resize', () => { clearTimeout(window.__rz); window.__rz = setTimeout(draw, 120); });

  // YoY
  const yoy = document.getElementById('yoy');
  if (yoy) yoy.textContent = `+${(Math.random()*8 + 8).toFixed(1)}%`;

  // Contact form -> mailto
  const form = document.getElementById('contactForm');
  if (form) form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const subject = encodeURIComponent('Anfrage: Belotto Analytics');
    const body = encodeURIComponent(
      `Name: ${data.get('name')}\nFirma: ${data.get('company')||'-'}\nE-Mail: ${data.get('email')}\n\nNachricht:\n${data.get('message')}`
    );
    window.location.href = `mailto:hello@belotto-analytics.com?subject=${subject}&body=${body}`;
  });

  // One-pager download
  const dl = document.getElementById('downloadOnePager');
  if (dl) dl.addEventListener('click', () => { window.location.href = '/assets/belotto-onepager.pdf'; });

  // Mobile nav toggle
  const toggle = document.querySelector('.nav__toggle');
  const navContainer = document.querySelector('.nav');
  if (toggle && navContainer) {
    toggle.addEventListener('click', () => {
      const open = navContainer.classList.toggle('nav--open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
});
