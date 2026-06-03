/* ============================================================
   TOGGLE STEPS (ACCORDION)
============================================================ */
function toggleStep(header) {
  const step = header.closest('.step');
  step.classList.toggle('open');
}

/* ============================================================
   SISTEMA DE ABAS (TABS)
============================================================ */
function openTab(event, tabId) {
  const container = event.target.closest('.tabs-container');
  // Desativa todos os botões e painéis dentro do mesmo container
  container.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  container.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
  // Ativa o clicado
  event.target.classList.add('active');
  const pane = container.querySelector('#' + tabId);
  if (pane) pane.classList.add('active');
}

/* ============================================================
   BOTÃO DE COPIAR CÓDIGO
============================================================ */
function copyCode(btn) {
  const pre = btn.closest('.code-block').querySelector('pre');
  const text = pre.innerText || pre.textContent;
  navigator.clipboard.writeText(text).then(() => {
    btn.textContent = '✅ Copiado!';
    btn.classList.add('copied');
    setTimeout(() => {
      btn.textContent = '📋 Copiar';
      btn.classList.remove('copied');
    }, 2000);
  }).catch(() => {
    // Fallback para navegadores sem suporte
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    btn.textContent = '✅ Copiado!';
    setTimeout(() => { btn.textContent = '📋 Copiar'; }, 2000);
  });
}

/* ============================================================
   BARRA DE PROGRESSO (CHECKLIST)
============================================================ */
function updateProgress() {
  const checks = document.querySelectorAll('.checklist input[type="checkbox"]');
  const total = checks.length;
  const done = [...checks].filter(c => c.checked).length;
  const pct = Math.round((done / total) * 100);
  document.getElementById('progress-fill').style.width = pct + '%';
  document.getElementById('progress-pct').textContent = pct + '%';
}

/* ============================================================
   BOTÃO VOLTAR AO TOPO
============================================================ */
const backTop = document.getElementById('back-top');
window.addEventListener('scroll', () => {
  if (window.scrollY > 400) backTop.classList.add('visible');
  else backTop.classList.remove('visible');
});

/* ============================================================
   DESTAQUE DE NAVEGAÇÃO LATERAL (SCROLL SPY)
============================================================ */
const sections = document.querySelectorAll('[id^="fase"], #topologia, #hero, #entrega');
const navItems = document.querySelectorAll('.nav-item');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === '#' + id) {
          item.classList.add('active');
        }
      });
    }
  });
}, {
  rootMargin: '-20% 0px -70% 0px'
});

sections.forEach(s => observer.observe(s));

/* ============================================================
   ANIMAÇÃO DOS STEPS AO ENTRAR NA TELA
============================================================ */
const stepObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.05 });

document.querySelectorAll('.step').forEach(step => {
  step.style.opacity = '0';
  step.style.transform = 'translateY(12px)';
  step.style.transition = 'opacity .4s ease, transform .4s ease';
  stepObserver.observe(step);
});
