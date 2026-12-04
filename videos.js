// 1. HIER DEINE NEUERUNGEN EINTRAGEN
const KANAL_NEWS = [
  {
    datum: "Aktuell",
    titel: "Neues Video online – Jetzt ansehen",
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
function renderNews() {
  const newsContainer = document.getElementById("news-list");
  if (!newsContainer) return;

  newsContainer.innerHTML = KANAL_NEWS.map(n => `
    <div class="news-item">
      <span class="news-date">${n.datum}</span>
      <h3>${n.titel}</h3>
      <p>${n.text}</p>
    </div>
  `).join("");
}

function erstelleVideoKarte(v, istNeu) {
  return `
    <div class="video-card" style="cursor:pointer;" onclick="oeffneDetails('${v.youtubeId}')">
      <div class="thumb-wrap">
        ${istNeu ? '<span class="new-dot" title="Neues Video"></span>' : ''}
        <img src="https://ytimg.com{v.youtubeId}/hqdefault.jpg" alt="${v.titel}" loading="lazy">
        <span class="play-badge">ℹ️ Details &amp; Start</span>
      </div>
      <div class="video-info">
        <h3>${v.titel}</h3>
        <p>${v.beschreibung}</p>
      </div>
    </div>`;
}

function renderVideos() {
  const gesehen = JSON.parse(localStorage.getItem("zetax_gesehen") || "[]");
  const suche = (document.getElementById("search-input")?.value || "").toLowerCase().trim();

  const elNeu = document.getElementById("list-neu");
  const elSpecials = document.getElementById("list-specials");
  const elAlle = document.getElementById("list-alle");
  if (!elNeu || !elSpecials || !elAlle) return;

  const passendZurSuche = KANAL_VIDEOS.filter(v =>
    !suche ||
    v.titel.toLowerCase().includes(suche) ||
    v.beschreibung.toLowerCase().includes(suche)
  );

  // 1. Rubrik: Neu hinzugefügt (alle noch nicht angeklickten Videos)
  const listeNeu = passendZurSuche.filter(v => !gesehen.includes(v.youtubeId));
  elNeu.innerHTML = listeNeu.length
    ? listeNeu.map(v => erstelleVideoKarte(v, true)).join("")
    : `<p style="color:#94a3b8; font-size:0.9rem;">Alle aktuellen Videos wurden bereits angesehen.</p>`;

  // 2. Rubrik: Specials & Exclusiv
  const listeSpecials = passendZurSuche.filter(v => v.sparte === "specials");
  elSpecials.innerHTML = listeSpecials.length
    ? listeSpecials.map(v => erstelleVideoKarte(v, !gesehen.includes(v.youtubeId))).join("")
    : `<p style="color:#94a3b8; font-size:0.9rem;">Aktuell keine Specials vorhanden.</p>`;

  // 3. Rubrik: Alle Videos
  elAlle.innerHTML = passendZurSuche.length
    ? passendZurSuche.map(v => erstelleVideoKarte(v, !gesehen.includes(v.youtubeId))).join("")
    : `<p style="color:#94a3b8; font-size:0.9rem;">Keine passenden Videos gefunden.</p>`;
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

  document.getElementById("detail-img").src = `https://ytimg.com{video.youtubeId}/hqdefault.jpg`;
  document.getElementById("detail-title").innerText = video.titel;
  document.getElementById("detail-desc").innerText = video.beschreibung;
  document.getElementById("detail-play").href = `https://youtube.com{video.youtubeId}`;
  document.getElementById("detail-modal").classList.remove("hidden");
}

function schliesseDetails() {
  document.getElementById("detail-modal").classList.add("hidden");
}

document.addEventListener("DOMContentLoaded", () => {
  renderNews();
  renderVideos();
});
