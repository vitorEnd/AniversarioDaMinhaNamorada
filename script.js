const sky = document.querySelector("#heart-sky");
const revealItems = document.querySelectorAll(".reveal");
const musicToggle = document.querySelector("#music-toggle");
const musicPanel = document.querySelector("#music-panel");
const musicClose = document.querySelector("#music-close");
const musicPlayerSlot = document.querySelector("#music-player-slot");
const musicBackdrop = document.querySelector("[data-music-close]");

const counters = {
  days: document.querySelector('[data-counter="days"]'),
  hours: document.querySelector('[data-counter="hours"]'),
  minutes: document.querySelector('[data-counter="minutes"]'),
  seconds: document.querySelector('[data-counter="seconds"]'),
};

const siteCounters = {
  live: document.querySelector('[data-site-counter="live"]'),
  status: document.querySelector("[data-site-counter-status]"),
};

const birthMoment = new Date("2008-04-17T00:00:00-03:00");
const balloonHues = [348, 6, 18];
const now4realConfig = {
  pageContext: "/ana-beatriz-aniversario-18",
};
const youtubeEmbedUrl =
  "https://www.youtube-nocookie.com/embed/SE7bba1OU7A?autoplay=1&rel=0&playsinline=1";

let liveCounterReady = false;

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function formatInteger(value) {
  return new Intl.NumberFormat("pt-BR").format(value);
}

function fill(value) {
  return String(value).padStart(2, "0");
}

function setBalloonStyle(balloon) {
  const x = randomBetween(6, 94);
  const y = randomBetween(1, 24);
  const size = randomBetween(48, 88);
  const duration = randomBetween(5.8, 8.8);
  const delay = randomBetween(-5, 0);
  const drift = randomBetween(-14, 14);
  const hue = balloonHues[Math.floor(Math.random() * balloonHues.length)];

  balloon.style.setProperty("--x", `${x}%`);
  balloon.style.setProperty("--y", `${y}%`);
  balloon.style.setProperty("--size", `${size}px`);
  balloon.style.setProperty("--duration", `${duration}s`);
  balloon.style.setProperty("--delay", `${delay}s`);
  balloon.style.setProperty("--drift", `${drift}px`);
  balloon.style.setProperty("--hue", hue);
}

function createBurst(originX, originY, hue) {
  if (!sky) {
    return;
  }

  for (let index = 0; index < 7; index += 1) {
    const burst = document.createElement("span");
    burst.className = "heart-burst";
    burst.style.left = `${originX}px`;
    burst.style.top = `${originY}px`;
    burst.style.setProperty("--hue", hue);
    burst.style.setProperty("--tx", `${randomBetween(-46, 46)}px`);
    burst.style.setProperty("--ty", `${randomBetween(-50, 22)}px`);
    burst.style.setProperty("--scale", `${randomBetween(0.72, 1.24)}`);

    sky.appendChild(burst);
    burst.addEventListener(
      "animationend",
      () => {
        burst.remove();
      },
      { once: true }
    );
  }
}

function popBalloon(balloon) {
  if (!sky || balloon.classList.contains("is-popped")) {
    return;
  }

  const skyBox = sky.getBoundingClientRect();
  const balloonBox = balloon.getBoundingClientRect();
  const originX = balloonBox.left - skyBox.left + balloonBox.width / 2;
  const originY = balloonBox.top - skyBox.top + balloonBox.height * 0.35;
  const hue = balloon.style.getPropertyValue("--hue").trim() || "348";

  balloon.classList.add("is-popped");
  createBurst(originX, originY, hue);

  window.setTimeout(() => {
    setBalloonStyle(balloon);
    balloon.classList.remove("is-popped");
  }, 520);
}

function createBalloon(index) {
  const balloon = document.createElement("button");
  balloon.type = "button";
  balloon.className = "heart-balloon";
  balloon.setAttribute("aria-label", `Balão de coração ${index + 1}`);
  balloon.innerHTML = `
    <svg class="heart-balloon__svg" viewBox="0 0 140 162" aria-hidden="true">
      <path
        class="heart-balloon__shadow"
        transform="translate(5 7)"
        d="M70 136.5c-2.8 0-5.5-.9-7.8-2.6C49.7 124.7 19 101.3 10 73.3 2.2 49.2 10.8 22 33 11.2c14.8-7.2 30.7-3.8 37 9.1 6.3-12.9 22.2-16.3 37-9.1C129.2 22 137.8 49.2 130 73.3c-9 28-39.7 51.4-52.2 60.6-2.3 1.7-5 2.6-7.8 2.6Z"
      ></path>
      <path
        class="heart-balloon__body"
        d="M70 136.5c-2.8 0-5.5-.9-7.8-2.6C49.7 124.7 19 101.3 10 73.3 2.2 49.2 10.8 22 33 11.2c14.8-7.2 30.7-3.8 37 9.1 6.3-12.9 22.2-16.3 37-9.1C129.2 22 137.8 49.2 130 73.3c-9 28-39.7 51.4-52.2 60.6-2.3 1.7-5 2.6-7.8 2.6Z"
      ></path>
      <path
        class="heart-balloon__rim"
        d="M70 126.5c-2.1 0-4.2-.7-6-2.1C52.7 116.1 28 97.7 20.8 75.4c-5.7-17.5.5-37.1 16.8-44.9 10.7-5.2 23.4-2.2 32.4 9.1 9-11.3 21.7-14.3 32.4-9.1 16.3 7.8 22.5 27.4 16.8 44.9-7.2 22.3-31.9 40.7-43.2 49-1.8 1.4-3.9 2.1-6 2.1Z"
      ></path>
      <ellipse
        class="heart-balloon__highlight"
        cx="50"
        cy="45"
        rx="15"
        ry="28"
        transform="rotate(-28 50 45)"
      ></ellipse>
      <path class="heart-balloon__tie" d="M70 136l-8 11 8 7 8-7-8-11Z"></path>
    </svg>
    <span class="heart-balloon__string"></span>
  `;

  setBalloonStyle(balloon);
  balloon.addEventListener("click", () => popBalloon(balloon));
  return balloon;
}

