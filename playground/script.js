// Simple carousel test
const track = document.querySelector('.carousel-track');
const slides = Array.from(track.children);
let currentIndex = 0;

document.querySelector('.carousel-prev').onclick = () => {
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  track.style.transform = `translateX(-${currentIndex * 100}%)`;
};

document.querySelector('.carousel-next').onclick = () => {
  currentIndex = (currentIndex + 1) % slides.length;
  track.style.transform = `translateX(-${currentIndex * 100}%)`;
};

// Bubble test
const bubbles = document.querySelector('.floating-bubbles');
for (let i = 0; i < 10; i++) {
  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  bubble.style.left = Math.random() * 100 + '%';
  bubble.style.top = Math.random() * 100 + '%';
  bubble.style.width = (20 + Math.random() * 80) + 'px';
  bubble.style.height = bubble.style.width;
  bubbles.appendChild(bubble);
}

const style = document.createElement('style');
style.textContent = `
.bubble {
  position: absolute;
  background: rgba(173, 216, 230, 0.5);
  border-radius: 50%;
  animation: float 6s ease-in-out infinite;
}
@keyframes float {
  0% { transform: translateY(0); }
  50% { transform: translateY(-20px); }
  100% { transform: translateY(0); }
}`;
document.head.appendChild(style);
