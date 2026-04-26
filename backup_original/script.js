document.addEventListener('DOMContentLoaded', () => {
    // Lógica da Carta
    const envelopeWrapper = document.getElementById('envelopeWrapper');
    if (envelopeWrapper) {
        envelopeWrapper.addEventListener('click', (e) => {
            if (e.target.closest('#frameElement') || e.target.closest('.vase-container')) return; 
            envelopeWrapper.classList.toggle('aberta');
        });
    }

    // Lógica do Porta-Retrato
    const frameElement = document.getElementById('frameElement');
    const framePhoto = document.getElementById('framePhoto');
    const fullscreenOverlay = document.getElementById('fullscreenOverlay');
    const closeFullscreen = document.getElementById('closeFullscreen');
    const flipContainer = document.getElementById('flipContainer');

    if (frameElement && framePhoto) {
        frameElement.addEventListener('click', (e) => {
            e.stopPropagation();
            framePhoto.classList.add('photo-sliding-out');
            setTimeout(() => {
                fullscreenOverlay.classList.add('active');
                framePhoto.classList.remove('photo-sliding-out');
            }, 800);
        });
    }

    if (closeFullscreen) {
        closeFullscreen.addEventListener('click', (e) => {
            e.stopPropagation();
            fullscreenOverlay.classList.remove('active');
            if (flipContainer) flipContainer.classList.remove('flipped');
        });
    }

    if (flipContainer) {
        flipContainer.addEventListener('click', (e) => {
            e.stopPropagation();
            flipContainer.classList.toggle('flipped');
        });
    }

    // Lógica das Partículas (Inundação Absoluta)
    const decors = document.querySelectorAll('.clickable-decor');
    let isAnimating = false;
    
    decors.forEach(decor => {
        decor.addEventListener('click', (e) => {
            if (isAnimating) return;
            isAnimating = true;
            const imgSrc = e.target.src;
            createParticles(imgSrc);
        });
    });

    function createParticles(imgSrc) {
        const numParticles = 400; 
        const body = document.body;
        const animationDuration = 6.5; 

        for (let i = 0; i < numParticles; i++) {
            const particle = document.createElement('img');
            particle.src = imgSrc;
            particle.classList.add('particle');
            const size = Math.random() * 150 + 80;
            const leftPos = Math.random() * 140 - 20;
            const randomY = Math.random() * 110 + 10; 
            const randomRot = Math.random() * 360; 
            const randomScale = Math.random() * 0.5 + 1.0; 
            const delay = Math.random() * 1.0; 

            particle.style.width = `${size}px`;
            particle.style.left = `${leftPos}vw`;
            particle.style.animationDuration = `${animationDuration}s`;
            particle.style.animationDelay = `${delay}s`;
            particle.style.setProperty('--random-y', `-${randomY}vh`);
            particle.style.setProperty('--random-rot', `${randomRot}deg`);
            particle.style.setProperty('--random-scale', randomScale);
            body.appendChild(particle);
            setTimeout(() => { particle.remove(); }, (animationDuration + delay) * 1000 + 100);
        }
        setTimeout(() => { isAnimating = false; }, (animationDuration + 1.2) * 1000);
    }

    // O Easter Egg Master
    const superSecretBtn = document.getElementById('superSecretBtn');
    const secretRevealScreen = document.getElementById('secretRevealScreen');
    let secretCelebrationStarted = false;

    if (superSecretBtn && secretRevealScreen) {
        superSecretBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            secretRevealScreen.classList.add('show');
            
            if (!secretCelebrationStarted) {
                secretCelebrationStarted = true;
                setTimeout(() => {
                    startSecretCelebration();
                }, 1000);
            }
        });
    }

    function startSecretCelebration() {
        // 1. Chuva contínua de corações
        setInterval(() => {
            for (let i = 0; i < 3; i++) {
                createSecretHeart();
            }
        }, 300);

        // 2. Explosões de fogos periódicas
        setInterval(() => {
            createFirework();
        }, 800);
    }

    function createSecretHeart() {
        const heart = document.createElement('div');
        heart.classList.add('secret-heart');
        const size = Math.random() * 20 + 10;
        const left = Math.random() * 100;
        const duration = Math.random() * 3 + 4;
        heart.style.width = `${size}px`;
        heart.style.height = `${size}px`;
        heart.style.left = `${left}vw`;
        heart.style.animationDuration = `${duration}s`;
        secretRevealScreen.appendChild(heart);
        setTimeout(() => { heart.remove(); }, duration * 1000);
    }

    function createFirework() {
        const firework = document.createElement('div');
        firework.classList.add('firework-center');
        const top = Math.random() * 60 + 10;
        const left = Math.random() * 80 + 10;
        firework.style.top = `${top}vh`;
        firework.style.left = `${left}vw`;
        const colors = ['#ff4081', '#00e5ff', '#76ff03', '#ffeb3b', '#e040fb'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        const numSparks = 24;
        const distance = Math.random() * 100 + 80;

        for (let i = 0; i < numSparks; i++) {
            const spark = document.createElement('div');
            spark.classList.add('firework-spark');
            spark.style.color = color;
            spark.style.backgroundColor = color;
            const angle = (360 / numSparks) * i;
            spark.style.setProperty('--angle', `${angle}deg`);
            spark.style.setProperty('--distance', `${distance}px`);
            firework.appendChild(spark);
        }
        secretRevealScreen.appendChild(firework);
        setTimeout(() => { firework.remove(); }, 1500);
    }
});