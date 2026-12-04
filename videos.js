// 1. HIER DEINE NEUERUNGEN EINTRAGEN
const KANAL_NEWS = [
  {
    datum: "Aktuell",
    titel: "Willkommen auf dem offiziellen ZETA X Hub!",
    text: "Entdecke hier alle eigenproduzierten Videos, Reportagen, Sport-Formate und exklusive Einblicke."
  }
];

// 2. HIER DEINE YOUTUBE-VIDEOS EINTRAGEN
// sparte: "standard" (normale Videos) oder "specials" (für Specials & Exclusiv)
const KANAL_VIDEOS = [
  {
    youtubeId: "dQw4w9WgXcQ",
    sparte: "standard",
    titel: "ZETA X – Kanal-Trailer & Highlights",
    beschreibung: "Ein erster Einblick in unsere eigenproduzierten Formate und kommenden Projekte."
  },
  {
    youtubeId: "9bZkp7q19f0",
    sparte: "specials",
    titel: "Special: Sport nach Noten – Der große Test",
    beschreibung: "In dieser Folge nehmen wir Sportarten genau unter die Lupe und vergeben echte Noten."
  }
];

// --- AB HIER NICHTS ÄNDERN ---
let aktuellerFilter = "alle";

function setFilter(filter, btn) {
  aktuellerFilter = filter;
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");

  const titelMap = {
    alle: "🎬 Alle Videos",
    neu: "🔴 Neu hinzugefügt",
    specials: "⭐ Specials & Exclusiv"
  };
  document.getElementById("section-title").innerText = titelMap[filter] || "🎬 Videos";
  renderVideos();
}

function renderVideos() {
  const gesehen = JSON.parse(localStorage.getItem("zetax_gesehen") || "[]");
  const suche = (document.getElementById("search-input")?.value || "").toLowerCase().trim();
  const videoContainer = document.getElementById("video-list");
  if (!videoContainer) return;

  const gefiltert = KANAL_VIDEOS.filter(v => {
    const istNeu = !gesehen.includes(v.youtubeId);
    if (aktuellerFilter === "neu" && !istNeu) return false;
    if (aktuellerFilter === "specials" && v.sparte !== "specials") return false;
    if (suche && !v.titel.toLowerCase().includes(suche) && !v.beschreibung.toLowerCase().includes(suche)) return false;
    return true;
  });

  if (gefiltert.length === 0) {
    videoContainer.innerHTML = `<p style="color:#94a3b8; grid-column:1/-1;">Keine passenden Videos in dieser Ansicht gefunden.</p>`;
    return;
  }

  videoContainer.innerHTML = gefiltert.map(v => {
    const istNeu = !gesehen.includes(v.youtubeId);
    return `
      <div class="video-card" style="cursor:pointer;" onclick="oeffneDetails('${v.youtubeId}')">
        <div class="thumb-wrap">
          ${istNeu ? '<span class="new-dot" title="Neues Video"></span>' : ''}
          <img src="https://youtube.com{v.youtubeId}/hqdefault.jpg" alt="${v.titel}">
          <span class="play-badge">ℹ️ Details &amp; Start</span>
        </div>
        <div class="video-info">
          <h3>${v.titel}</h3>
          <p>${v.beschreibung}</p>
        </div>
      </div>`;
  }).join("");
}

function oeffneDetails(id) {
  const video = KANAL_VIDEOS.find(v => v.youtubeId === id);
  if (!video) return;

  const gesehen = JSON.parse(localStorage.getItem("zetax_gesehen") || "[]");
  if (!gesehen.includes(id)) {
    gesehen.push(id);
    localStorage.setItem("zetax_gesehen", JSON.stringify(gesehen));
    renderVideos();
  }

  document.getElementById("detail-img").src = `https://youtube.com{video.youtubeId}/hqdefault.jpg`;
  document.getElementById("detail-title").innerText = video.titel;
  document.getElementById("detail-desc").innerText = video.beschreibung;
  document.getElementById("detail-play").href = `https://youtube.com{video.youtubeId}&autoplay=1`;
  document.getElementById("detail-modal").classList.remove("hidden");
}

function schliesseDetails() {
  document.getElementById("detail-modal").classList.add("hidden");
}

document.addEventListener("DOMContentLoaded", () => {
  const newsContainer = document.getElementById("news-list");
  if (newsContainer) {
    newsContainer.innerHTML = KANAL_NEWS.map(n => `
      <div class="news-card">
        <div class="news-date">${n.datum}</div>
        <h3>${n.titel}</h3>
        <p>${n.text}</p>
      </div>
    `).join("");
  }
  renderVideos();
});
