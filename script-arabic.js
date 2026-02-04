// ====================================
// ARABIC WEDDING INVITATION - ULTRA PREMIUM
// Mobile-First | Advanced Animations | 8000€ Value
// ====================================

'use strict';

// ====================================
// CONFIGURATION
// ====================================

const CONFIG = {
    weddingDate: new Date('2026-07-17T15:00:00'),
    email: 'sedra.tarek.mariage@gmail.com',
    particlesCount: 80,
    confettiPieces: 200,
    heartsCount: 30,
    enableSound: true,
    enableHaptic: true,
    arabicNumerals: ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩']
};

// ====================================
// STATE MANAGEMENT
// ====================================

const STATE = {
    isLoaded: false,
    isEnvelopeOpen: false,
    isAudioPlaying: false,
    guestCount: 1,
    audioContext: null,
    particlesAnimationId: null,
    countdownInterval: null
};

// ====================================
// INITIALIZATION
// ====================================

document.addEventListener('DOMContentLoaded', init);

function init() {
    console.log('🎊 Initialisation de l\'invitation...');
    
    // Prevent default behaviors
    preventDefaults();
    
    // Start splash screen
    initSplashScreen();
    
    // Initialize background effects
    setTimeout(() => {
        initParticlesBackground();
        initFloatingHearts();
    }, 500);
    
    // Initialize components after splash
    setTimeout(() => {
        hideSplashScreen();
        initAllComponents();
    }, 4000);
}

function preventDefaults() {
    // Prevent pull-to-refresh on mobile
    document.body.addEventListener('touchmove', (e) => {
        if (e.touches.length > 1) {
            e.preventDefault();
        }
    }, { passive: false });
    
    // Prevent double-tap zoom on iOS
    let lastTouchEnd = 0;
    document.addEventListener('touchend', (e) => {
        const now = Date.now();
        if (now - lastTouchEnd <= 300) {
            e.preventDefault();
        }
        lastTouchEnd = now;
    }, false);
}

function initAllComponents() {
    initEnvelope();
    initMenu();
    initCountdown();
    initAudio();
    initKeyboardNav();
    initScrollEffects();
    
    STATE.isLoaded = true;
    console.log('✅ Tous les composants initialisés');
}

// ====================================
// SPLASH SCREEN ULTRA PREMIUM
// ====================================

function initSplashScreen() {
    const splash = document.getElementById('splash');
    if (!splash) return;
    
    // Create dynamic particles for splash
    createSplashParticles();
    
    // Animate percentage loading
    animateLoadingPercentage();
}

