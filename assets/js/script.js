document.addEventListener('DOMContentLoaded', function() {
  // boton de scroll down
  const scrollDownBtn = document.getElementById('scrollDownBtn');
  if (scrollDownBtn) {
    scrollDownBtn.addEventListener('click', () => {
      window.scrollBy({
        top: window.innerHeight - 100,
        behavior: 'smooth'
      });
    });
  }

  // Leer mas boton
  const readMoreBtns = document.querySelectorAll('.read-more');
  readMoreBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const hiddenContent = btn.nextElementSibling;
      hiddenContent.classList.toggle('show');
      btn.textContent = hiddenContent.classList.contains('show') ? 'Read Less' : 'Read More';
    });
  });

  // Video 
  const video = document.getElementById('myVideo');
  const playBtn = document.getElementById('playBtn');
  const pauseBtn = document.getElementById('pauseBtn');
  const muteBtn = document.getElementById('muteBtn');
  const volumeSlider = document.getElementById('volumeSlider');
  const fullscreenBtn = document.getElementById('fullscreenBtn');
  const videoUpload = document.getElementById('videoUpload');

  if (video) {
    // Play/Pause
    if (playBtn) playBtn.addEventListener('click', () => video.play());
    if (pauseBtn) pauseBtn.addEventListener('click', () => video.pause());
    
    // Mute/Unmute
    if (muteBtn) muteBtn.addEventListener('click', () => {
      video.muted = !video.muted;
      muteBtn.textContent = video.muted ? 'Unmute' : 'Mute';
    });
    
    // Volume Control
    if (volumeSlider) volumeSlider.addEventListener('input', () => {
      video.volume = volumeSlider.value;
    });
    
    // Fullscreen
    if (fullscreenBtn) fullscreenBtn.addEventListener('click', () => {
      if (video.requestFullscreen) {
        video.requestFullscreen();
      } else if (video.webkitRequestFullscreen) {
        video.webkitRequestFullscreen();
      } else if (video.msRequestFullscreen) {
        video.msRequestFullscreen();
      }
    });
    
    // Video Upload
    if (videoUpload) videoUpload.addEventListener('change', function(e) {
      const file = e.target.files[0];
      if (file) {
        const videoURL = URL.createObjectURL(file);
        video.src = videoURL;
      }
    });
  }

  // Back to Top Boton
  const backToTopBtn = document.getElementById('backToTopBtn');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.pageYOffset > 300) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    });
    
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // Swcciones animadas
  const animateOnScroll = () => {
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
      const sectionTop = section.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;
      
      if (sectionTop < windowHeight * 0.75) {
        section.style.opacity = '1';
        section.style.transform = 'translateY(0)';
      }
    });
  };

  // Set initial animacion
  document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  });

  window.addEventListener('scroll', animateOnScroll);
  animateOnScroll(); // Run once on load
});

// Tabs functionales
const tabs = document.querySelectorAll('.case-tab');
const tabContents = document.querySelectorAll('.case-content');

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));

        tab.classList.add('active');
        const tabId = tab.getAttribute('data-tab');
        document.getElementById(tabId).classList.add('active');
    });
});

// Animar números de estadísticas
const statNumbers = document.querySelectorAll('.stat-number');
const statsSection = document.querySelector('.stats-section');

function animateStats() {
    const sectionTop = statsSection.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    
    if (sectionTop < windowHeight * 0.75) {
        statNumbers.forEach(stat => {
            const target = parseInt(stat.textContent);
            let current = 0;
            const increment = target / 30;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    clearInterval(timer);
                    stat.textContent = stat.textContent; // Restore original text
                } else {
                    stat.textContent = Math.floor(current) + (stat.textContent.includes('%') ? '%' : '');
                }
            }, 30);
        });
        
        window.removeEventListener('scroll', animateStats);
    }
}

// Solo animar si la sección de estadísticas existe
if (statsSection) {
    window.addEventListener('scroll', animateStats);
}