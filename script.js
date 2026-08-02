/**
 * สคริปต์การ์ดขอบคุณคำอวยพรวันเกิด (Thank You Card)
 * พร้อมระบบฉากลูกเล่นแกล้งหยอกและไม่มีการใช้อิโมจิ
 */

const TARGET_NAME = "ครูกวิน"; 
const THANK_YOU_MESSAGE = "ขอบคุณสำหรับทุกคำอวยพรวันเกิด ทุกข้อความน่ารักๆ และทุกความหวังดีที่ส่งมาให้นะคะ ดีใจมากๆๆ ขอให้พรดีๆ ทั้งหมดนี้สะท้อนกลับไปหาเช่นเดียวกันนะคะะ แล้วก้อย่าต่อยเด้กๆๆเด้อครุ";

let globalSynthesizedAudioContext = null;

// สังเคราะห์เสียงเอฟเฟกต์
function playSoundEffectTone(frequency, duration, type = "sine", volume = 0.15) {
    try {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!globalSynthesizedAudioContext) {
            globalSynthesizedAudioContext = new AudioContextClass();
        }
        
        const osc = globalSynthesizedAudioContext.createOscillator();
        const gainNode = globalSynthesizedAudioContext.createGain();
        
        osc.type = type;
        osc.frequency.setValueAtTime(frequency, globalSynthesizedAudioContext.currentTime);
        
        gainNode.gain.setValueAtTime(volume, globalSynthesizedAudioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.0001, globalSynthesizedAudioContext.currentTime + duration);
        
        osc.connect(gainNode);
        gainNode.connect(globalSynthesizedAudioContext.destination);
        
        osc.start();
        osc.stop(globalSynthesizedAudioContext.currentTime + duration);
    } catch (e) {
        console.warn("Audio Context error:", e);
    }
}

function playWishSwooshSoundEffect() {
    try {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!globalSynthesizedAudioContext) {
            globalSynthesizedAudioContext = new AudioContextClass();
        }
        const now = globalSynthesizedAudioContext.currentTime;
        const osc = globalSynthesizedAudioContext.createOscillator();
        const gainNode = globalSynthesizedAudioContext.createGain();
        
        osc.type = "triangle";
        osc.frequency.setValueAtTime(150, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 1.2);
        
        gainNode.gain.setValueAtTime(0.2, now);
        gainNode.gain.linearRampToValueAtTime(0.3, now + 0.3);
        gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);
        
        osc.connect(gainNode);
        gainNode.connect(globalSynthesizedAudioContext.destination);
        
        osc.start();
        osc.stop(now + 1.2);
    } catch(e) {
        console.log(e);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    setupPlaceholders();
    initializeSceneRouting();
});

function setupPlaceholders() {
    document.getElementById("customer-name-placeholder").innerText = `${TARGET_NAME}`;
    document.getElementById("card-user-name").innerText = TARGET_NAME;
    document.getElementById("card-custom-message").innerText = THANK_YOU_MESSAGE;
}

let currentActiveSceneIndex = 0;
const scenesList = [
    document.getElementById("scene-0"),
    document.getElementById("scene-1"),
    document.getElementById("scene-2"),
    document.getElementById("scene-3"),
    document.getElementById("scene-4"),
    document.getElementById("scene-5")
];

function routeToScene(targetIndex) {
    scenesList[currentActiveSceneIndex].classList.remove("active");
    currentActiveSceneIndex = targetIndex;
    scenesList[currentActiveSceneIndex].classList.add("active");
}

function initializeSceneRouting() {
    runFakeLoadingSystem();

    document.getElementById("btn-open-envelope").addEventListener("click", executeEnvelopeOpeningTransition);
    document.getElementById("btn-open-gift").addEventListener("click", executeGiftOpeningSequence);
    document.getElementById("btn-close-experience").addEventListener("click", executeEndingSequenceClosure);
    document.getElementById("btn-close-webpage").addEventListener("click", closeCurrentWebPage);
}