function createSplashParticles() {
    const container = document.querySelector('.splash-particles');
    if (!container) return;
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 1}px;
            height: ${Math.random() * 4 + 1}px;
            background: rgba(212, 175, 55, ${Math.random() * 0.5 + 0.3});
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: particleFloat ${Math.random() * 3 + 2}s ease-in-out infinite;
            animation-delay: ${Math.random() * 2}s;
        `;
        container.appendChild(particle);
    }
    
    // Add keyframes dynamically
    const style = document.createElement('style');
    style.textContent = `
        @keyframes particleFloat {
            0%, 100% { transform: translateY(0) translateX(0); opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { transform: translateY(-100px) translateX(${Math.random() * 50 - 25}px); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
}

function animateLoadingPercentage() {
    const loaderBar = document.querySelector('.loader-bar');
    const loaderGlow = document.querySelector('.loader-glow');
    
    if (!loaderBar || !loaderGlow) return;
    
    let progress = 0;
    const duration = 2500;
    const startTime = Date.now();
    
    function updateProgress() {
        const elapsed = Date.now() - startTime;
        progress = Math.min((elapsed / duration) * 100, 100);
        
        loaderBar.style.width = `${progress}%`;
        loaderGlow.style.left = `${progress}%`;
        
        if (progress < 100) {
            requestAnimationFrame(updateProgress);
        }
    }
    
    requestAnimationFrame(updateProgress);
}

function hideSplashScreen() {
    const splash = document.getElementById('splash');
    if (!splash) return;
    
    splash.classList.add('hide');
    
    setTimeout(() => {
        splash.style.display = 'none';
        triggerHaptic([50, 30, 50]);
    }, 1000);
}

// ====================================
// PARTICLES BACKGROUND - PREMIUM
// ====================================

function initParticlesBackground() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const particles = [];
    
    // Create particles with Arabic calligraphy feel
    for (let i = 0; i < CONFIG.particlesCount; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 2.5 + 0.5,
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.3,
            opacity: Math.random() * 0.4 + 0.2,
            hue: Math.random() * 60 + 30 // Gold hues
        });
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach((p, i) => {
            // Update position
            p.x += p.vx;
            p.y += p.vy;
            
            // Bounce off edges
            if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
            if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
            
            // Draw particle with glow
            const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 3);
            gradient.addColorStop(0, `hsla(${p.hue}, 70%, 60%, ${p.opacity})`);
            gradient.addColorStop(1, 'transparent');
            
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius * 3, 0, Math.PI * 2);
            ctx.fill();
            
            // Connect nearby particles
            particles.slice(i + 1).forEach(p2 => {
                const dx = p.x - p2.x;
                const dy = p.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < 120) {
                    ctx.strokeStyle = `hsla(${p.hue}, 70%, 60%, ${(1 - dist / 120) * 0.15})`;
                    ctx.lineWidth = 0.5;
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.stroke();
                }
            });
        });
        
        STATE.particlesAnimationId = requestAnimationFrame(animate);
    }
    
    animate();
    
    // Resize handler
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }, 250);
    });
}

// ====================================
// FLOATING HEARTS
// ====================================

function initFloatingHearts() {
    const container = document.getElementById('floatingHearts');
    if (!container) return;
    
    setInterval(() => {
        if (STATE.isEnvelopeOpen) {
            createFloatingHeart(container);
        }
    }, 2000);
}

function createFloatingHeart(container) {
    const heart = document.createElement('div');
    const size = Math.random() * 20 + 15;
    const startX = Math.random() * window.innerWidth;
    const drift = (Math.random() - 0.5) * 100;
    
    heart.textContent = '❤';
    heart.style.cssText = `
        position: absolute;
        font-size: ${size}px;
        left: ${startX}px;
        bottom: -50px;
        opacity: 0;
        pointer-events: none;
        filter: hue-rotate(${Math.random() * 60}deg);
        animation: heartFloat ${Math.random() * 3 + 4}s ease-out forwards;
    `;
    
    container.appendChild(heart);
    
    // Add dynamic animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes heartFloat {
            0% {
                transform: translateY(0) translateX(0) scale(0) rotate(0deg);
                opacity: 0;
            }
            10% {
                opacity: 0.8;
            }
            90% {
                opacity: 0.4;
            }
            100% {
                transform: translateY(-${window.innerHeight + 100}px) translateX(${drift}px) scale(1.2) rotate(${Math.random() * 360}deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    setTimeout(() => {
        heart.remove();
        style.remove();
    }, 7000);
}

// ====================================
// ENVELOPE INTERACTIONS - ULTRA SMOOTH
// ====================================

function initEnvelope() {
    const envelope = document.getElementById('envelope');
    if (!envelope) return;
    
    // Touch and click events
    envelope.addEventListener('click', openEnvelope);
    envelope.addEventListener('touchstart', handleEnvelopeTouch, { passive: true });
    
    // Keyboard support
    envelope.setAttribute('tabindex', '0');
    envelope.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openEnvelope();
        }
    });
}

