const film = document.querySelector('[data-scroll-film]');
const stage = film.querySelector('.film-stage');
const video = film.querySelector('video');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const narrowScreen = window.matchMedia('(max-width: 759px)');
let observer;
let animationFrame = 0;
let requestedSource = '';
let videoRequest;
let videoUrl;
let active = false;

function updateFrame() {
  animationFrame = 0;
  const travel = film.offsetHeight - stage.offsetHeight;
  if (!active || travel <= 0 || !Number.isFinite(video.duration)) return;

  const progress = Math.min(1, Math.max(0, -film.getBoundingClientRect().top / travel));
  const time = progress * Math.max(0, video.duration - 0.05);
  film.style.setProperty('--scroll-progress', progress.toFixed(3));
  if (!video.seeking && Math.abs(video.currentTime - time) > 0.04) {
    video.currentTime = time;
  }
}

function requestFrame() {
  if (active && !animationFrame) animationFrame = requestAnimationFrame(updateFrame);
}

function releaseVideo() {
  videoRequest?.abort();
  if (video.hasAttribute('src')) {
    video.removeAttribute('src');
    video.load();
  }
  if (videoUrl) URL.revokeObjectURL(videoUrl);
  videoUrl = undefined;
}

async function loadVideo() {
  const source = narrowScreen.matches ? video.dataset.mobile : video.dataset.desktop;
  if (source === requestedSource) return;

  film.classList.remove('has-frame');
  releaseVideo();
  requestedSource = source;
  const request = new AbortController();
  videoRequest = request;

  try {
    const response = await fetch(source, { signal: request.signal });
    if (!response.ok) throw new Error('O vídeo não está disponível.');
    const file = await response.blob();
    if (request.signal.aborted) return;
    videoUrl = URL.createObjectURL(file);
    video.preload = 'auto';
    video.src = videoUrl;
  } catch {
    if (!request.signal.aborted) usePoster();
  }
}

function usePoster() {
  active = false;
  observer?.disconnect();
  film.classList.remove('is-interactive', 'has-frame');
  requestedSource = '';
  releaseVideo();
}

function setupFilm() {
  if (reducedMotion.matches || navigator.connection?.saveData || !('IntersectionObserver' in window) ||
      !video.canPlayType('video/mp4; codecs="avc1.42E01E"')) {
    usePoster();
    return;
  }

  active = true;
  film.classList.add('is-interactive');
  observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      loadVideo();
      observer.disconnect();
    }
  }, { rootMargin: '300px 0px' });
  observer.observe(film);
}

video.addEventListener('loadeddata', () => {
  if (!active) return;
  requestFrame();
  film.classList.add('has-frame');
});
video.addEventListener('seeked', requestFrame);
video.addEventListener('error', usePoster);
window.addEventListener('scroll', requestFrame, { passive: true });
window.addEventListener('resize', requestFrame);
narrowScreen.addEventListener('change', () => {
  if (active && requestedSource) loadVideo();
});
reducedMotion.addEventListener('change', setupFilm);
setupFilm();
