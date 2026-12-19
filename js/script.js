// Scroll reveal animations
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => io.observe(el));

// Nav background on scroll
const nav = document.getElementById('siteNav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    nav.style.background = 'rgba(23,36,26,0.98)';
  } else {
    nav.style.background = 'rgba(23,36,26,0.92)';
  }
});

// Hide sticky Inquire button once the contact section itself is on screen
const stickyBtn = document.querySelector('.sticky-inquire');
const contactSection = document.getElementById('contact');
if (stickyBtn && contactSection) {
  const contactObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      stickyBtn.style.opacity = entry.isIntersecting ? '0' : '1';
      stickyBtn.style.pointerEvents = entry.isIntersecting ? 'none' : 'auto';
    });
  }, { threshold: 0.2 });
  contactObserver.observe(contactSection);
}

// Project videos data.
const VIDEO_PROJECTS = {
  'pontello': {
    name: 'Pontello by CrownAsia',
    videos: [
      { title: 'Pontello by Crown Asia | Aerial Site Overview', thumb: 'https://img.youtube.com/vi/Ogv49l4DKB4/hqdefault.jpg', youtube: 'Ogv49l4DKB4' },
      { title: 'Pontello by Crown Asia | Site Walkthrough', thumb: 'https://img.youtube.com/vi/a8pSG7hdFSk/hqdefault.jpg', youtube: 'a8pSG7hdFSk' },
      { title: 'Discover the Vision of Pontello by Crown Asia', thumb: 'https://img.youtube.com/vi/MP7aiV_Gck8/hqdefault.jpg', youtube: 'MP7aiV_Gck8' }
    ]
  }
};

// Video modal logic
const videoModal = document.getElementById('videoModal');
const vmListView = document.getElementById('vmListView');
const vmPlayerView = document.getElementById('vmPlayerView');
const vmProjectName = document.getElementById('vmProjectName');
const vmVideoList = document.getElementById('vmVideoList');
const vmVideoTitle = document.getElementById('vmVideoTitle');
const vmPlayerWrap = document.getElementById('vmPlayerWrap');
const vmBack = document.getElementById('vmBack');

function openProjectModal(projectId) {
  const project = VIDEO_PROJECTS[projectId];
  if (!project) return;
  vmProjectName.textContent = project.name;
  vmVideoList.innerHTML = '';
  project.videos.forEach(video => {
    const row = document.createElement('div');
    row.className = 'vm-video-row';
    row.innerHTML = `
      <img src="${video.thumb}" alt="${video.title}">
      <span class="vm-row-title">${video.title}</span>
      <span class="vm-row-play">&#9658; Play</span>
    `;
    row.addEventListener('click', () => openPlayer(video));
    vmVideoList.appendChild(row);
  });
  vmListView.classList.remove('hide');
  vmPlayerView.classList.remove('show');
  vmBack.classList.remove('show');
  videoModal.classList.add('open');
  videoModal.setAttribute('aria-hidden', 'false');
}