function triggerHeartBurstSurprise(originX, originY) {
    const burstLayer = document.getElementById("surprise-burst-layer");
    const heartCount = 30;

    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        heart.setAttribute("viewBox", "0 0 24 24");
        heart.classList.add("burst-heart");
        
        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        path.setAttribute("d", "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z");
        heart.appendChild(path);

        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * 150 + 100;
        const targetX = Math.cos(angle) * distance + "px";
        const targetY = Math.sin(angle) * distance + "px";
        const duration = (Math.random() * 0.8 + 0.8) + "s";
        const scale = Math.random() * 0.8 + 0.6;
        const rotate = (Math.random() * 360 - 180) + "deg";

        heart.style.setProperty("--start-x", originX);
        heart.style.setProperty("--start-y", originY);
        heart.style.setProperty("--target-x", targetX);
        heart.style.setProperty("--target-y", targetY);
        heart.style.setProperty("--duration", duration);
        heart.style.setProperty("--scale", scale);
        heart.style.setProperty("--rotate", rotate);

        const colors = ["#F7A8C4", "#FFD6E3", "#E98BA8", "#FFF"];
        heart.style.fill = colors[Math.floor(Math.random() * colors.length)];

        burstLayer.appendChild(heart);
        setTimeout(() => { heart.remove(); }, 1600);
    }
}

/**
 * SCENE 1 ซองจดหมายเปิด -> จอดับดำ -> นับถอยหลัง 3 2 1
 */
function executeEnvelopeOpeningTransition() {
    const wrapper = document.getElementById("envelope-wrapper");
    const exclamation = document.getElementById("exclamation");
    const topFlap = document.getElementById("envelope-top-flap");
    const innerLetter = document.getElementById("inner-letter-preview");

    wrapper.classList.add("shake-element");
    exclamation.classList.add("pop-out");

    const rect = wrapper.getBoundingClientRect();
    triggerHeartBurstSurprise((rect.left + rect.width / 2) + "px", (rect.top + rect.height / 2) + "px");

    setTimeout(() => {
        topFlap.style.transform = "rotateX(180deg) translateY(-8px)";
        innerLetter.style.opacity = "1";
        innerLetter.style.transform = "translateY(-10px)";
    }, 450);

    setTimeout(() => {
        const blackOverlay = document.getElementById("cinematic-overlay");
        blackOverlay.classList.remove("overlay-hidden");
        blackOverlay.classList.add("overlay-visible");
    }, 1300);

    setTimeout(() => {
        runCinematicCountdownSystem();
    }, 2800);
}

function runCinematicCountdownSystem() {
    const countdownLayer = document.getElementById("countdown-layer");
    const countdownNumber = document.getElementById("countdown-number");
    
    countdownLayer.classList.remove("countdown-hidden");
    countdownLayer.classList.add("countdown-visible");

    let count = 3;
    
    function triggerNextNumber() {
        if (count > 0) {
            countdownNumber.innerText = count;
            playSoundEffectTone(523.25, 0.25, "sine", 0.2); 
            
            countdownNumber.classList.remove("animate-number");
            void countdownNumber.offsetWidth; 
            countdownNumber.classList.add("animate-number");
            count--;
            setTimeout(triggerNextNumber, 1000);
        } else {
            playSoundEffectTone(783.99, 0.6, "sine", 0.15); 
            
            countdownLayer.classList.remove("countdown-visible");
            countdownLayer.classList.add("countdown-hidden");
            
            routeToScene(2);
            
            const blackOverlay = document.getElementById("cinematic-overlay");
            blackOverlay.classList.remove("overlay-visible");
            blackOverlay.classList.add("overlay-hidden");
            
            startScene2Sequence();
        }
    }
    triggerNextNumber();
}

/**
 * SCENE 2 LOBBY CHAT SYSTEM (ฉากแกล้งถาม-ตอบ)
 */
let noClickCount = 0;
const runawayMessages = [
    "จริงหรออ",
    "แน่ใจนะะ",
    "โอเคๆ เชื่อก็ได้ 555"
];

function setBubbleText(text) {
    const chatBubble = document.getElementById("chat-bubble");
    chatBubble.style.animation = 'none';
    chatBubble.offsetHeight; /* trigger reflow */
    chatBubble.textContent = text;
    chatBubble.style.animation = 'popSlideUp 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards';
}

