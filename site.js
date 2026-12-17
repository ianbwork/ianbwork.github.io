const featured = document.querySelector('.feature');
if (featured) {
  const slides = [...featured.querySelectorAll('figure')];
  const controls = featured.querySelector('.slide-controls');
  const counter = controls.querySelector('output');
  let active = 0;

  function selectSlide(index) {
    active = (index + slides.length) % slides.length;
    slides.forEach((slide, position) => { slide.hidden = position !== active; });
    counter.textContent = String(active + 1).padStart(2, '0') + ' / ' + String(slides.length).padStart(2, '0');
  }

  controls.hidden = false;
  controls.querySelector('.prev').addEventListener('click', () => selectSlide(active - 1));
  controls.querySelector('.next').addEventListener('click', () => selectSlide(active + 1));
  selectSlide(0);
}

const viewer = document.querySelector('#viewer');
if (viewer && typeof viewer.showModal === 'function') {
  const photos = [...document.querySelectorAll('.gallery a')];
  const image = viewer.querySelector('img');
  const caption = viewer.querySelector('.view-caption');
  const counter = viewer.querySelector('.view-count');
  let current = 0;
  let origin;
  let touchX;

  function display(index) {
    current = (index + photos.length) % photos.length;
    const source = photos[current];
    image.src = source.href;
    image.alt = source.querySelector('img').alt;
    caption.textContent = image.alt;
    counter.textContent = (current + 1) + ' / ' + photos.length;
  }

  photos.forEach((photo, index) => photo.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    origin = photo;
    display(index);
    viewer.showModal();
    document.body.classList.add('modal-open');
  }));

  viewer.querySelector('.close').addEventListener('click', () => viewer.close());
  viewer.querySelector('.prev').addEventListener('click', () => display(current - 1));
  viewer.querySelector('.next').addEventListener('click', () => display(current + 1));
  viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      display(current + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  image.addEventListener('touchstart', event => { touchX = event.changedTouches[0].clientX; }, {passive:true});
  image.addEventListener('touchend', event => {
    const distance = event.changedTouches[0].clientX - touchX;
    if (Math.abs(distance) > 65) display(current + (distance < 0 ? 1 : -1));
  }, {passive:true});
  viewer.addEventListener('close', () => {
    document.body.classList.remove('modal-open');
    origin?.focus({preventScroll:true});
  });
}
