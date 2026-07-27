gsap.registerPlugin(ScrollTrigger);

// 1. Smooth Scrolling
const lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smooth: true });
function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
requestAnimationFrame(raf);

document.querySelectorAll('.nav-link[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetElement = document.querySelector(this.getAttribute('href'));
        if (targetElement) lenis.scrollTo(targetElement, { offset: -80, duration: 1.5 });
    });
});

window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    document.getElementById("progress-bar").style.width = (winScroll / height) * 100 + "%";
});

// 2. Ambient Sound Logic
const soundToggle = document.getElementById('sound-toggle');
const ambientSound = document.getElementById('ambient-sound');
let isSoundPlaying = false;
soundToggle.addEventListener('click', () => {
    if (isSoundPlaying) {
        ambientSound.pause();
        soundToggle.innerText = '🔈';
        soundToggle.title = 'Play Ambient Sound';
    } else {
        ambientSound.play();
        soundToggle.innerText = '🔊';
        soundToggle.title = 'Pause Ambient Sound';
    }
    isSoundPlaying = !isSoundPlaying;
});

// 3. Canvas Constellation Animation
const canvas = document.getElementById('tech-canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth; canvas.height = window.innerHeight;

let particlesArray = [];
class Particle {
    constructor() {
        this.x = Math.random() * canvas.width; this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = (Math.random() - 0.5) * 1.2; this.speedY = (Math.random() - 0.5) * 1.2;
        this.color = ['#3b82f6', '#a855f7', '#ec4899'][Math.floor(Math.random() * 3)];
    }
    update() {
        this.x += this.speedX; this.y += this.speedY;
        if (this.x > canvas.width || this.x < 0) this.speedX = -this.speedX;
        if (this.y > canvas.height || this.y < 0) this.speedY = -this.speedY;
    }
    draw() { ctx.fillStyle = this.color; ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2); ctx.fill(); }
}
function initParticles() { particlesArray = []; for (let i = 0; i < 80; i++) particlesArray.push(new Particle()); }
function connectParticles() {
    for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a; b < particlesArray.length; b++) {
            if (((particlesArray[a].x - particlesArray[b].x) ** 2 + (particlesArray[a].y - particlesArray[b].y) ** 2) < (canvas.width * canvas.height / 64)) {
                ctx.strokeStyle = 'rgba(168, 85, 247, 0.08)'; ctx.lineWidth = 0.6; ctx.beginPath();
                ctx.moveTo(particlesArray[a].x, particlesArray[a].y); ctx.lineTo(particlesArray[b].x, particlesArray[b].y); ctx.stroke();
            }
        }
    }
}
function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particlesArray.forEach(p => { p.update(); p.draw(); }); connectParticles(); requestAnimationFrame(animateParticles);
}
initParticles(); animateParticles();
window.addEventListener('resize', () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; initParticles(); });

const blob = document.getElementById('colorful-blob');
window.addEventListener('mousemove', (e) => { gsap.to(blob, { x: e.clientX - 300, y: e.clientY - 300, duration: 0.8, ease: "power2.out" }); });

// 4. Preloader & Terminal
const terminalContent = "> Initializing Python Virtual Environment...\n> Activating Django / FastAPI Engines...\n> Connecting to PostgreSQL Database...\n> Loading Neural Network Models (OpenCV)...\n> Status: ALL SYSTEMS ONLINE.\n> Ready to build scalable backend architectures.";
let charIndex = 0;
function typeTerminalText() {
    if (charIndex < terminalContent.length) {
        document.getElementById("terminal-text").innerHTML += terminalContent.charAt(charIndex) === '\n' ? "<br/>" : terminalContent.charAt(charIndex);
        charIndex++; setTimeout(typeTerminalText, 40);
    }
}

window.addEventListener("load", () => {
    gsap.timeline().to(".loader-text", { opacity: 1, duration: 1, ease: "power2.out" })
    .to("#loader", { yPercent: -100, duration: 1.2, ease: "power4.inOut", delay: 0.8 })
    .to(blob, { opacity: 1, duration: 2 }, "-=1")
    .from(".reveal-text", { y: 20, opacity: 0, duration: 1, ease: "power3.out" }, "-=1.5")
    .from(".hero-title", { y: 100, opacity: 0, duration: 1.2, ease: "power4.out", stagger: 0.2 }, "-=1.2")
    .call(typeTerminalText, null, "+=0.5");
});

