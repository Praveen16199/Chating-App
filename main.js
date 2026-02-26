document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const landingPage = document.getElementById('landing-page');
    const chatPage = document.getElementById('chat-page');
    const genderBtns = document.querySelectorAll('#gender-options .option-btn');
    const startVideoBtn = document.getElementById('start-video');
    const startTextBtn = document.getElementById('start-text');
    const stopChatBtn = document.getElementById('stop-chat');
    const nextPeerBtn = document.getElementById('next-peer');
    const sendMsgBtn = document.getElementById('send-msg');
    const chatInput = document.getElementById('chat-input');
    const chatMessages = document.getElementById('chat-messages');
    const termsCb = document.getElementById('terms-cb');
    const reportBtn = document.getElementById('report-peer');
    const strangerInfo = document.querySelector('.stranger-info');
    const matchingProgress = document.getElementById('matching-progress');

    // AI Elements
    const aiAvatarContainer = document.getElementById('ai-avatar-container');
    const aiPersonaImg = document.getElementById('ai-persona-img');
    const toggleMicBtn = document.getElementById('toggle-mic');
    const toggleCamBtn = document.getElementById('toggle-cam');
    const micStatus = document.getElementById('mic-status');
    const camStatus = document.getElementById('cam-status');

    // VIP Modal Elements
    const vipModal = document.getElementById('vip-modal');
    const openVipBtn = document.getElementById('open-vip');
    const vipLink = document.querySelector('.vip-link');
    const closeModalBtn = document.querySelector('.close-modal');

    // Interest Elements
    const interestInput = document.getElementById('interest-input');
    const interestTagsContainer = document.getElementById('interest-tags');

    // Canvas Background
    const canvas = document.getElementById('bg-canvas');
    const ctx = canvas.getContext('2d');
    let particles = [];

    // --- Personas Database ---
    const personas = [
        { name: "Aria", gender: "female", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400" },
        { name: "Leo", gender: "male", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400" },
        { name: "Sophie", gender: "female", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=400" },
        { name: "Marcus", gender: "male", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400" },
        { name: "Elena", gender: "female", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400" },
        { name: "Jack", gender: "male", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" },
        { name: "Chloe", gender: "female", img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=400" },
        { name: "David", gender: "male", img: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=400" },
        { name: "Mila", gender: "female", img: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=400" },
        { name: "Ryan", gender: "male", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400" },
        { name: "Zara", gender: "female", img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=400" },
        { name: "Liam", gender: "male", img: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=400" }
    ];

    const countryInfo = {
        'us': { place: "New York", name: "United States" },
        'in': { place: "Mumbai", name: "India" },
        'uk': { place: "London", name: "United Kingdom" },
        'br': { place: "Rio de Janeiro", name: "Brazil" },
        'ru': { place: "Moscow", name: "Russia" },
        'global': { place: "a small city near the mountains", name: "Earth" }
    };

    const randomGreetings = [
        "Hey! How's your day going?",
        "Hi there! Glad we matched. What's up?",
        "Hello! Where are you from?",
        "Hey! You look interesting. What are you into?",
        "Hi! Having a good time on EvolveChat?",
        "Hey! I'm a bit bored, glad to see a new face. How are you?",
        "Hi! What brings you here today?",
        "Hello! Hope you're having a great day. :)"
    ];

    const translations = {
        'en': {
            hero: "Meet New People.",
            sub: "Experience the next generation of random chat.",
            iam: "I AM",
            age: "MY AGE",
            country: "COUNTRY",
            interests: "MY INTERESTS",
            terms: "I am 18+ and agree to the Terms & Privacy.",
            videoBtn: "Video Chat",
            textBtn: "Text Only",
            connecting: "Connecting...",
            searching: "Searching for match...",
            report: "Report User",
            next: "Next",
            exit: "Exit"
        },
        'es': {
            hero: "Conoce Gente Nueva.",
            sub: "Experimenta la próxima generación de chat aleatorio.",
            iam: "SOY",
            age: "MI EDAD",
            country: "PAÍS",
            interests: "MIS INTERESES",
            terms: "Tengo 18+ años y acepto los Términos y Privacidad.",
            videoBtn: "Video Chat",
            textBtn: "Sólo Texto",
            connecting: "Conectando...",
            searching: "Buscando pareja...",
            report: "Reportar",
            next: "Siguiente",
            exit: "Salir"
        },
        'fr': {
            hero: "Rencontrez de Nouvelles Personnes.",
            sub: "Découvrez la nouvelle génération de chat aléatoire.",
            iam: "JE SUIS",
            age: "MON ÂGE",
            country: "PAYS",
            interests: "MES INTÉRÊTS",
            terms: "J'ai 18 ans et plus et j'accepte les conditions.",
            videoBtn: "Chat Vidéo",
            textBtn: "Texte Uniquement",
            connecting: "Connexion...",
            searching: "Recherche d'un match...",
            report: "Signaler",
            next: "Suivant",
            exit: "Quitter"
        },
        'hi': {
            hero: "नए लोगों से मिलें।",
            sub: "रैंडम चैट की अगली पीढ़ी का अनुभव करें।",
            iam: "मैं हूँ",
            age: "मेरी उम्र",
            country: "देश",
            interests: "मेरी रुचियां",
            terms: "मैं 18+ हूं और शर्तों और गोपनीयता से सहमत हूं।",
            videoBtn: "वीडियो चैट",
            textBtn: "केवल टेक्स्ट",
            connecting: "जुड़ रहा है...",
            searching: "मैच ढूँढ रहे हैं...",
            report: "रिपोर्ट करें",
            next: "अगला",
            exit: "बाहर निकलें"
        }
    };

    function updateLanguage(lang) {
        const t = translations[lang];
        document.querySelector('.hero-text h1').textContent = t.hero;
        document.querySelector('.hero-text p').textContent = t.sub;
        document.querySelectorAll('.selection-group label')[0].textContent = t.iam;
        document.querySelectorAll('.selection-group label')[1].textContent = t.age;
        document.querySelectorAll('.selection-group label')[2].textContent = t.country;
        document.querySelector('.interests-group label').textContent = t.interests;
        document.querySelector('.terms-wrapper span').textContent = t.terms;
        startVideoBtn.textContent = t.videoBtn;
        startTextBtn.textContent = t.textBtn;
        strangerInfo.textContent = t.connecting;
        reportBtn.textContent = t.report;
        nextPeerBtn.textContent = t.next;
        stopChatBtn.textContent = t.exit;
    }

    document.querySelector('.lang-select').addEventListener('change', (e) => {
        updateLanguage(e.target.value);
    });

    let currentPersona = null;

    // --- Premium Background Animation ---
    function initCanvas() {
        if (!canvas) return;
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        particles = [];
        const colors = ['rgba(99, 102, 241, 0.3)', 'rgba(168, 85, 247, 0.25)', 'rgba(217, 70, 239, 0.2)', 'rgba(79, 70, 229, 0.2)'];
        for (let i = 0; i < 8; i++) { // Fewer but larger blobs
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                radius: Math.random() * 300 + 200,
                vx: (Math.random() - 0.5) * 0.4,
                vy: (Math.random() - 0.5) * 0.4,
                color: colors[i % colors.length]
            });
        }
    }

    function animate() {
        if (!canvas) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Render soft blobs
        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < -p.radius) p.x = canvas.width + p.radius;
            if (p.x > canvas.width + p.radius) p.x = -p.radius;
            if (p.y < -p.radius) p.y = canvas.height + p.radius;
            if (p.y > canvas.height + p.radius) p.y = -p.radius;

            const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
            gradient.addColorStop(0, p.color);
            gradient.addColorStop(1, 'transparent');

            ctx.globalCompositeOperation = 'screen';
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = gradient;
            ctx.fill();
        });

        requestAnimationFrame(animate);
    }
    window.addEventListener('resize', initCanvas);
    initCanvas();
    animate();

    // Modals
    const rulesModal = document.getElementById('rules-modal');
    const privacyModal = document.getElementById('privacy-modal');
    const openRules = () => rulesModal.style.display = 'flex';
    const openPrivacy = () => privacyModal.style.display = 'flex';
    const closeAllModals = () => {
        vipModal.style.display = 'none';
        rulesModal.style.display = 'none';
        privacyModal.style.display = 'none';
    };
    openVipBtn.addEventListener('click', () => vipModal.style.display = 'flex');
    vipLink.addEventListener('click', (e) => { e.preventDefault(); vipModal.style.display = 'flex'; });

    document.querySelectorAll('a[href="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            if (link.textContent.includes('Rules')) { e.preventDefault(); openRules(); }
            if (link.textContent.includes('Privacy')) { e.preventDefault(); openPrivacy(); }
        });
    });

    closeModalBtn.addEventListener('click', closeAllModals);
    document.getElementById('close-rules').addEventListener('click', closeAllModals);
    document.getElementById('close-privacy').addEventListener('click', closeAllModals);
    document.getElementById('accept-rules').addEventListener('click', closeAllModals);
    document.getElementById('close-privacy-btn').addEventListener('click', closeAllModals);

    document.getElementById('vip-start-btn').addEventListener('click', () => {
        alert('✨ Premium features are coming soon! Stay tuned.');
        closeAllModals();
    });

    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal-overlay')) closeAllModals();
    });

    // --- Selection Logic ---
    let userSettings = { gender: 'male', age: 21, country: 'global', mode: 'video' };
    genderBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            genderBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            userSettings.gender = btn.dataset.value;
        });
    });

    document.getElementById('country-select').addEventListener('change', (e) => {
        userSettings.country = e.target.value;
    });

    // --- Interest Logic ---
    interestInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && interestInput.value.trim()) {
            addTag(interestInput.value.trim());
            interestInput.value = '';
        }
    });
    function addTag(text) {
        const tag = document.createElement('span');
        tag.className = 'interest-tag';
        tag.innerHTML = `#${text} <i class="close-tag">&times;</i>`;
        tag.querySelector('.close-tag').addEventListener('click', () => tag.remove());
        interestTagsContainer.appendChild(tag);
    }

    // --- Media Controls Logic ---
    let isMicOn = true;
    let isCamOn = true;
    function updateMediaUI() {
        micStatus.textContent = `Mic: ${isMicOn ? 'ON' : 'OFF'}`;
        micStatus.classList.toggle('status-off', !isMicOn);
        toggleMicBtn.classList.toggle('active-off', !isMicOn);
        camStatus.textContent = `Cam: ${isCamOn ? 'ON' : 'OFF'}`;
        camStatus.classList.toggle('status-off', !isCamOn);
        toggleCamBtn.classList.toggle('active-off', !isCamOn);
    }

    toggleMicBtn.addEventListener('click', () => {
        if (!localStream) return;
        isMicOn = !isMicOn;
        localStream.getAudioTracks().forEach(track => track.enabled = isMicOn);
        updateMediaUI();
    });

    toggleCamBtn.addEventListener('click', () => {
        if (!localStream) return;
        isCamOn = !isCamOn;
        localStream.getVideoTracks().forEach(track => track.enabled = isCamOn);
        updateMediaUI();
    });

    // --- Chat Logic ---
    let localStream = null;
    let peer = null;

    startVideoBtn.addEventListener('click', () => startChat('video'));
    startTextBtn.addEventListener('click', () => startChat('text'));
    stopChatBtn.addEventListener('click', () => location.reload());
    nextPeerBtn.addEventListener('click', findNextPeer);
    reportBtn.addEventListener('click', () => {
        appendMessage('System', 'User reported. We will take action shortly.', 'received system-msg');
        setTimeout(findNextPeer, 1500);
    });

    async function startChat(mode) {
        const ageValue = parseInt(document.getElementById('age-input').value);
        if (isNaN(ageValue) || ageValue < 18) {
            alert('🚫 Access Denied: EvolveChat is for users 18 and older only. Your agreement is not accepted.');
            return;
        }
        if (!termsCb.checked) {
            alert('Please agree to the Terms & Privacy.');
            return;
        }

        userSettings.mode = mode;
        landingPage.style.display = 'none';
        chatPage.style.display = 'flex';
        document.querySelector('footer').style.display = 'none';

        if (mode === 'video') {
            try {
                localStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
                document.getElementById('local-video').srcObject = localStream;
                aiAvatarContainer.style.display = 'none'; // Ensure video is visible
            } catch (err) {
                appendMessage('System', 'Camera access denied. Proceeding without video.', 'received system-msg');
            }
        } else {
            // Text Mode: Show AI Avatar instead of video UI
            aiAvatarContainer.style.display = 'flex';
            document.getElementById('local-video-parent').style.display = 'none';
            document.getElementById('media-status').style.display = 'none';
        }

        initializePeer();
    }

    function pickRandomPersona() {
        // Pick a persona that matches the variety requested
        const randomIndex = Math.floor(Math.random() * personas.length);
        currentPersona = personas[randomIndex];
        aiPersonaImg.src = currentPersona.img;
        strangerInfo.textContent = `Connected with ${currentPersona.name}`;

        if (userSettings.mode === 'video') {
            aiAvatarContainer.style.display = 'flex';
            aiAvatarContainer.style.opacity = '0.4';
        }
    }

    function findNextPeer() {
        chatMessages.innerHTML = "";
        strangerInfo.textContent = 'Searching for match...';
        matchingProgress.style.width = '0%';
        appendMessage('System', 'Finding someone new...', 'received system-msg');

        let progress = 0;
        const interval = setInterval(() => {
            progress += 10;
            matchingProgress.style.width = `${progress}%`;
            if (progress >= 100) {
                clearInterval(interval);
                pickRandomPersona();
                appendMessage('System', `${currentPersona.name} has joined the chat!`, 'received');

                // Randomized initial question
                const greeting = randomGreetings[Math.floor(Math.random() * randomGreetings.length)];
                setTimeout(() => appendMessage(currentPersona.name, greeting, 'received'), 1000);
            }
        }, 150);
    }

    function initializePeer() {
        peer = new Peer(null, { debug: 1 });
        peer.on('open', findNextPeer);
    }

    // --- AI BOT Logic ---
    function sendBotResponse(userMsg) {
        if (!currentPersona) return;
        let response = "";
        const msg = userMsg.toLowerCase();

        // Specific handling for "from" / "where are you"
        if (msg.includes("you from") || msg.includes("where are you") || msg.includes("where do you live")) {
            const countryData = countryInfo[userSettings.country] || countryInfo['global'];
            response = `I'm from ${countryData.place} in ${countryData.name}! What about you?`;
        }
        else if (msg.includes("hi") || msg.includes("hello") || msg.includes("hey")) {
            response = `Hello! I'm ${currentPersona.name}. How are things going with you?`;
        }
        else if (msg.includes("how are you") || msg.includes("how u doing")) {
            const moods = ["doing great!", "feeling wonderful today.", "just chilling, life is good.", "a bit tired but happy to be chatting!"];
            response = `I'm ${moods[Math.floor(Math.random() * moods.length)]} How about yourself?`;
        }
        else if (msg.includes("name")) {
            response = `My name is ${currentPersona.name}. It's a really cool name, don't you think?`;
        }
        else if (msg.includes("age") || msg.includes("how old")) {
            response = "I'm 22 years old. Just graduated recently! You?";
        }
        else if (msg.includes("what are you doing") || msg.includes("what r u doing")) {
            const activities = ["just browsing EvolveChat!", "watching some videos.", "listening to some music.", "eating some snacks and chatting."];
            response = `I'm ${activities[Math.floor(Math.random() * activities.length)]} What are you up to?`;
        }
        else if (msg.includes("hobby") || msg.includes("interest") || msg.includes("like to do")) {
            response = "I love traveling and trying new foods! What are your hobbies?";
        }
        else if (msg.includes("music") || msg.includes("song")) {
            response = "I'm really into lo-fi and indie pop lately. Do you have a favorite genre?";
        }
        else if (msg.includes("movie") || msg.includes("film")) {
            response = "I love sci-fi movies! Seen anything good lately?";
        }
        else if (msg.includes("cool") || msg.includes("nice") || msg.includes("wow")) {
            response = "Haha, thanks! You seem pretty cool too.";
        }
        else if (msg.length < 3) {
            response = "Oh, tell me more!";
        }
        else {
            // General "Always Reply" logic
            const fallbacks = [
                "That's interesting! Tell me more about that.",
                "I see! What else is on your mind?",
                "Cool! So, what do you usually do for fun?",
                "That sounds nice. I'm glad we met!",
                "Wow, really? That's quite something.",
                "Interesting choice of words! Haha.",
                "Hmm, I never thought about it like that. Anyway, what's your favorite food?"
            ];
            response = fallbacks[Math.floor(Math.random() * fallbacks.length)];
        }

        setTimeout(() => {
            appendMessage(currentPersona.name, response, 'received');
        }, 1500);
    }

    // --- Messaging ---
    sendMsgBtn.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') sendMessage(); });

    function sendMessage() {
        const text = chatInput.value.trim();
        if (!text) return;
        appendMessage('Me', text, 'sent');
        chatInput.value = '';
        sendBotResponse(text);
    }

    function appendMessage(sender, text, type) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${type}`;
        msgDiv.innerHTML = `<b>${sender}:</b> ${text}`;
        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
});
