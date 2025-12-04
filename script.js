function nextSection(sectionId) {
    // Hide current active section
    const currentSection = document.querySelector('.section.active');
    if (currentSection) {
        currentSection.classList.remove('active');
    }
    
    // Show next section
    setTimeout(() => {
        const nextSection = document.getElementById(sectionId);
        if (nextSection) {
            nextSection.classList.add('active');
        }
    }, 300);
}

function prevSection(sectionId) {
    // Hide current active section
    const currentSection = document.querySelector('.section.active');
    if (currentSection) {
        currentSection.classList.remove('active');
    }
    
    // Show previous section
    setTimeout(() => {
        const prevSection = document.getElementById(sectionId);
        if (prevSection) {
            prevSection.classList.add('active');
            
            // If going back to letter section, reset letter state
            if (sectionId === 'letter') {
                const letter = document.getElementById('letterEnvelope');
                const letterContent = document.getElementById('letterContent');
                if (letter && letterContent) {
                    letter.classList.remove('open');
                    letter.style.display = 'block';
                    letterContent.style.display = 'none';
                }
            }
        }
    }, 300);
}

function openLetter() {
    const letter = document.getElementById('letterEnvelope');
    const letterContent = document.getElementById('letterContent');
    
    letter.classList.add('open');
    
    setTimeout(() => {
        letter.style.display = 'none';
        letterContent.style.display = 'block';
    }, 500);
}

// Add loopy confetti effect
function createConfetti() {
    const confettiContainer = document.querySelector('.confetti');
    const colors = ['🎊', '🎉', '✨', '🌟', '💫', '⭐'];
    
    for (let i = 0; i < 30; i++) {
        const confetti = document.createElement('div');
        confetti.textContent = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.position = 'absolute';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.fontSize = (Math.random() * 20 + 15) + 'px';
        confetti.style.animation = `loopyConfetti ${Math.random() * 3 + 2}s linear infinite`;
        confetti.style.animationDelay = Math.random() * 2 + 's';
        confetti.style.opacity = Math.random() * 0.8 + 0.2;
        confettiContainer.appendChild(confetti);
    }
}

// Add loopy rotating elements
function createLoopyElements() {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        for (let i = 0; i < 5; i++) {
            const loopyEl = document.createElement('div');
            loopyEl.className = 'floating-loop';
            loopyEl.style.cssText = `
                position: absolute;
                width: ${Math.random() * 50 + 30}px;
                height: ${Math.random() * 50 + 30}px;
                border: 2px solid rgba(255, 255, 255, 0.2);
                border-radius: 50%;
                top: ${Math.random() * 100}%;
                left: ${Math.random() * 100}%;
                pointer-events: none;
                animation: floatingLoop ${Math.random() * 5 + 3}s linear infinite;
                z-index: 1;
            `;
            section.appendChild(loopyEl);
        }
    });
}

// Add CSS for loopy confetti animation
const style = document.createElement('style');
style.textContent = `
    @keyframes loopyConfetti {
        0% {
            transform: translateY(-100px) rotate(0deg) scale(1);
            opacity: 1;
        }
        50% {
            transform: translateY(50vh) rotate(180deg) scale(1.2);
            opacity: 0.8;
        }
        100% {
            transform: translateY(100vh) rotate(360deg) scale(0.8);
            opacity: 0;
        }
    }
    
    @keyframes floatingLoop {
        from {
            transform: rotate(0deg) translateX(0) translateY(0);
        }
        to {
            transform: rotate(360deg) translateX(50px) translateY(50px);
        }
    }
`;
document.head.appendChild(style);

// Photo data with descriptions
const photoData = [
    {
        src: 'photo1.jpg',
        title: 'Moment 1',
        description: 'Foto kamu dengan si bocil Yohan (˶ᵔ ᵕ ᵔ˶)'
    },
    {
        src: 'photo2.jpg',
        title: 'Moment 2',
        description: 'Ava Gemboy'
    },
    {
        src: 'photo3.jpg',
        title: 'Moment 3',
        description: 'Kamu dengan senyum miring ツ'
    },
    {
        src: 'photo4.jpg',
        title: 'Moment 4',
        description: 'Foto Terfavorit akuu 😆'
    }
];