gsap.utils.toArray([".section-title", ".terminal-box", ".exp-row"]).forEach(el => {
    gsap.from(el, { scrollTrigger: { trigger: el, start: "top 85%" }, y: 40, opacity: 0, duration: 1, ease: "power3.out" });
});

// 5. API Playground Fake Fetch Logic
const runApiBtn = document.getElementById('run-api-btn');
const apiOutput = document.getElementById('api-output');
const fakeProfileData = {
    "developer": "Suraj",
    "role": "Full Stack Python Developer",
    "status": "Online",
    "stack": ["Python", "Django", "FastAPI", "React.js", "LangGraph"],
    "database": ["PostgreSQL", "MySQL"],
    "systems": "Secure & Scalable"
};

if (runApiBtn) {
    runApiBtn.addEventListener('click', () => {
        runApiBtn.innerHTML = "Fetching...";
        apiOutput.innerHTML = "Executing request...";
        setTimeout(() => {
            apiOutput.innerHTML = JSON.stringify(fakeProfileData, null, 2);
            runApiBtn.innerHTML = "▶ Run Code";
        }, 800);
    });
}

// 6. Hacker Matrix & Easter Eggs (BGMI, Chess, Suraj)
const matrixCanvas = document.getElementById('matrix-canvas'); const matrixCtx = matrixCanvas.getContext('2d');
matrixCanvas.width = window.innerWidth; matrixCanvas.height = window.innerHeight;
const matrixChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$+-*/=%\"'#&_(),.;:?!\\|{}<>[]^~".split("");
const drops = Array(Math.floor(matrixCanvas.width / 16)).fill(1);
function drawMatrix() {
    matrixCtx.fillStyle = "rgba(0, 0, 0, 0.05)"; matrixCtx.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);
    matrixCtx.fillStyle = "#0F0"; matrixCtx.font = "16px monospace";
    for (let i = 0; i < drops.length; i++) {
        matrixCtx.fillText(matrixChars[Math.floor(Math.random() * matrixChars.length)], i * 16, drops[i] * 16);
        if (drops[i] * 16 > matrixCanvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
    }
}

let inputCode = "";
window.addEventListener('keydown', (e) => {
    if(e.key.length === 1 && e.key.match(/[a-z]/i)) {
        inputCode += e.key.toLowerCase();
        if(inputCode.length > 10) inputCode = inputCode.slice(-10); // keep it short

        // Code: suraj
        if(inputCode.includes("suraj")) {
            matrixCanvas.style.opacity = "1"; document.getElementById('tech-canvas').style.opacity = "0"; document.body.style.backgroundColor = "#000";
            setInterval(drawMatrix, 33); document.getElementById("terminal-text").innerHTML = "<br/><span style='color:red'>WARNING: ROOT ACCESS OVERRIDDEN.<br/>WELCOME BACK, SURAJ.</span>";
            inputCode = ""; 
        }
        // Code: bgmi
        if(inputCode.includes("bgmi")) {
            document.getElementById("terminal-text").innerHTML += "<br/><span style='color:yellow; font-weight:bold'>[SYSTEM OVERRIDE]: WINNER WINNER CHICKEN DINNER! 🍗</span>";
            inputCode = "";
        }
        // Code: chess
        if(inputCode.includes("chess")) {
            document.getElementById("terminal-text").innerHTML += "<br/><span style='color:cyan; font-weight:bold'>[SYSTEM OVERRIDE]: CHECKMATE! SYSTEM SECURED. ♟️</span>";
            inputCode = "";
        }
    }
});

// 7. DRAGGABLE AI ASSISTANT LOGIC
const aiFabBtn = document.getElementById('ai-fab-btn');
const aiChatWindow = document.getElementById('ai-chat-window');
const closeAiBtn = document.getElementById('close-ai-btn');
const aiChatLog = document.getElementById('ai-chat-log');
const aiTextInput = document.getElementById('ai-text-input');
const aiSendBtn = document.getElementById('ai-send-btn');
const aiDragHandle = document.getElementById('ai-drag-handle');

// Toggle UI
aiFabBtn.addEventListener('click', () => {
    aiChatWindow.classList.toggle('hidden');
    aiChatWindow.classList.toggle('flex');
    if(!aiChatWindow.classList.contains('hidden')) aiTextInput.focus();
});
closeAiBtn.addEventListener('click', () => {
    aiChatWindow.classList.add('hidden');
    aiChatWindow.classList.remove('flex');
});