function populateSky() {
  if (!sky) {
    return;
  }

  const count = window.innerWidth < 680 ? 10 : 16;
  sky.innerHTML = "";

  for (let index = 0; index < count; index += 1) {
    sky.appendChild(createBalloon(index));
  }
}

function updateCounter() {
  const diff = Math.max(Date.now() - birthMoment.getTime(), 0);
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (counters.days) {
    counters.days.textContent = formatInteger(days);
  }
  if (counters.hours) {
    counters.hours.textContent = fill(hours);
  }
  if (counters.minutes) {
    counters.minutes.textContent = fill(minutes);
  }
  if (counters.seconds) {
    counters.seconds.textContent = fill(seconds);
  }
}

function revealOnScroll() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.18,
      rootMargin: "0px 0px -8% 0px",
    }
  );

  revealItems.forEach((item) => {
    if (!item.classList.contains("is-visible")) {
      observer.observe(item);
    }
  });
}

function openMusicPanel() {
  if (!musicPanel || !musicPlayerSlot) {
    return;
  }

  if (!musicPlayerSlot.querySelector("iframe")) {
    const iframe = document.createElement("iframe");
    iframe.src = youtubeEmbedUrl;
    iframe.title = "Sonho de Amor (Ao Vivo)";
    iframe.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    musicPlayerSlot.appendChild(iframe);
  }

  musicPanel.classList.add("is-open");
  musicPanel.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeMusicPanel() {
  if (!musicPanel || !musicPlayerSlot) {
    return;
  }

  musicPanel.classList.remove("is-open");
  musicPanel.setAttribute("aria-hidden", "true");
  musicPlayerSlot.innerHTML = "";
  document.body.style.overflow = "";
}

function setCounterStatus(message, isError = false) {
  if (!siteCounters.status) {
    return;
  }

  siteCounters.status.textContent = message;
  siteCounters.status.style.color = isError
    ? "rgba(143, 72, 90, 0.88)"
    : "rgba(45, 28, 31, 0.62)";
}

function refreshCounterStatus() {
  if (liveCounterReady) {
    setCounterStatus("Presença ao vivo ativa.");
    return;
  }

  setCounterStatus(
    "Aguardando conexão do contador ao vivo.",
    true
  );
}

function startLiveViewers() {
  if (!siteCounters.live) {
    return;
  }

  window.now4real = window.now4real || {};
  const previousOnload = window.now4real.onload;
  const previousOnerror = window.now4real.onerror;

  window.now4real.config = {
    ...(window.now4real.config || {}),
    target: "api",
    page_context: now4realConfig.pageContext,
  };

  window.now4real.onload = function onNow4realLoad() {
    if (typeof previousOnload === "function") {
      previousOnload();
    }

    try {
      window.now4real.subscribe("COUNTER_PAGE_VIEWERS", (counterUpdate) => {
        if (siteCounters.live) {
          siteCounters.live.textContent = formatInteger(
            counterUpdate?.data?.value || 0
          );
        }

        liveCounterReady = true;
        refreshCounterStatus();
      });
    } catch (error) {
      console.error(error);
      if (siteCounters.live) {
        siteCounters.live.textContent = "--";
      }
      refreshCounterStatus();
    }
  };

  window.now4real.onerror = function onNow4realError(error) {
    if (typeof previousOnerror === "function") {
      previousOnerror(error);
    }

    console.error(error);
    if (siteCounters.live) {
      siteCounters.live.textContent = "--";
    }
    refreshCounterStatus();
  };

  if (!document.querySelector("[data-now4real-script]")) {
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://cdn.now4real.com/now4real.js";
    script.dataset.now4realScript = "true";
    script.addEventListener("error", () => {
      if (siteCounters.live) {
        siteCounters.live.textContent = "--";
      }
      refreshCounterStatus();
    });
    document.head.appendChild(script);
  }
}

async function startTrafficCounters() {
  if (!siteCounters.live) {
    return;
  }

  startLiveViewers();
}

if (musicToggle) {
  musicToggle.addEventListener("click", openMusicPanel);
}

if (musicClose) {
  musicClose.addEventListener("click", closeMusicPanel);
}

if (musicBackdrop) {
  musicBackdrop.addEventListener("click", closeMusicPanel);
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMusicPanel();
  }
});

populateSky();
revealOnScroll();
updateCounter();
startTrafficCounters();
window.setInterval(updateCounter, 1000);

let resizeTimer;
window.addEventListener("resize", () => {
  window.clearTimeout(resizeTimer);
  resizeTimer = window.setTimeout(() => {
    populateSky();
  }, 180);
});
