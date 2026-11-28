// 최종 자료가 준비되면 빈 문자열 안에 파일 경로 또는 공개 URL을 입력합니다.
const links = {
  code: 'https://github.com/gofltms33-maker/Team-9_K-driver',
  pdf: 'https://1drv.ms/b/c/35F91CA89AD2C688/IQDmQJYrEUs8R6uqxB4coMufAa-Q6R_OXdXAMj-7nPfgj2g?e=AIstNi', // 예: 'presentation.pdf'
  full: 'videos/full.mp4', // 예: 'videos/full.mp4'
  s1: 'videos/s1.mp4', // 예: 'videos/s1.mp4'
  s2: 'videos/s2.mp4',
  s3: 'videos/s3.mp4',
  s4: 'videos/s4.mp4'
};
for (const [key,label] of [['code','Code'],['pdf','PDF']]) {
  if (!links[key]) continue;
  const old = document.getElementById(`${key}-link`);
  const a = document.createElement('a');
  a.href = links[key]; a.textContent = `${label} ↗`;
  a.target = '_blank'; a.rel = 'noopener'; old.replaceWith(a);
}
for (const key of ['full','s1','s2','s3','s4']) {
  if (!links[key]) continue;
  const slot = document.getElementById(`${key}-media`);
  const video = document.createElement('video');
  video.src = links[key]; video.controls = true; video.preload = 'metadata'; video.playsInline = true;
  if (key !== 'full') {
    video.autoplay = true; video.loop = true; video.defaultMuted = true; video.muted = true;
  }
  slot.append(video); slot.hidden = false;
  if (key === 'full') document.getElementById('video-status').hidden = true;
}

// Expand each road comparison card in the current page.
const roadZoom = document.getElementById('road-zoom');
const roadZoomContent = roadZoom.querySelector('.road-zoom-content');
let activeRoadCard = null;
function openRoadCard(card) {
  if (roadZoom.open) return;
  const expanded = card.cloneNode(true);
  for (const attr of ['role','tabindex','aria-haspopup','aria-expanded','aria-label']) expanded.removeAttribute(attr);
  expanded.querySelectorAll('img').forEach(img => img.loading = 'eager');
  roadZoomContent.replaceChildren(expanded);
  activeRoadCard = card;
  card.setAttribute('aria-expanded','true');
  roadZoom.showModal();
}
for (const card of document.querySelectorAll('.road-gallery .road-case')) {
  card.setAttribute('role','button');
  card.tabIndex = 0;
  card.setAttribute('aria-haspopup','dialog');
  card.setAttribute('aria-expanded','false');
  card.setAttribute('aria-label',`${card.querySelector('h4').textContent} 확대`);
  card.addEventListener('click', () => openRoadCard(card));
  card.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openRoadCard(card);
    }
  });
}
roadZoomContent.addEventListener('click', () => roadZoom.close());
roadZoom.querySelector('.road-zoom-close').addEventListener('click', () => roadZoom.close());
roadZoom.addEventListener('click', event => {
  if (event.target === roadZoom) roadZoom.close();
});
roadZoom.addEventListener('close', () => {
  roadZoomContent.replaceChildren();
  if (activeRoadCard) {
    activeRoadCard.setAttribute('aria-expanded','false');
    activeRoadCard.focus({preventScroll:true});
    activeRoadCard = null;
  }
});