function handleEnvelopeTouch(e) {
    if (STATE.isEnvelopeOpen) return;
    
    const touch = e.touches[0];
    const seal = document.querySelector('.wax-seal');
    
    if (seal) {
        const rect = seal.getBoundingClientRect();
        const touchX = touch.clientX;
        const touchY = touch.clientY;
        
        // Check if touch is on seal
        const isOnSeal = 
            touchX >= rect.left &&
            touchX <= rect.right &&
            touchY >= rect.top &&
            touchY <= rect.bottom;
        
        if (isOnSeal) {
            // Add touch feedback
            seal.style.transform = 'translateX(-50%) scale(0.95)';
            setTimeout(() => {
                seal.style.transform = '';
            }, 150);
        }
    }
}

function openEnvelope() {
    if (STATE.isEnvelopeOpen) return;
    
    const envelope = document.getElementById('envelope');
    if (!envelope) return;
    
    STATE.isEnvelopeOpen = true;
    envelope.classList.add('opened');
    
    // Play seal break sound
    if (CONFIG.enableSound) {
        playSealBreakSound();
    }
    
    // Haptic feedback
    triggerHaptic([100, 50, 100, 50, 150]);
    
    // Trigger confetti after animation
    setTimeout(() => {
        launchConfetti();
    }, 1200);
    
    // Start floating hearts
    setTimeout(() => {
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                const container = document.getElementById('floatingHearts');
                if (container) createFloatingHeart(container);
            }, i * 200);
        }
    }, 1500);
    
    console.log('💌 Enveloppe ouverte');
}

// ====================================
// MENU NAVIGATION
// ====================================

function initMenu() {
    const menuBtn = document.getElementById('menuBtn');
    const navOverlay = document.getElementById('navOverlay');
    const navClose = document.getElementById('navClose');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (!menuBtn || !navOverlay) return;
    
    menuBtn.addEventListener('click', () => {
        toggleMenu(true);
    });
    
    if (navClose) {
        navClose.addEventListener('click', () => {
            toggleMenu(false);
        });
    }
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = link.getAttribute('href');
            toggleMenu(false);
            
            setTimeout(() => {
                smoothScrollTo(target);
            }, 400);
        });
    });
    
    // Close on overlay click
    navOverlay.addEventListener('click', (e) => {
        if (e.target === navOverlay) {
            toggleMenu(false);
        }
    });
}

function toggleMenu(open) {
    const menuBtn = document.getElementById('menuBtn');
    const navOverlay = document.getElementById('navOverlay');
    
    if (open) {
        menuBtn.classList.add('active');
        navOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        triggerHaptic([50]);
    } else {
        menuBtn.classList.remove('active');
        navOverlay.classList.remove('active');
        document.body.style.overflow = '';
        triggerHaptic([30]);
    }
}

function smoothScrollTo(selector) {
    const element = document.querySelector(selector);
    if (!element) return;
    
    const card = document.querySelector('.invitation-card');
    if (card) {
        const targetTop = element.offsetTop - card.offsetTop;
        card.scrollTo({
            top: targetTop - 20,
            behavior: 'smooth'
        });
    }
}

// ====================================
// COUNTDOWN - ARABIC NUMERALS
// ====================================

function initCountdown() {
    updateCountdown();
    STATE.countdownInterval = setInterval(updateCountdown, 1000);
}

function updateCountdown() {
    const now = new Date().getTime();
    const distance = CONFIG.weddingDate.getTime() - now;
    
    if (distance < 0) {
        clearInterval(STATE.countdownInterval);
        displayArabicNumber('days', '000');
        displayArabicNumber('hours', '00');
        displayArabicNumber('minutes', '00');
        return;
    }
    
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    
    displayArabicNumber('days', String(days).padStart(3, '0'));
    displayArabicNumber('hours', String(hours).padStart(2, '0'));
    displayArabicNumber('minutes', String(minutes).padStart(2, '0'));
}

function displayArabicNumber(elementId, value) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    const arabicValue = value.split('').map(digit => 
        CONFIG.arabicNumerals[parseInt(digit)]
    ).join('');
    
    if (element.textContent !== arabicValue) {
        element.style.transform = 'scale(1.2)';
        element.textContent = arabicValue;
        setTimeout(() => {
            element.style.transform = 'scale(1)';
        }, 200);
    }
}

