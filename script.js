// ===== DOM Elements =====
const navItems = document.querySelectorAll('.nav-item');
const playlistItems = document.querySelectorAll('.playlist-item');
const cards = document.querySelectorAll('.card');
const tableRows = document.querySelectorAll('.table-row');
const btnPlay = document.querySelector('.btn-play');
const btnLike = document.querySelector('.btn-like');
const searchInput = document.querySelector('.search-input');
const progressBar = document.querySelector('.progress-bar');
const progressFill = document.querySelector('.progress-fill');
const volumeBar = document.querySelector('.volume-bar');
const volumeFill = document.querySelector('.volume-fill');
const playerTitle = document.querySelector('.player-title');
const playerArtist = document.querySelector('.player-artist');
const currentTimeDisplay = document.querySelector('.player-controls .time:first-of-type');
const durationDisplay = document.querySelector('.player-controls .time:last-of-type');

// ===== State =====
let isPlaying = false;
let currentTime = 83; // 1:23 em segundos
let duration = 245; // 4:05 em segundos
let isLiked = false;
let currentTrackIndex = 0;

// ===== Mock Data =====
const tracks = [
    { title: 'Música Incrível 1', artist: 'Artista A', duration: 225 },
    { title: 'Música Incrível 2', artist: 'Artista B', duration: 252 },
    { title: 'Música Incrível 3', artist: 'Artista C', duration: 210 },
    { title: 'Música Incrível 4', artist: 'Artista D', duration: 245 },
    { title: 'Música Incrível 5', artist: 'Artista E', duration: 235 },
];

// ===== Utility Functions =====
function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function updateProgressBar() {
    const percentage = (currentTime / duration) * 100;
    progressFill.style.width = percentage + '%';
    currentTimeDisplay.textContent = formatTime(currentTime);
}

function updateVolumeBar() {
    // Volume bar é apenas visual neste clone
    volumeFill.style.width = '70%';
}

function updatePlayerDisplay() {
    const track = tracks[currentTrackIndex];
    playerTitle.textContent = track.title;
    playerArtist.textContent = track.artist;
    duration = track.duration;
    durationDisplay.textContent = formatTime(duration);
    currentTime = 0;
    updateProgressBar();
}

// ===== Navigation Handlers =====
navItems.forEach(item => {
    item.addEventListener('click', function () {
        navItems.forEach(nav => nav.classList.remove('active'));
        this.classList.add('active');
    });
});

playlistItems.forEach(item => {
    item.addEventListener('click', function () {
        playlistItems.forEach(playlist => playlist.classList.remove('active'));
        this.classList.add('active');
    });
});

// ===== Card Interactions =====
cards.forEach(card => {
    card.addEventListener('click', function () {
        const title = this.querySelector('h3').textContent;
        const subtitle = this.querySelector('.card-subtitle').textContent;
        console.log(`Clicou em: ${title} - ${subtitle}`);
        // Aqui poderia navegar para página de detalhes
    });

    // Hover efeito de escala
    card.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-4px) scale(1.02)';
    });

    card.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// ===== Table Row Interactions =====
tableRows.forEach((row, index) => {
    row.addEventListener('click', function () {
        tableRows.forEach(r => r.style.backgroundColor = '');
        this.style.backgroundColor = 'var(--primary-bg)';
        currentTrackIndex = index;
        updatePlayerDisplay();
        play();
    });

    row.addEventListener('mouseenter', function () {
        this.style.backgroundColor = 'rgba(29, 185, 84, 0.1)';
    });

    row.addEventListener('mouseleave', function () {
        if (currentTrackIndex !== index) {
            this.style.backgroundColor = '';
        }
    });
});

// ===== Player Controls =====
btnPlay.addEventListener('click', function () {
    if (isPlaying) {
        pause();
    } else {
        play();
    }
});

function play() {
    isPlaying = true;
    btnPlay.innerHTML = `
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/>
        </svg>
    `;
    startPlayback();
}

function pause() {
    isPlaying = false;
    btnPlay.innerHTML = `
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7z"/>
        </svg>
    `;
}

// Simulação de reprodução
let playbackInterval;