function startScene2Sequence() {
    const btnGroup = document.getElementById("scene2-btn-group");
    const btnYes = document.getElementById("btn-yes");
    const btnNo = document.getElementById("btn-no");

    setBubbleText("เดี๋ยวนะ!!");

    setTimeout(() => {
        setBubbleText("ขอถามไรหน่อย");
        
        setTimeout(() => {
            setBubbleText("พี่โต๋บังคับมาอวยพรใช่ป่าว");
            btnGroup.classList.remove("hidden");
        }, 1500);
    }, 1500);

    // กด "ใช่"
    btnYes.onclick = () => {
        setBubbleText("รู้อยู่แล้ว 555");
        btnGroup.classList.add("hidden");
        
        setTimeout(() => {
            routeToScene(3);
            document.getElementById("gift-wrapper").classList.add("slide-up");
            startSoftMusicBoxSynth();
        }, 1500);
    };

    // กด "ไม่ใช่" (ขยับหนีสุ่ม 40-60px)
    btnNo.onclick = () => {
        if (noClickCount < 3) {
            setBubbleText(runawayMessages[noClickCount]);
            
            const distance = 40 + Math.random() * 20;
            const angle = Math.random() * Math.PI * 2;

            let deltaX = Math.cos(angle) * distance;
            let deltaY = Math.sin(angle) * distance;

            btnNo.style.transition = "transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)";
            btnNo.style.transform = `translate(${deltaX}px, ${deltaY}px)`;

            noClickCount++;

            if (noClickCount === 3) {
                setTimeout(() => {
                    btnNo.style.transform = "translate(0, 0)";
                }, 800);
            }
        } else {
            // ครบ 3 ครั้งกดผ่านได้
            setBubbleText("ฮ่าๆ ขอบคุณนะ!");
            btnGroup.classList.add("hidden");
            setTimeout(() => {
                routeToScene(3);
                document.getElementById("gift-wrapper").classList.add("slide-up");
                startSoftMusicBoxSynth();
            }, 1200);
        }
    };
}

/**
 * SCENE 3 ดนตรีจำลอง & เปิดกล่องของขวัญขอบคุณ -> สลับเข้าการ์ด
 */
let synthAudioContext = null;
let musicIntervalTimerId = null;

function startSoftMusicBoxSynth() {
    try {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        synthAudioContext = new AudioContextClass();
        
        const musicalScoreNotes = [
            [261.63, 0.4], [329.63, 0.4], [392.00, 0.8], [523.25, 0.8], [440.00, 0.8], [392.00, 1.2],
            [349.23, 0.4], [329.63, 0.4], [293.66, 0.8], [392.00, 0.8], [329.63, 1.2]
        ];
        
        let playbackTimelinePointer = synthAudioContext.currentTime + 0.2;
        let scoreIndex = 0;

        function scheduleNextSynthNote() {
            if (!synthAudioContext || synthAudioContext.state === "closed") return;
            
            let currentItem = musicalScoreNotes[scoreIndex];
            let targetOscillator = synthAudioContext.createOscillator();
            let envelopeGainNode = synthAudioContext.createGain();

            targetOscillator.type = "sine"; 
            targetOscillator.frequency.setValueAtTime(currentItem[0], playbackTimelinePointer);
            
            envelopeGainNode.gain.setValueAtTime(0.0, playbackTimelinePointer);
            envelopeGainNode.gain.linearRampToValueAtTime(0.15, playbackTimelinePointer + 0.04);
            envelopeGainNode.gain.exponentialRampToValueAtTime(0.0001, playbackTimelinePointer + currentItem[1]);

            targetOscillator.connect(envelopeGainNode);
            envelopeGainNode.connect(synthAudioContext.destination);

            targetOscillator.start(playbackTimelinePointer);
            targetOscillator.stop(playbackTimelinePointer + currentItem[1]);

            playbackTimelinePointer += currentItem[1] * 1.1;
            scoreIndex = (scoreIndex + 1) % musicalScoreNotes.length;
            
            let lookAheadDelta = (playbackTimelinePointer - synthAudioContext.currentTime) * 1000;
            musicIntervalTimerId = setTimeout(scheduleNextSynthNote, Math.max(200, lookAheadDelta - 100));
        }
        scheduleNextSynthNote();
    } catch (err) {
        console.warn("Audio Context blocked.", err);
    }
}

function stopSoftMusicBoxSynth() {
    if (musicIntervalTimerId) clearTimeout(musicIntervalTimerId);
    if (synthAudioContext) synthAudioContext.close();
}