// ====================================
// AUDIO CONTROL - WEB AUDIO API
// ====================================

function initAudio() {
    const audioBtn = document.getElementById('audioBtn');
    if (!audioBtn) return;
    
    audioBtn.addEventListener('click', toggleAudio);
}

function toggleAudio() {
    const audioBtn = document.getElementById('audioBtn');
    
    if (STATE.isAudioPlaying) {
        stopBackgroundMusic();
        audioBtn.classList.remove('playing');
        STATE.isAudioPlaying = false;
    } else {
        playBackgroundMusic();
        audioBtn.classList.add('playing');
        STATE.isAudioPlaying = true;
    }
    
    triggerHaptic([40]);
}

function playBackgroundMusic() {
    if (!STATE.audioContext) {
        try {
            STATE.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {
            console.warn('Web Audio API not supported');
            return;
        }
    }
    
    // Create ambient musical tones (simplified)
    const notes = [220, 246.94, 261.63, 293.66, 329.63]; // A, B, C, D, E
    
    function playNote(frequency, startTime, duration) {
        const osc = STATE.audioContext.createOscillator();
        const gain = STATE.audioContext.createGain();
        
        osc.connect(gain);
        gain.connect(STATE.audioContext.destination);
        
        osc.frequency.value = frequency;
        osc.type = 'sine';
        
        gain.gain.setValueAtTime(0, startTime);
        gain.gain.linearRampToValueAtTime(0.02, startTime + 0.1);
        gain.gain.linearRampToValueAtTime(0.01, startTime + duration - 0.1);
        gain.gain.linearRampToValueAtTime(0, startTime + duration);
        
        osc.start(startTime);
        osc.stop(startTime + duration);
    }
    
    function schedulePattern() {
        if (!STATE.isAudioPlaying) return;
        
        const now = STATE.audioContext.currentTime;
        notes.forEach((note, i) => {
            playNote(note, now + i * 0.5, 0.8);
        });
        
        setTimeout(schedulePattern, 4000);
    }
    
    schedulePattern();
}

function stopBackgroundMusic() {
    // Stop is handled by not scheduling new notes
    STATE.isAudioPlaying = false;
}

function playSealBreakSound() {
    if (!CONFIG.enableSound) return;
    
    try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        
        // Create "breaking" sound effect
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        
        osc.type = 'square';
        osc.frequency.setValueAtTime(800, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(100, audioCtx.currentTime + 0.3);
        
        gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
        
        osc.start();
        osc.stop(audioCtx.currentTime + 0.3);
    } catch (e) {
        console.warn('Could not play sound');
    }
}

// ====================================
// CONFETTI - PREMIUM ANIMATION
// ====================================

function launchConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const pieces = [];
    const colors = [
        '#d4af37', // Gold
        '#f4e5b8', // Light gold
        '#ff6b9d', // Pink
        '#c44569', // Rose
        '#f8b500', // Amber
        '#ffffff'  // White
    ];
    
    // Create confetti pieces
    for (let i = 0; i < CONFIG.confettiPieces; i++) {
        pieces.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            w: Math.random() * 8 + 4,
            h: Math.random() * 4 + 2,
            vx: (Math.random() - 0.5) * 6,
            vy: Math.random() * 3 + 2,
            rotation: Math.random() * 360,
            rotationSpeed: (Math.random() - 0.5) * 15,
            color: colors[Math.floor(Math.random() * colors.length)],
            opacity: 1
        });
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        let activeCount = 0;
        
        pieces.forEach(p => {
            p.y += p.vy;
            p.x += p.vx;
            p.vy += 0.1; // Gravity
            p.rotation += p.rotationSpeed;
            
            if (p.y > canvas.height - 100) {
                p.opacity -= 0.02;
            }
            
            if (p.y < canvas.height && p.opacity > 0) {
                activeCount++;
                
                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate((p.rotation * Math.PI) / 180);
                ctx.globalAlpha = p.opacity;
                ctx.fillStyle = p.color;
                ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
                ctx.restore();
            }
        });
        
        if (activeCount > 0) {
            requestAnimationFrame(animate);
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    }
    
    animate();
    triggerHaptic([50, 30, 50, 30, 100]);
}