// Open photo modal
function openPhotoModal(index) {
    const modal = document.getElementById('photoModal');
    const modalPhoto = document.getElementById('modalPhoto');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');
    
    if (photoData[index]) {
        modalPhoto.src = photoData[index].src;
        modalPhoto.alt = photoData[index].title;
        modalTitle.textContent = photoData[index].title;
        modalDesc.textContent = photoData[index].description;
        
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

// Close photo modal
function closePhotoModal() {
    const modal = document.getElementById('photoModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    const modal = document.getElementById('photoModal');
    if (e.target === modal) {
        closePhotoModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closePhotoModal();
    }
});

// Create many small dancing loopy characters using animation files
function createLoopyDancers() {
    const container = document.getElementById('loopyDancers');
    if (!container) return;
    
    const dancerCount = 50; // Jumlah loopy kecil (diperbanyak)
    
    // Ganti dengan nama file animasi loopy Anda
    // Bisa menggunakan GIF, PNG, JPG, MP4, atau WebM
    const loopyAnimationFile = 'loopy.gif'; // Ganti dengan nama file animasi Anda
    
    for (let i = 0; i < dancerCount; i++) {
        const dancer = document.createElement('div');
        dancer.className = 'loopy-dancer-small';
        
        // Random position - tersebar ke seluruh viewport termasuk kiri kanan
        const left = Math.random() * 100; // 0% sampai 100% dari viewport width
        const top = Math.random() * 100; // 0% sampai 100% dari viewport height
        const delay = Math.random() * 2;
        const duration = 1.5 + Math.random() * 1;
        const size = 50 + Math.random() * 30; // Ukuran 50-80px (diperbesar)
        
        dancer.style.cssText = `
            position: fixed;
            left: ${left}vw;
            top: ${top}vh;
            width: ${size}px;
            height: auto;
            animation: loopyDanceSmall ${duration}s ease-in-out infinite;
            animation-delay: ${delay}s;
            z-index: 5;
            pointer-events: none;
        `;
        
        // Gunakan file animasi loopy
        // Opsi 1: Gunakan gambar (GIF, PNG, JPG)
        const img = document.createElement('img');
        img.src = loopyAnimationFile;
        img.alt = 'Loopy Dancer';
        img.className = 'loopy-dancer-img';
        img.style.cssText = `
            width: 100%;
            height: auto;
            display: block;
            filter: drop-shadow(0 3px 6px rgba(255, 182, 193, 0.4));
        `;
        
        // Fallback jika gambar tidak ditemukan
        img.onerror = function() {
            // Jika file tidak ditemukan, buat karakter CSS kecil
            dancer.innerHTML = `
                <div class="loopy-small-body">
                    <div class="loopy-small-head">
                        <div class="loopy-small-face">
                            <div class="loopy-small-eye eye-left"></div>
                            <div class="loopy-small-eye eye-right"></div>
                            <div class="loopy-small-mouth"></div>
                        </div>
                    </div>
                    <div class="loopy-small-body-main">
                        <div class="loopy-small-arm arm-left"></div>
                        <div class="loopy-small-arm arm-right"></div>
                    </div>
                    <div class="loopy-small-legs">
                        <div class="loopy-small-leg leg-left"></div>
                        <div class="loopy-small-leg leg-right"></div>
                    </div>
                </div>
            `;
        };
        
        dancer.appendChild(img);
        container.appendChild(dancer);
    }
}

// Love question interactions
function handleLoveAnswer(isYes) {
    const loveMessage = document.getElementById('loveMessage');
    if (!loveMessage) return;
    
    if (isYes) {
        loveMessage.textContent = 'Yeay! Aku juga sayang kamu! 🥰';
        loveMessage.classList.add('show');
        setTimeout(() => {
            nextSection('letter');
        }, 800);
    } else {
        loveMessage.textContent = 'Eitts nggak bisa! 😜';
        loveMessage.classList.add('show');
        moveNoButton();
    }
}

function moveNoButton() {
    const noBtn = document.getElementById('noButton');
    const container = document.querySelector('.love-buttons');
    if (!noBtn || !container) return;
    
    const containerRect = container.getBoundingClientRect();
    const maxX = containerRect.width - noBtn.offsetWidth;
    const maxY = containerRect.height - noBtn.offsetHeight;
    
    const randX = Math.random() * maxX;
    const randY = Math.random() * maxY;
    
    noBtn.style.position = 'absolute';
    noBtn.style.left = `${randX}px`;
    noBtn.style.top = `${randY}px`;
}

// Audio Controls
let isPlaying = false;
const birthdayAudio = document.getElementById('birthdayAudio');

function toggleAudio() {
    const audioToggle = document.getElementById('audioToggle');
    const audioText = audioToggle.querySelector('.audio-text');
    const audioIcon = audioToggle.querySelector('.audio-icon');
    
    if (isPlaying) {
        birthdayAudio.pause();
        audioText.textContent = 'Play Music';
        audioIcon.textContent = '🎵';
        audioToggle.classList.remove('playing');
        isPlaying = false;
    } else {
        birthdayAudio.play().catch(error => {
            console.log('Autoplay prevented:', error);
            // Jika autoplay dicegah, tetap update UI
        });
        audioText.textContent = 'Pause Music';
        audioIcon.textContent = '⏸️';
        audioToggle.classList.add('playing');
        isPlaying = true;
    }
}

function setVolume(value) {
    birthdayAudio.volume = value / 100;
}

// Auto play music when page loads (optional - bisa di-comment jika tidak ingin auto play)
// window.addEventListener('load', () => {
//     setTimeout(() => {
//         birthdayAudio.play().catch(error => {
//             console.log('Autoplay prevented:', error);
//         });
//     }, 1000);
// });

// Initialize loopy effects on page load
window.addEventListener('load', () => {
    createConfetti();
    createLoopyElements();
    createLoopyDancers();
    
    // Set initial volume
    if (birthdayAudio) {
        birthdayAudio.volume = 0.5;
    }
});