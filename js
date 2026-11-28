import "./style.css";

const noBtn = document.getElementById("no-btn");
const hammer = document.getElementById("hammer");

// Загружаем аудио (папка music должна быть в public или корне проекта)
const smashSound = new Audio("/music/truba.mp3");

let smashed = false;

function smash(e) {
    if (smashed) return;
    smashed = true;

    if (e.cancelable) e.preventDefault();

    const rect = noBtn.getBoundingClientRect();

    hammer.style.transformOrigin = "15% 50%";

    const hammerWidth = hammer.offsetWidth || 144;
    const hammerHeight = hammer.offsetHeight || 40;

    const targetLeft = rect.left + rect.width / 2 - (hammerWidth * 0.15);
    const targetTop = rect.top + rect.height / 2 - (hammerHeight / 2);

    const flightTime = 1100;

    // 1. Мгновенно переносим за экран
    hammer.style.transition = "none";
    hammer.style.opacity = "1";
    hammer.style.left = `${rect.left - 400}px`;
    hammer.style.top = "-400px";
    hammer.style.transform = "rotate(-720deg)";

    // 2. Сбрасываем очередь отрисовки браузера
    void hammer.offsetWidth; 

    // 3. Запускаем полет
    hammer.style.transition =
        `left ${flightTime}ms linear, ` +
        `top ${flightTime}ms cubic-bezier(0.4, 0, 1, 1), ` +
        `transform ${flightTime}ms linear`;

    hammer.style.left = `${targetLeft}px`;
    hammer.style.top = `${targetTop}px`;
    hammer.style.transform = "rotate(30deg)";

    // 4. Удар
    setTimeout(() => {
        // Воспроизводим музыку ровно в момент удара
        smashSound.currentTime = 0;
        smashSound.play().catch(err => console.log("Ошибка воспроизведения:", err));

        // Короткий импакт для кнопки
        noBtn.style.setProperty("transition", "transform 0.08s ease-out", "important");
        noBtn.style.setProperty("transform", "scale(0.85, 0.7)", "important");

        noBtn.style.setProperty(
    "transition",
    "transform 1.2s cubic-bezier(.15,.7,.35,1), opacity 1.2s linear",
    "important"
);

noBtn.style.setProperty(
    "transform",
    "translateY(900px) rotate(720deg) scale(0.25)",
    "important"
);

noBtn.style.setProperty(
    "opacity",
    "0",
    "important"
);

noBtn.style.pointerEvents = "none";

        // --- ХАОТИЧНОЕ ПАДЕНИЕ КУВАЛДЫ ---
        // Генерируем случайное направление и силу отскока каждый раз по-разному
        const randomDirection = Math.random() > 0.5 ? 1 : -1; 
        const randomLeftOffset = 200 + (Math.random() * 400); // Отскок влево или вправо на 200-600px
        const randomRotation = 30 + ((Math.random() * 1200 + 400) * randomDirection); // Дикое случайное вращение

        hammer.style.transition =
            "top 0.8s cubic-bezier(0.55, -0.3, 0.735, 0.045), " + // Сначала немного подкидывает вверх, потом резко вниз
            "left 0.8s ease-out, " + // Плавно отлетает в сторону
            "transform 0.8s cubic-bezier(0.25, -0.5, 0.75, 1.5), " + // Дерганое вращение (замедляется и ускоряется)
            "opacity 0.8s ease-in";

        hammer.style.left = `${targetLeft + (randomLeftOffset * randomDirection)}px`;
        hammer.style.top = `${targetTop + 900}px`;
        hammer.style.transform = `rotate(${randomRotation}deg) scale(0.4)`;
        hammer.style.opacity = "0";
    }, flightTime);
}

noBtn.addEventListener("mouseenter", smash);
noBtn.addEventListener("touchstart", smash, { passive: false });