// Drag functionality
let isDragging = false, currentX, currentY, initialX, initialY, xOffset = 0, yOffset = 0;

aiDragHandle.addEventListener("mousedown", dragStart);
document.addEventListener("mouseup", dragEnd);
document.addEventListener("mousemove", drag);

function dragStart(e) {
    initialX = e.clientX - xOffset;
    initialY = e.clientY - yOffset;
    if (e.target === aiDragHandle || aiDragHandle.contains(e.target)) {
        isDragging = true;
        aiChatWindow.classList.add('dragging');
    }
}
function dragEnd() {
    initialX = currentX;
    initialY = currentY;
    isDragging = false;
    aiChatWindow.classList.remove('dragging');
}
function drag(e) {
    if (isDragging) {
        e.preventDefault();
        currentX = e.clientX - initialX;
        currentY = e.clientY - initialY;
        xOffset = currentX;
        yOffset = currentY;
        setTranslate(currentX, currentY, aiChatWindow);
    }
}
function setTranslate(xPos, yPos, el) {
    el.style.transform = `translate3d(${xPos}px, ${yPos}px, 0)`;
}

function appendMessage(sender, text, isUser = false) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `p-3 rounded-xl max-w-[85%] ${isUser ? 'bg-blue-600/20 border border-blue-500/50 self-end text-white' : 'bg-[#111] border border-gray-800 self-start text-gray-300'}`;
    msgDiv.innerText = text;
    aiChatLog.appendChild(msgDiv);
    aiChatLog.scrollTop = aiChatLog.scrollHeight;
}

function processAICommand(command) {
    let lowerCmd = command.toLowerCase();
    let response = "I'm sorry, I didn't catch that. Try asking about 'AIVOA', 'experience', 'contact', 'face authentication', or 'expense tracker'.";
    
    if (lowerCmd.includes('aivoa') || lowerCmd.includes('complaint') || lowerCmd.includes('pharma')) {
        response = "The AIVOA AI Assistant is an AI-powered Customer Complaint Management System built with LangGraph, FastAPI, and Groq LLMs. Check it out in the Selected Works!";
        setTimeout(() => lenis.scrollTo('#projects', { offset: -50 }), 1500);
    } else if (lowerCmd.includes('face') || lowerCmd.includes('security')) {
        response = "The Smart Face Recognition system is a real-time biometric security application built by Suraj using Python and OpenCV.";
        setTimeout(() => lenis.scrollTo('#projects', { offset: -50 }), 1500);
    } else if (lowerCmd.includes('expense') || lowerCmd.includes('tracker')) {
        response = "The Premium Expense Tracker is a full-stack financial API built with FastAPI and PostgreSQL.";
        setTimeout(() => lenis.scrollTo('#projects', { offset: -50 }), 1500);
    } else if (lowerCmd.includes('college') || lowerCmd.includes('institute')) {
        response = "The Institute Management System is a centralized platform digitizing college admissions.";
        setTimeout(() => lenis.scrollTo('#projects', { offset: -50 }), 1500);
    } else if (lowerCmd.includes('experience') || lowerCmd.includes('internship')) {
        response = "Suraj is currently working as a Full Stack Python Developer Intern at Technomencer AI.";
        setTimeout(() => lenis.scrollTo('#experience', { offset: -80 }), 1500);
    } else if (lowerCmd.includes('contact') || lowerCmd.includes('hire')) {
        response = "Great! You can send a message directly from here.";
        setTimeout(() => lenis.scrollTo('#contact', { offset: 0 }), 1500);
    } else if (lowerCmd.includes('about') || lowerCmd.includes('suraj')) {
        response = "Suraj is a B.Tech Computer Science graduate specializing in Python, Django, and React.";
        setTimeout(() => lenis.scrollTo('#about', { offset: -50 }), 1500);
    }
    
    appendMessage("AI", response);
}

function handleSend() {
    const text = aiTextInput.value.trim();
    if(text) {
        appendMessage("User", text, true);
        aiTextInput.value = '';
        setTimeout(() => processAICommand(text), 600);
    }
}
aiSendBtn.addEventListener('click', handleSend);
aiTextInput.addEventListener('keypress', (e) => { if(e.key === 'Enter') handleSend(); });