// ====================================
// RSVP MODAL
// ====================================

function openRSVP() {
    const modal = document.getElementById('rsvpModal');
    if (!modal) return;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    setTimeout(() => {
        const firstInput = modal.querySelector('input');
        if (firstInput) firstInput.focus();
    }, 400);
    
    triggerHaptic([50]);
}

function closeRSVP() {
    const modal = document.getElementById('rsvpModal');
    if (!modal) return;
    
    modal.classList.remove('active');
    document.body.style.overflow = '';
    
    triggerHaptic([30]);
}

function changeCount(delta) {
    STATE.guestCount = Math.max(1, Math.min(10, STATE.guestCount + delta));
    
    const arabicCount = CONFIG.arabicNumerals[STATE.guestCount];
    document.getElementById('guestCount').textContent = arabicCount;
    
    triggerHaptic([20]);
}

function submitRSVP(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    
    const rsvpData = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        guestCount: STATE.guestCount,
        attendance: formData.get('attendance'),
        dietary: formData.get('dietary'),
        message: formData.get('message'),
        timestamp: new Date().toISOString()
    };
    
    // Validate
    if (!rsvpData.name || !rsvpData.email) {
        showToast('⚠️ الرجاء ملء جميع الحقول المطلوبة', 'error');
        return;
    }
    
    // Show loading
    const submitBtn = form.querySelector('.btn-submit');
    const originalHTML = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span class="btn-text">جاري الإرسال...</span>';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        sendRSVPEmail(rsvpData);
        
        // Save to localStorage
        localStorage.setItem('wedding_rsvp', JSON.stringify(rsvpData));
        
        submitBtn.innerHTML = originalHTML;
        submitBtn.disabled = false;
        
        closeRSVP();
        
        if (rsvpData.attendance === 'yes') {
            showToast('🎉 شكراً لتأكيد حضوركم! نراكم قريباً', 'success');
            launchConfetti();
        } else {
            showToast('💔 نأسف لعدم تمكنكم من الحضور', 'info');
        }
        
        form.reset();
        STATE.guestCount = 1;
        document.getElementById('guestCount').textContent = '١';
    }, 1500);
}

function sendRSVPEmail(data) {
    const subject = encodeURIComponent(`تأكيد حضور - ${data.name}`);
    const body = encodeURIComponent(`
تأكيد حضور جديد:

الاسم: ${data.name}
البريد الإلكتروني: ${data.email}
الهاتف: ${data.phone || 'غير محدد'}
عدد المدعوين: ${data.guestCount}
الحضور: ${data.attendance === 'yes' ? 'نعم ✨' : 'لا 💔'}
قيود غذائية: ${data.dietary || 'لا يوجد'}

رسالة:
${data.message || 'لا توجد رسالة'}

---
تم الإرسال في: ${new Date(data.timestamp).toLocaleString('ar-SA')}
    `);
    
    window.location.href = `mailto:${CONFIG.email}?subject=${subject}&body=${body}`;
}

// ====================================
// CALENDAR INTEGRATION
// ====================================

function addToCalendar() {
    const event = {
        title: 'زفاف سدرة و طارق',
        description: 'احتفال الزفاف - يسعدنا حضوركم',
        location: 'قصر فرساي، فرنسا',
        start: CONFIG.weddingDate,
        end: new Date(CONFIG.weddingDate.getTime() + 8 * 60 * 60 * 1000)
    };
    
    createICSFile(event);
    showToast('📅 تم تنزيل الحدث! افتح الملف لإضافته للتقويم', 'success');
}