function startPlayback() {
    if (playbackInterval) clearInterval(playbackInterval);

    playbackInterval = setInterval(() => {
        if (isPlaying && currentTime < duration) {
            currentTime += 0.1;
            updateProgressBar();
        } else if (currentTime >= duration) {
            // Próxima faixa
            currentTrackIndex = (currentTrackIndex + 1) % tracks.length;
            updatePlayerDisplay();
            currentTime = 0;
        }
    }, 100);
}

// ===== Like Button =====
btnLike.addEventListener('click', function () {
    isLiked = !isLiked;
    if (isLiked) {
        this.textContent = '❤';
        this.style.color = 'var(--secondary-bg)';
    } else {
        this.textContent = '♡';
        this.style.color = 'var(--text-secondary)';
    }
});

// ===== Progress Bar Interaction =====
progressBar.addEventListener('click', function (e) {
    const rect = this.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    currentTime = percent * duration;
    updateProgressBar();
});

// ===== Volume Bar Interaction =====
volumeBar.addEventListener('click', function (e) {
    const rect = this.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    volumeFill.style.width = (percent * 100) + '%';
});

// ===== Search Input =====
searchInput.addEventListener('focus', function () {
    this.style.backgroundColor = '#1a1a1a';
});

searchInput.addEventListener('blur', function () {
    if (this.value === '') {
        this.style.backgroundColor = 'var(--primary-bg)';
    }
});

searchInput.addEventListener('input', function () {
    const query = this.value.toLowerCase();
    if (query.length > 0) {
        console.log(`Buscando: ${query}`);
        // Aqui iria a lógica de busca
    }
});

// ===== Keyboard Shortcuts =====
document.addEventListener('keydown', function (e) {
    // Espaço para play/pause
    if (e.code === 'Space') {
        e.preventDefault();
        btnPlay.click();
    }
    // Seta direita para próxima faixa
    else if (e.code === 'ArrowRight') {
        currentTrackIndex = (currentTrackIndex + 1) % tracks.length;
        updatePlayerDisplay();
    }
    // Seta esquerda para faixa anterior
    else if (e.code === 'ArrowLeft') {
        currentTrackIndex = (currentTrackIndex - 1 + tracks.length) % tracks.length;
        updatePlayerDisplay();
    }
});

// ===== Click no Upgrade button =====
document.querySelector('.btn-upgrade').addEventListener('click', function () {
    alert('Ir para Spotify Premium');
});

// ===== Click no Profile button =====
document.querySelector('.btn-profile').addEventListener('click', function () {
    alert('Abrir menu do perfil');
});

// ===== Inicialização =====
document.addEventListener('DOMContentLoaded', function () {
    updatePlayerDisplay();
    updateVolumeBar();

    // Adicionar scroll suave
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    console.log('Spotify Clone Iniciado');
    console.log('Atalhos: Space (play/pause), Setas (navegação)');
});

// ===== Controles do Player (Anterior/Próximo) =====
const btnPrevious = document.querySelectorAll('.btn-control')[0];
const btnNext = document.querySelectorAll('.btn-control')[2];

btnPrevious.addEventListener('click', function () {
    currentTrackIndex = (currentTrackIndex - 1 + tracks.length) % tracks.length;
    updatePlayerDisplay();
    play();
});

btnNext.addEventListener('click', function () {
    currentTrackIndex = (currentTrackIndex + 1) % tracks.length;
    updatePlayerDisplay();
    play();
});

// ===== Animação de Hover nas Imagens do Player =====
document.querySelectorAll('.card-image').forEach(image => {
    image.addEventListener('mouseenter', function () {
        this.style.filter = 'brightness(0.85)';
    });

    image.addEventListener('mouseleave', function () {
        this.style.filter = 'brightness(1)';
    });
});

// ===== Sync scroll com outros elementos =====
const content = document.querySelector('.content');

content.addEventListener('scroll', function () {
    // Aqui poderia adicionar efeitos parallax ou lazy loading
});

// ===== Animação ao carregar cards =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(10px)';
    card.style.transition = 'all 0.3s ease';
    observer.observe(card);
});
