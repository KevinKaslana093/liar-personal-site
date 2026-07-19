const body = document.body;
const switchButton = document.querySelector('#truthSwitch');
const copy = {
  truth: {
    intro: '我是一个创作者。Liar 来自我喜欢的角色和他的潇洒，也来自生活里那些无伤大雅、最终让双方都笑起来的小玩笑。',
    place: '创作者 / Liar', belief: '快乐值得被认真设计', status: 'CREATOR', label: '玩笑模式'
  },
  lie: {
    intro: '其实我是从未来退休回来的超级创作者。霓虹是我发明的，零点以后也归我管——这句当然是玩笑。',
    place: '未来 / 临时驻地', belief: '好玩的故事会自己长大', status: 'PROBABLY HUMAN', label: '认真模式'
  }
};

switchButton.addEventListener('click', () => {
  const active = body.classList.toggle('lie-mode');
  const mode = active ? copy.lie : copy.truth;
  switchButton.setAttribute('aria-pressed', active);
  document.querySelector('.truth-copy').textContent = mode.intro;
  document.querySelector('.place-copy').textContent = mode.place;
  document.querySelector('.belief-copy').textContent = mode.belief;
  document.querySelector('.status-word').textContent = mode.status;
  document.querySelector('.switch-copy').textContent = mode.label;
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const dot = document.querySelector('.cursor-dot');
window.addEventListener('pointermove', e => {
  dot.style.left = `${e.clientX}px`;
  dot.style.top = `${e.clientY}px`;
});
document.querySelectorAll('a,button').forEach(el => {
  el.addEventListener('mouseenter', () => { dot.style.width='30px'; dot.style.height='30px'; });
  el.addEventListener('mouseleave', () => { dot.style.width='12px'; dot.style.height='12px'; });
});

const card = document.querySelector('[data-tilt]');
if (card) {
  card.addEventListener('pointermove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX-r.left)/r.width-.5;
    const y = (e.clientY-r.top)/r.height-.5;
    card.style.transform = `perspective(800px) rotateY(${x*8}deg) rotateX(${-y*8}deg) rotate(2deg)`;
  });
  card.addEventListener('pointerleave', () => card.style.transform='rotate(2deg)');
}

const wechatButton = document.querySelector('[data-copy]');
if (wechatButton) {
  wechatButton.addEventListener('click', async () => {
    const value = wechatButton.dataset.copy;
    try {
      await navigator.clipboard.writeText(value);
      wechatButton.querySelector('b').textContent = '已复制';
      document.querySelector('.contact-feedback').textContent = `微信号 ${value} 已复制。`;
    } catch {
      document.querySelector('.contact-feedback').textContent = `微信号：${value}`;
    }
  });
}