function createICSFile(event) {
    const formatDate = (date) => {
        return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    };
    
    const ics = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Sedra & Tarek Wedding//AR
BEGIN:VEVENT
UID:${Date.now()}@sedratarek.wedding
DTSTAMP:${formatDate(new Date())}
DTSTART:${formatDate(event.start)}
DTEND:${formatDate(event.end)}
SUMMARY:${event.title}
DESCRIPTION:${event.description}
LOCATION:${event.location}
STATUS:CONFIRMED
BEGIN:VALARM
TRIGGER:-P1D
ACTION:DISPLAY
DESCRIPTION:تذكير: زفاف سدرة و طارق غداً!
END:VALARM
END:VEVENT
END:VCALENDAR`;
    
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'wedding-sedra-tarek.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

// ====================================
// SHARE FUNCTIONALITY
// ====================================

async function shareInvitation() {
    const shareData = {
        title: 'زفاف سدرة و طارق',
        text: 'يسعدنا دعوتكم لحضور زفافنا - ١٧ يوليو ٢٠٢٦',
        url: window.location.href
    };
    
    if (navigator.share) {
        try {
            await navigator.share(shareData);
            showToast('✅ تمت المشاركة بنجاح', 'success');
        } catch (err) {
            if (err.name !== 'AbortError') {
                fallbackShare();
            }
        }
    } else {
        fallbackShare();
    }
}

function fallbackShare() {
    const url = window.location.href;
    
    if (navigator.clipboard) {
        navigator.clipboard.writeText(url).then(() => {
            showToast('📋 تم نسخ الرابط', 'success');
        });
    } else {
        // Fallback for older browsers
        const input = document.createElement('input');
        input.value = url;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
        showToast('📋 تم نسخ الرابط', 'success');
    }
}

// ====================================
// TOAST NOTIFICATIONS
// ====================================

function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    if (!toast) return;
    
    toast.textContent = message;
    toast.className = `toast ${type} show`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 4000);
    
    triggerHaptic([30]);
}

// ====================================
// SCROLL EFFECTS
// ====================================

function initScrollEffects() {
    const card = document.querySelector('.invitation-card');
    if (!card) return;
    
    card.addEventListener('scroll', () => {
        const scrolled = card.scrollTop;
        const sections = card.querySelectorAll('.section-timeline, .section-location');
        
        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            const cardRect = card.getBoundingClientRect();
            
            if (rect.top < cardRect.bottom && rect.bottom > cardRect.top) {
                section.style.opacity = '1';
                section.style.transform = 'translateY(0)';
            }
        });
    });
}

// ====================================
// KEYBOARD NAVIGATION
// ====================================

function initKeyboardNav() {
    document.addEventListener('keydown', (e) => {
        // Escape key
        if (e.key === 'Escape') {
            const modal = document.getElementById('rsvpModal');
            const nav = document.getElementById('navOverlay');
            
            if (modal && modal.classList.contains('active')) {
                closeRSVP();
            } else if (nav && nav.classList.contains('active')) {
                toggleMenu(false);
            }
        }
    });
}

// ====================================
// HAPTIC FEEDBACK
// ====================================

function triggerHaptic(pattern) {
    if (!CONFIG.enableHaptic || !navigator.vibrate) return;
    
    try {
        navigator.vibrate(pattern);
    } catch (e) {
        // Silently fail if not supported
    }
}

// ====================================
// UTILITY FUNCTIONS
// ====================================

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func(...args), wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ====================================
// ERROR HANDLING
// ====================================

window.addEventListener('error', (e) => {
    console.error('❌ Error:', e.error);
});

window.addEventListener('unhandledrejection', (e) => {
    console.error('❌ Unhandled rejection:', e.reason);
});

// ====================================
// CLEANUP
// ====================================

window.addEventListener('beforeunload', () => {
    if (STATE.particlesAnimationId) {
        cancelAnimationFrame(STATE.particlesAnimationId);
    }
    if (STATE.countdownInterval) {
        clearInterval(STATE.countdownInterval);
    }
});

console.log('🎊 Script chargé - Invitation premium prête');
