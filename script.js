document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  document.body.classList.add("is-ready");
  if (prefersReducedMotion) {
    document.body.classList.add("no-motion");
  }
});

// 1. DOM Element Selectors
const images = Array.from(document.querySelectorAll('.fennecInflow'));
const lightbox = document.getElementById('fennecLightbox');
const lightboxImg = document.getElementById('lightboxImg');
const closeBtn = document.querySelector('.lightbox-close');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

let currentIndex = 0;

// 2. Open Modal Event Listeners
images.forEach((img, index) => {
  img.addEventListener('click', () => {
    lightbox.style.display = 'flex';
    showImage(index);
  });
});

// 3. Core Image Display Controller
function showImage(index) {
  currentIndex = index;
  lightboxImg.src = images[currentIndex].src;
}

// 4. Navigation Logic Functions
function nextImage() {
  let index = (currentIndex + 1) % images.length; // Loops back to the first image
  showImage(index);
}

function prevImage() {
  let index = (currentIndex - 1 + images.length) % images.length; // Loops to the last image
  showImage(index);
}

// 5. State Utility Helpers
function closeLightbox() {
  lightbox.style.display = 'none';
  resetZoom();
}

function resetZoom() {
  lightboxImg.classList.remove('zoomed');
}

// 6. Interactive Click Event Listeners

// Click directly on the image to toggle zoom state
lightboxImg.addEventListener('click', (e) => {
  e.stopPropagation(); // Prevents click from bubbling to the background and closing modal
  lightboxImg.classList.toggle('zoomed');
});

// Click the next arrow button
nextBtn.addEventListener('click', (e) => { 
  e.stopPropagation(); 
  resetZoom(); 
  nextImage(); 
});

// Click the previous arrow button
prevBtn.addEventListener('click', (e) => { 
  e.stopPropagation(); 
  resetZoom(); 
  prevImage(); 
});

// Click the close 'X' button
closeBtn.addEventListener('click', () => closeLightbox());

// Click the outer dark backdrop overlay to close
lightbox.addEventListener('click', () => closeLightbox()); 

// 7. Keyboard Navigation Controls
document.addEventListener('keydown', (e) => {
  if (lightbox.style.display === 'flex') {
    if (e.key === 'ArrowRight') { 
      resetZoom(); 
      nextImage(); 
    }
    if (e.key === 'ArrowLeft') { 
      resetZoom(); 
      prevImage(); 
    }
    if (e.key === 'Escape') { 
      closeLightbox(); 
    }
  }
});