function executeGiftOpeningSequence() {
    stopSoftMusicBoxSynth();
    playWishSwooshSoundEffect();

    const giftWrapper = document.getElementById("gift-wrapper");
    const rect = giftWrapper.getBoundingClientRect();
    triggerHeartBurstSurprise((rect.left + rect.width / 2) + "px", (rect.top + rect.height / 3) + "px");

    document.getElementById("gift-instruction").innerText = "ส่งมอบความรู้สึกขอบคุณแล้ว...";

    const transformSpace = document.getElementById("star-transformation-space");
    const starSVG = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    starSVG.setAttribute("viewBox", "0 0 24 24");
    starSVG.setAttribute("width", "36");
    starSVG.setAttribute("height", "36");
    starSVG.classList.add("transforming-star");

    const starPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
    starPath.setAttribute("d", "M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4Z");
    starSVG.appendChild(starPath);
    transformSpace.appendChild(starSVG);

    setTimeout(() => {
        generateFloatingLightParticlesMesh();
        
        const ageBlastOverlay = document.getElementById("age-blast-overlay");
        const blastNumText = document.getElementById("blast-number-text");
        const blastSubCaption = document.getElementById("blast-sub-caption");

        ageBlastOverlay.classList.remove("age-blast-hidden");
        ageBlastOverlay.classList.add("age-blast-visible");
        
        blastNumText.classList.add("animate-age-pop-blast");
        blastSubCaption.classList.add("animate-caption-fade-in");

        setTimeout(() => { playSoundEffectTone(220, 0.8, "triangle", 0.25); }, 200);

        setTimeout(() => {
            ageBlastOverlay.classList.remove("age-blast-visible");
            ageBlastOverlay.classList.add("age-blast-hidden");
            executeCardRevealSetup();
        }, 2800);

    }, 1500);
}

function generateFloatingLightParticlesMesh() {
    const canvasSpace = document.getElementById("particle-canvas");
    const totalCount = 45;
    
    for (let i = 0; i < totalCount; i++) {
        const particleNode = document.createElement("div");
        particleNode.classList.add("wish-particle-node");
        
        const horizontalDriftOffset = (Math.random() * 200 - 100) + "vw";
        const widthHeightDiameter = (Math.random() * 6 + 4) + "px";
        const totalDurationSpeed = (Math.random() * 1.5 + 2) + "s";
        const delayStartTimeline = (Math.random() * 0.4) + "s";
        const leftWindowPosition = (Math.random() * 100) + "vw";

        particleNode.style.setProperty("--x-drift", horizontalDriftOffset);
        particleNode.style.setProperty("--d", totalDurationSpeed);
        
        particleNode.style.width = widthHeightDiameter;
        particleNode.style.height = widthHeightDiameter;
        particleNode.style.left = leftWindowPosition;
        particleNode.style.animationDelay = delayStartTimeline;
        
        canvasSpace.appendChild(particleNode);
        setTimeout(() => { particleNode.remove(); }, 3500);
    }
}

/**
 * SCENE 4 หน้าการ์ดขอบคุณ (ฝนตกหัวใจ เวกเตอร์เค้ก ดาวระยิบระยับ)
 */
function executeCardRevealSetup() {
    routeToScene(4);
    generateCardBackgroundAssets(); 

    setTimeout(() => {
        document.getElementById("closing-envelope-mesh").classList.add("zoom-back");
    }, 200);

    setTimeout(() => {
        document.getElementById("birthday-card-paper").classList.add("slide-extract");
    }, 1000);

    setTimeout(() => {
        document.getElementById("btn-close-experience").classList.add("visible");
    }, 2200);
}

function generateCardBackgroundAssets() {
    const bgContainer = document.getElementById("card-background-celebration");
    bgContainer.innerHTML = ""; 
    
    const mixPoolTypes = ['heart', 'star', 'sparkle'];
    const totalCount = 35;

    for (let i = 0; i < totalCount; i++) {
        const currentItemType = mixPoolTypes[i % mixPoolTypes.length];
        const randomX = (Math.random() * 95) + "vw";
        const driftX = (Math.random() * 80 - 40) + "px";
        const speed = (Math.random() * 4 + 5) + "s"; 
        const delay = (Math.random() * -7) + "s"; 
        const targetRotation = (Math.random() * 180 + 90) + "deg";
        const maxOpacity = Math.random() * 0.16 + 0.09; 
        const colors = ["#F7A8C4", "#FFD6E3", "#E98BA8"];
        const chosenColor = colors[Math.floor(Math.random() * colors.length)];

        const svgElement = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svgElement.classList.add("bg-float-asset");
        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");

        if (currentItemType === 'heart') {
            svgElement.setAttribute("viewBox", "0 0 24 24");
            svgElement.setAttribute("width", "16");
            svgElement.setAttribute("height", "16");
            path.setAttribute("d", "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z");
        } else if (currentItemType === 'star') {
            svgElement.setAttribute("viewBox", "0 0 24 24");
            svgElement.setAttribute("width", "14");
            svgElement.setAttribute("height", "14");
            path.setAttribute("d", "M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4Z");
        } else {
            svgElement.setAttribute("viewBox", "0 0 24 24");
            svgElement.setAttribute("width", "11");
            svgElement.setAttribute("height", "11");
            path.setAttribute("d", "M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9Z");
        }

        svgElement.appendChild(path);
        svgElement.style.left = randomX;
        svgElement.style.fill = chosenColor;
        
        svgElement.style.setProperty("--drift-x", driftX);
        svgElement.style.setProperty("--speed", speed);
        svgElement.style.setProperty("--target-rot", targetRotation);
        svgElement.style.setProperty("--max-opacity", maxOpacity);
        svgElement.style.animationDelay = delay;

        bgContainer.appendChild(svgElement);
    }
}

