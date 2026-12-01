
let heartStarted = false;

function goNext() {
    document.getElementById("first-page").classList.remove("active");

    setTimeout(() => {
        document.getElementById("second-page").classList.add("active");
    }, 500);
}

function startHeart() {
    if (heartStarted) return;

    heartStarted = true;

    const button = document.querySelector(".heart-button");
    const container = document.getElementById("hearts-container");

    // MÜZİĞİ KALBE TIKLANDIĞI ANDA BAŞLAT
    const music = document.getElementById("backgroundMusic");
    music.currentTime = 0;

    music.play().catch(error => {
        console.log("Müzik başlatılamadı:", error);
    });

    button.innerHTML = "♥";
    button.classList.add("filled");

    // UÇUŞAN KALPLER
    let count = 0;

    const heartInterval = setInterval(() => {
        const heart = document.createElement("span");
        heart.className = "flying-heart";
        heart.innerHTML = "♥";

        heart.style.left = Math.random() * 100 + "%";
        heart.style.fontSize = (15 + Math.random() * 35) + "px";
        heart.style.animationDuration = (2.5 + Math.random() * 2) + "s";

        container.appendChild(heart);

        setTimeout(() => heart.remove(), 5000);

        count++;

        if (count >= 65) {
            clearInterval(heartInterval);
        }
    }, 45);

    // IŞIK PATLAMASI
    setTimeout(() => {
        document.getElementById("flash").classList.add("active");
    }, 3000);

    // ÜÇÜNCÜ EKRANA GEÇİŞ
    setTimeout(() => {
        document.getElementById("second-page").classList.remove("active");

        document.getElementById("third-page").classList.add("active");

        showLoveText();
    }, 4100);
}

function showLoveText() {
    const message = "SENİ ÇOK SEVİYORUM SEVGİLİM İYİ Kİ VARSIN KEDYYYYYY";
    const container = document.getElementById("loveText");

    container.innerHTML = "";

    const words = message.split(" ");

    words.forEach((word, index) => {
        const span = document.createElement("span");

        span.textContent = word;
        span.style.setProperty("--delay", (index * 0.65) + "s");

        container.appendChild(span);
    });
}

function goHome() {
    // MÜZİĞİ DURDUR VE BAŞA SAR
    const music = document.getElementById("backgroundMusic");
    music.pause();
    music.currentTime = 0;

    document.getElementById("third-page").classList.remove("active");

    setTimeout(() => {
        document.getElementById("second-page").classList.remove("active");
        document.getElementById("first-page").classList.add("active");

        heartStarted = false;

        const button = document.querySelector(".heart-button");
        button.innerHTML = "♡";
        button.classList.remove("filled");

        document.getElementById("loveText").innerHTML = "";
        document.getElementById("hearts-container").innerHTML = "";
        document.getElementById("flash").classList.remove("active");
    }, 500);
}
