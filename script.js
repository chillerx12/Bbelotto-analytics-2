document.addEventListener('DOMContentLoaded', () => {
  // Simple KPI sparkline with canvas
  const el = document.getElementById('kpiChart');
  const c = document.createElement('canvas');
  c.width = el.clientWidth || 320;
  c.height = el.clientHeight || 180;
  el.appendChild(c);
  const ctx = c.getContext('2d');
  const n = 28;
  const vals = Array.from({length:n}, (_,i)=> (Math.sin(i/3)+1)*50 + 20 + (Math.random()*18));
  const max = Math.max(...vals), min = Math.min(...vals);
  const pad = 10;
  ctx.lineWidth = 2;
  ctx.beginPath();
  vals.forEach((v,i) => {
    const x = pad + i*( (c.width-2*pad)/(n-1) );
    const y = c.height - pad - ( (v-min)/(max-min) )*(c.height-2*pad);
    i===0 ? ctx.moveTo(x,y) : ctx.lineTo(x,y);
  });
  ctx.strokeStyle = 'rgba(255,255,255,.9)';
  ctx.stroke();

  // Fake YoY number
  const yoy = document.getElementById('yoy');
  const change = (Math.random()*8 + 8).toFixed(1);
  yoy.textContent = `+${change}%`;

  // Contact form -> mailto
  const form = document.getElementById('contactForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get('name');
    const company = data.get('company') || '-';
    const email = data.get('email');
    const message = data.get('message');
    const subject = encodeURIComponent('Anfrage: Belotto Analytics');
    const body = encodeURIComponent(`Name: ${name}\nFirma: ${company}\nE-Mail: ${email}\n\nNachricht:\n${message}`);
    window.location.href = `mailto:hello@belotto-analytics.com?subject=${subject}&body=${body}`;
  });

  // One-pager download
  const dl = document.getElementById('downloadOnePager');
  if (dl) dl.addEventListener('click', () => {
    window.location.href = '/assets/belotto-onepager.pdf';
  });
});