/**
 * SCENE 5 ตอนจบ
 */
function executeEndingSequenceClosure() {
    document.getElementById("birthday-card-paper").classList.remove("slide-extract");
    document.getElementById("btn-close-experience").classList.remove("visible");
    
    const bgCelebration = document.getElementById("card-background-celebration");
    if(bgCelebration) bgCelebration.innerHTML = "";

    setTimeout(() => {
        document.getElementById("closing-envelope-mesh").classList.remove("zoom-back");
    }, 600);

    setTimeout(() => {
        const structuralMask = document.getElementById("cinematic-overlay");
        structuralMask.style.backgroundColor = "#FFF7FA";
        structuralMask.classList.remove("overlay-hidden");
        structuralMask.classList.add("overlay-visible");
    }, 1200);

    setTimeout(() => {
        routeToScene(5);
        const structuralMask = document.getElementById("cinematic-overlay");
        structuralMask.classList.remove("overlay-visible");
        structuralMask.classList.add("overlay-hidden");
        
        triggerHeartBurstSurprise(window.innerWidth / 2 + "px", window.innerHeight / 2 + "px");
        document.getElementById("btn-close-webpage").classList.add("visible");
    }, 2600);
}

function closeCurrentWebPage() {
    const closeBtn = document.getElementById("btn-close-webpage");
    window.close();
    
    if (!window.closed) {
        window.open('', '_self', '');
        window.close();
    }
    
    setTimeout(() => {
        if (!window.closed) {
            closeBtn.style.background = "#e0e0e0";
            closeBtn.style.color = "#666666";
            closeBtn.style.cursor = "default";
            closeBtn.innerText = "ขอบคุณจากใจจริงสำหรับทุกอย่างนะ";
        }
    }, 400);
}

/**
 * ระบบ FAKE LOADING สไตล์แกล้งหยอก
 */
function runFakeLoadingSystem() {
    const percentEl = document.getElementById("loading-percent");
    const dotsEl = document.getElementById("loading-dots");
    const bubbleEl = document.getElementById("fake-bubble");

    let currentPercent = 0;

    // รันเปอร์เซ็นต์อย่างเร็วจาก 0 -> 97
    const fastInterval = setInterval(() => {
        currentPercent += Math.floor(Math.random() * 15) + 5;
        if (currentPercent >= 97) {
            currentPercent = 97;
            clearInterval(fastInterval);
            percentEl.innerText = `${currentPercent}%`;

            // ค่อยๆ ขึ้น 98%
            setTimeout(() => {
                currentPercent = 98;
                percentEl.innerText = `${currentPercent}%`;

                // ค้างที่ 99%
                setTimeout(() => {
                    currentPercent = 99;
                    percentEl.innerText = `${currentPercent}%`;

                    // ขึ้นจุดไข่ปลาทีละจุด . . .
                    setTimeout(() => { dotsEl.innerText = "."; }, 400);
                    setTimeout(() => { dotsEl.innerText = ". ."; }, 800);
                    setTimeout(() => { dotsEl.innerText = ". . ."; }, 1200);

                    // เด้ง Bubble "เน็ตบ้านพี่ใช่มั้ย"
                    setTimeout(() => {
                        bubbleEl.classList.remove("hidden");
                        playSoundEffectTone(600, 0.2, "sine", 0.15);
                        
                        // รอแกล้งอ่าน Bubble แป๊บนึง แล้วรันไป 100%
                        setTimeout(() => {
                            percentEl.innerText = "100%";
                            dotsEl.innerHTML = "&nbsp;";
                            
                            // เปลี่ยนฉากไป Scene 1 (ซองจดหมาย)
                            setTimeout(() => {
                                routeToScene(1);
                            }, 800);

                        }, 1800);

                    }, 1600);

                }, 400);

            }, 400);

        } else {
            percentEl.innerText = `${currentPercent}%`;
        }
    }, 80);
}