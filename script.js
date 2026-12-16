const video = document.querySelector(".car-video");

// Muted autoplay is supported by most modern browsers.
video.muted = true;
video.loop = true;
video.playsInline = true;

async function startVideo() {
  try {
    await video.play();
  } catch (error) {
    console.log("Autoplay was blocked. Check that car.mp4 exists and is a valid MP4.", error);
  }
}

if (video.readyState >= 2) {
  startVideo();
} else {
  video.addEventListener("canplay", startVideo, { once: true });
}

// Retry playback when the browser tab becomes visible again.
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && video.paused) startVideo();
});

// Smooth navigation for in-page links.
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", event => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth" });
  });
});

// Reveal the cars and about sections when they enter the screen.
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach(section => observer.observe(section));