function openPlayer(video) {
  vmVideoTitle.textContent = video.title;
  if (video.youtube) {
    vmPlayerWrap.innerHTML = `<iframe src="https://www.youtube.com/embed/${video.youtube}" title="${video.title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
  } else {
    vmPlayerWrap.innerHTML = `<div class="vm-soon"><strong>Video coming soon</strong><span>This walkthrough is being uploaded — check back shortly.</span></div>`;
  }
  vmListView.classList.add('hide');
  vmPlayerView.classList.add('show');
  vmBack.classList.add('show');
}

function closeVideoModal() {
  videoModal.classList.remove('open');
  videoModal.setAttribute('aria-hidden', 'true');
  vmPlayerWrap.innerHTML = '';
}

document.querySelectorAll('.video-project-card').forEach(card => {
  card.addEventListener('click', () => openProjectModal(card.dataset.project));
});
document.querySelectorAll('[data-close="video"]').forEach(el => {
  el.addEventListener('click', closeVideoModal);
});
vmBack.addEventListener('click', () => {
  vmListView.classList.remove('hide');
  vmPlayerView.classList.remove('show');
  vmBack.classList.remove('show');
  vmPlayerWrap.innerHTML = '';
});

// Sample Photos data per model / lot-only.
const PHOTO_PROJECTS = {
  'lot-only': {
    name: 'Lot Only',
    photos: [
      { src: 'images/samples/lot-only/site-development-plan.jpg', caption: 'Site Development Plan' }
    ]
  },
  'livienne': {
    name: 'Livienne',
    photos: [
      { src: 'images/samples/livienne/model-sheet.jpg', caption: 'Livienne — Perspective, Floor Plan & Features' }
    ]
  },
  'margrette': {
    name: 'Margrette',
    photos: [
      { src: 'images/samples/margrette/model-sheet.jpg', caption: 'Margrette — Perspective, Floor Plan & Features' }
    ]
  },
  'nerelle': {
    name: 'Nerelle',
    photos: [
      { src: 'images/samples/nerelle/model-sheet.jpg', caption: 'Nerelle — Perspective, Floor Plan & Features' }
    ]
  },
  'solene': {
    name: 'Solene',
    photos: [
      { src: 'images/samples/solene/model-sheet.jpg', caption: 'Solene — Perspective, Floor Plan & Features' }
    ]
  },
  'clarence': {
    name: 'Clarence',
    photos: [
      { src: 'images/samples/clarence/model-sheet.jpg', caption: 'Clarence — Perspective, Floor Plan & Features' }
    ]
  },
  'grazielle': {
    name: 'Grazielle',
    photos: [
      { src: 'images/samples/grazielle/model-sheet.jpg', caption: 'Grazielle — Perspective, Floor Plan & Features' }
    ]
  },
  'julienne': {
    name: 'Julienne',
    photos: [
      { src: 'images/samples/julienne/model-sheet.jpg', caption: 'Julienne — Perspective, Floor Plan & Features' }
    ]
  }
};

// Sample Computation data. House models share the one House & Lot price list;
// Lot Only has its own price list.
const COMPUTATION_PROJECTS = {
  'lot-only': {
    name: 'Lot Only',
    photos: [
      { src: 'images/samples/lot-only-computation/pricelist.jpg', caption: 'Lot Only — Special Lot Available Inventory (Nov 1, 2026)' }
    ]
  },
  'livienne': { name: 'Livienne', photos: [ { src: 'images/samples/house-and-lot-computation/pricelist.jpg', caption: 'House & Lot — Available Inventory (Nov 1, 2026) — see Livienne rows' } ] },
  'margrette': { name: 'Margrette', photos: [ { src: 'images/samples/house-and-lot-computation/pricelist.jpg', caption: 'House & Lot — Available Inventory (Nov 1, 2026) — see Margrette rows' } ] },
  'nerelle': { name: 'Nerelle', photos: [ { src: 'images/samples/house-and-lot-computation/pricelist.jpg', caption: 'House & Lot — Available Inventory (Nov 1, 2026) — see Nerelle rows' } ] },
  'solene': { name: 'Solene', photos: [ { src: 'images/samples/house-and-lot-computation/pricelist.jpg', caption: 'House & Lot — Available Inventory (Nov 1, 2026) — see Solene rows' } ] },
  'clarence': { name: 'Clarence', photos: [ { src: 'images/samples/house-and-lot-computation/pricelist.jpg', caption: 'House & Lot — Available Inventory (Nov 1, 2026) — see Clarence rows' } ] },
  'grazielle': { name: 'Grazielle', photos: [ { src: 'images/samples/house-and-lot-computation/pricelist.jpg', caption: 'House & Lot — Available Inventory (Nov 1, 2026) — see Grazielle rows' } ] },
  'julienne': { name: 'Julienne', photos: [ { src: 'images/samples/house-and-lot-computation/pricelist.jpg', caption: 'House & Lot — Available Inventory (Nov 1, 2026) — see Julienne rows' } ] }
};

// Photo modal logic
const photoModal = document.getElementById('photoModal');
const pmProjectName = document.getElementById('pmProjectName');
const pmImgWrap = document.getElementById('pmImgWrap');
const pmCounter = document.getElementById('pmCounter');
const pmPrev = document.getElementById('pmPrev');
const pmNext = document.getElementById('pmNext');
let pmPhotos = [];
let pmIndex = 0;

function openPhotoModal(projectId, kind) {
  const source = kind === 'computation' ? COMPUTATION_PROJECTS : PHOTO_PROJECTS;
  const project = source[projectId];
  if (!project) return;
  pmPhotos = project.photos;
  pmProjectName.textContent = project.name + (kind === 'computation' ? ' — Sample Computation' : ' — Sample Photos');
  photoModal.classList.add('open');
  photoModal.setAttribute('aria-hidden', 'false');
  showPhoto(0);
}

function showPhoto(index) {
  if (!pmPhotos.length) {
    pmImgWrap.innerHTML = '<div class="pm-soon"><strong>Coming soon</strong><br>This hasn’t been uploaded yet — check back shortly.</div>';
    pmCounter.textContent = '0 / 0';
    pmPrev.disabled = true;
    pmNext.disabled = true;
    return;
  }
  pmIndex = Math.max(0, Math.min(index, pmPhotos.length - 1));
  const photo = pmPhotos[pmIndex];
  pmImgWrap.innerHTML = `<img src="${photo.src}" alt="${photo.caption || pmProjectName.textContent}">`;
  requestAnimationFrame(() => {
    const img = pmImgWrap.querySelector('img');
    if (img) img.classList.add('pm-shown');
  });
  pmCounter.textContent = `${pmIndex + 1} / ${pmPhotos.length}${photo.caption ? ' — ' + photo.caption : ''}`;
  pmPrev.disabled = pmIndex === 0;
  pmNext.disabled = pmIndex === pmPhotos.length - 1;
}

function closePhotoModal() {
  photoModal.classList.remove('open');
  photoModal.setAttribute('aria-hidden', 'true');
  pmImgWrap.innerHTML = '';
}

document.querySelectorAll('.enclave-sample-btn').forEach(btn => {
  btn.addEventListener('click', () => openPhotoModal(btn.dataset.project, btn.dataset.kind));
});
document.querySelectorAll('[data-close="photo"]').forEach(el => {
  el.addEventListener('click', closePhotoModal);
});
pmPrev.addEventListener('click', () => showPhoto(pmIndex - 1));
pmNext.addEventListener('click', () => showPhoto(pmIndex + 1));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && videoModal.classList.contains('open')) closeVideoModal();
  if (e.key === 'Escape' && photoModal.classList.contains('open')) closePhotoModal();
  if (e.key === 'ArrowLeft' && photoModal.classList.contains('open')) showPhoto(pmIndex - 1);
  if (e.key === 'ArrowRight' && photoModal.classList.contains('open')) showPhoto(pmIndex + 1);
});
