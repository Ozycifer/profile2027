(() => {
  const cfg = window.PROFILE_CONFIG || {};

  // Toast helper
  let toastTimer = null;
  function showToast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2300);
  }

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`Đã sao chép ${label}: ${text}`);
    } catch {
      showToast(text);
    }
  }

  // 1. Hydrate Brand & Identity
  if (cfg.brand) {
    document.getElementById("brand-name").textContent = cfg.brand;
    document.title = cfg.brand;
  }
  if (cfg.name) document.getElementById("profile-name").textContent = cfg.name;
  if (cfg.handle) document.getElementById("profile-handle").textContent = cfg.handle;
  if (cfg.tagline) document.getElementById("profile-tagline").textContent = cfg.tagline;
  if (cfg.bannerCaption) document.getElementById("banner-caption").textContent = cfg.bannerCaption;

  const dot = document.getElementById("status-dot");
  if (dot && cfg.statusColor) dot.style.background = cfg.statusColor;
  if (dot && cfg.statusText) dot.title = cfg.statusText;

  // Images
  const bgEl = document.getElementById("bg");
  if (bgEl && cfg.images?.background) {
    bgEl.style.backgroundImage = `url("${cfg.images.background}"), linear-gradient(155deg, #d7dde0 0%, #eceae4 55%, #cfd7db 100%)`;
  }
  const imgPairs = [
    ["banner-img", cfg.images?.banner],
    ["avatar-img", cfg.images?.avatar],
    ["rpc-avatar", cfg.images?.avatar],
    ["side-art-img", cfg.images?.sideArt]
  ];
  imgPairs.forEach(([id, src]) => {
    const el = document.getElementById(id);
    if (el && src) el.src = src;
  });
  if (cfg.images?.sideArtCaption) {
    document.getElementById("side-art-caption").textContent = cfg.images.sideArtCaption;
  }

  // About & Facts
  if (Array.isArray(cfg.about)) {
    document.getElementById("about-copy").innerHTML = cfg.about.map((p) => `<p>${p}</p>`).join("");
  }
  if (Array.isArray(cfg.facts)) {
    document.getElementById("facts-grid").innerHTML = cfg.facts
      .map((f) => `<div class="fact-item"><dt>${f.label}</dt><dd>${f.value}</dd></div>`)
      .join("");
  }

  // Projects Index
  if (Array.isArray(cfg.projects)) {
    document.getElementById("project-list").innerHTML = cfg.projects
      .map(
        (p) => `
        <a class="project-row" href="${p.url || "#"}" target="_blank" rel="noopener noreferrer">
          <span class="project-year">${p.year}</span>
          <div>
            <div class="project-title">${p.title}</div>
            <div class="project-desc">${p.desc}</div>
          </div>
          <span class="project-arrow" aria-hidden="true">↗</span>
        </a>`
      )
      .join("");
  }

  // Social Links
  ["github", "facebook", "discord", "instagram", "youtube"].forEach((key) => {
    const el = document.getElementById(`link-${key}`);
    if (el && cfg.links?.[key]) el.href = cfg.links[key];
  });

  const emailAddr = cfg.links?.email || "you@example.com";
  document.getElementById("email-text").textContent = emailAddr;
  if (cfg.quote) document.getElementById("footer-quote").textContent = cfg.quote;

  document.querySelectorAll(".copy-email-trigger").forEach((btn) => {
    btn.addEventListener("click", () => copyText(emailAddr, "Email"));
  });

  // 2. Live Clock & Date
  const DAYS_EN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  function updateClock() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    document.getElementById("live-clock").textContent = `${hh}:${mm} · VN`;
    document.getElementById("cover-date").textContent =
      `${DAYS_EN[now.getDay()]}, ${now.getDate()} ${MONTHS[now.getMonth()]}`;
  }
  updateClock();
  setInterval(updateClock, 10000);

  // 3. Discord Card & Lanyard Sync
  const STATUS_COLORS = {
    online: "#3e6b5c",
    idle: "#c69232",
    dnd: "#b4433b",
    offline: "#7c8891"
  };

  const discordUid = (cfg.discordId || "").trim();
  const rpcProfileLink = document.getElementById("rpc-profile-link");
  if (rpcProfileLink) {
    rpcProfileLink.href = cfg.links?.discord || (discordUid ? `https://discord.com/users/${discordUid}` : "https://discord.com");
  }

  const uidTextEl = document.getElementById("rpc-uid-text");
  const uidBtn = document.getElementById("copy-uid-btn");
  if (discordUid && uidTextEl && uidBtn) {
    uidTextEl.textContent = `UID: ${discordUid}`;
    uidBtn.addEventListener("click", () => copyText(discordUid, "Discord UID"));
  } else if (uidBtn) {
    uidBtn.classList.add("hidden");
  }

  function renderRpc({ username, tag, status, message, avatarUrl }) {
    document.getElementById("rpc-name").textContent = username;
    document.getElementById("rpc-status").textContent = tag ? `${tag} · ${status}` : status;
    document.getElementById("rpc-message").textContent = message;
    const color = STATUS_COLORS[status] || STATUS_COLORS.idle;
    document.getElementById("rpc-dot").style.background = color;
    if (avatarUrl) document.getElementById("rpc-avatar").src = avatarUrl;
  }

  renderRpc(
    cfg.discordFallback || {
      username: cfg.name || "Bảo Bảo",
      tag: cfg.handle || "",
      status: "online",
      message: "Sẵn sàng trao đổi công việc và dự án."
    }
  );

  async function syncLanyard() {
    if (!discordUid) return;
    try {
      const res = await fetch(`https://api.lanyard.rest/v1/users/${encodeURIComponent(discordUid)}`);
      if (!res.ok) return; // User not yet in discord.gg/lanyard; keep clean fallback
      const d = (await res.json())?.data;
      if (!d) return;

      const user = d.discord_user;
      const avatarUrl = user?.avatar
        ? `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png?size=128`
        : null;
      const status = d.discord_status || "offline";

      let message = cfg.discordFallback?.message || "Sẵn sàng trao đổi công việc.";
      if (d.listening_to_spotify && d.spotify) {
        message = `Đang nghe: ${d.spotify.song} — ${d.spotify.artist}`;
      } else if (Array.isArray(d.activities) && d.activities.length) {
        const act = d.activities.find((a) => a.type !== 4) || d.activities[0];
        message = act.state ? `${act.name}: ${act.state}` : act.name;
      }

      renderRpc({
        username: user.global_name || user.username,
        tag: `@${user.username}`,
        status,
        message,
        avatarUrl
      });
      if (dot) dot.style.background = STATUS_COLORS[status] || STATUS_COLORS.idle;
    } catch {
      // Keep fallback silently
    }
  }
  syncLanyard();
  if (discordUid) setInterval(syncLanyard, 60000);

  // 4. Clean Audio Player (chỉ phát file âm thanh thật cấu hình trong config.js)
  const tracks = Array.isArray(cfg.music) && cfg.music.length ? cfg.music : [];
  const musicSection = document.getElementById("music");
  const audioEl = document.getElementById("audio-el");
  const deckCoverImg = document.getElementById("deck-cover-img");
  const titleEl = document.getElementById("player-title");
  const artistEl = document.getElementById("player-artist");
  const seekTrack = document.getElementById("seek-track");
  const seekFill = document.getElementById("seek-fill");
  const volTrack = document.getElementById("vol-track");
  const volFill = document.getElementById("vol-fill");
  const timeCur = document.getElementById("time-current");
  const timeTot = document.getElementById("time-total");
  const iconPlay = document.getElementById("icon-play");
  const iconPause = document.getElementById("icon-pause");
  const trackListEl = document.getElementById("track-list");

  const defaultVol = Math.max(0.05, Math.min(1, Number(cfg.musicVolume ?? 0.35)));
  const autoFadeMs = Math.max(400, Number(cfg.musicFadeMs ?? 3200));

  let currentIdx = 0;
  let isPlaying = false;
  let volume = defaultVol;
  let prevVolume = defaultVol;
  let fadeRaf = null;
  let userTouchedPlayer = false;

  function fmtTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  }

  function setSeekVisual(pct) {
    const clamped = Math.max(0, Math.min(100, pct));
    seekFill.style.width = `${clamped}%`;
    seekTrack.setAttribute("aria-valuenow", String(Math.round(clamped)));
  }

  function cancelFade() {
    if (fadeRaf) {
      cancelAnimationFrame(fadeRaf);
      fadeRaf = null;
    }
  }

  function setVolVisual(v) {
    volume = Math.max(0, Math.min(1, v));
    audioEl.volume = volume;
    const pct = Math.round(volume * 100);
    volFill.style.width = `${pct}%`;
    volTrack.setAttribute("aria-valuenow", String(pct));
  }

  // Tăng âm lượng mượt từ mức rất nhỏ lên mức vừa phải để không gây giật mình
  function fadeAudioVolume(fromVol, toVol, durationMs) {
    cancelFade();
    const startVal = Math.max(0, Math.min(1, fromVol));
    const endVal = Math.max(0, Math.min(1, toVol));
    audioEl.volume = startVal;
    const startTs = performance.now();

    function tick(now) {
      const t = Math.min(1, (now - startTs) / durationMs);
      const eased = 1 - (1 - t) * (1 - t); // ease-out quad
      const current = startVal + (endVal - startVal) * eased;
      audioEl.volume = current;
      const pct = Math.round(current * 100);
      volFill.style.width = `${pct}%`;
      volTrack.setAttribute("aria-valuenow", String(pct));

      if (t < 1 && isPlaying) {
        fadeRaf = requestAnimationFrame(tick);
      } else {
        fadeRaf = null;
        if (isPlaying) setVolVisual(endVal);
      }
    }

    fadeRaf = requestAnimationFrame(tick);
  }

  function syncPlayState() {
    iconPlay.classList.toggle("hidden", isPlaying);
    iconPause.classList.toggle("hidden", !isPlaying);
    musicSection.classList.toggle("is-playing", isPlaying);
  }

  function renderTrackList() {
    trackListEl.innerHTML = "";
    tracks.forEach((t, idx) => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      const active = idx === currentIdx;
      btn.className = `track-btn${active ? " is-active" : ""}`;
      const idxHtml = active
        ? `<span class="eq-bars" aria-hidden="true"><i></i><i></i><i></i></span>`
        : String(idx + 1).padStart(2, "0");
      btn.innerHTML = `
        <span class="track-left">
          <span class="track-idx">${idxHtml}</span>
          <span class="track-meta">
            <span class="track-name">${t.title}</span>
            <span class="track-sub">${t.artist || ""}</span>
          </span>
        </span>
        <span class="track-dur">${t.duration || ""}</span>
      `;
      btn.addEventListener("click", () => {
        userTouchedPlayer = true;
        selectTrack(idx, true);
      });
      li.appendChild(btn);
      trackListEl.appendChild(li);
    });
  }

  function loadTrack(idx) {
    if (!tracks.length) return;
    cancelFade();
    currentIdx = (idx + tracks.length) % tracks.length;
    const t = tracks[currentIdx];
    audioEl.pause();

    titleEl.textContent = t.title;
    artistEl.textContent = t.artist || "";
    timeCur.textContent = "0:00";
    timeTot.textContent = t.duration || "--:--";
    setSeekVisual(0);

    if (deckCoverImg) {
      deckCoverImg.src = t.cover || cfg.images?.sideArt || cfg.images?.avatar || "assets/art.jpg";
    }

    if (t.src) {
      audioEl.src = t.src;
      audioEl.volume = volume;
    } else {
      audioEl.removeAttribute("src");
    }
    renderTrackList();
  }

  function startPlayback({ fadeMs = 800, silentError = false } = {}) {
    const t = tracks[currentIdx];
    if (!t || !t.src) {
      isPlaying = false;
      syncPlayState();
      if (!silentError) showToast("Chưa gắn đường dẫn file .mp3 trong config.js");
      return Promise.resolve(false);
    }

    const startVol = volume > 0.02 ? 0.02 : 0;
    audioEl.volume = startVol;

    return audioEl
      .play()
      .then(() => {
        isPlaying = true;
        syncPlayState();
        if (volume > 0.02) fadeAudioVolume(startVol, volume, fadeMs);
        else setVolVisual(0);
        return true;
      })
      .catch(() => {
        isPlaying = false;
        syncPlayState();
        if (!silentError) showToast("Không thể phát tệp âm thanh này");
        return false;
      });
  }

  function pausePlayback() {
    cancelFade();
    isPlaying = false;
    syncPlayState();
    audioEl.pause();
  }

  function selectTrack(idx, autoPlay) {
    loadTrack(idx);
    if (autoPlay && tracks[currentIdx]?.src) {
      startPlayback({ fadeMs: 800 });
    } else {
      isPlaying = false;
      syncPlayState();
      if (autoPlay && !tracks[currentIdx]?.src) {
        showToast("Chưa gắn đường dẫn file .mp3 trong config.js");
      }
    }
  }

  function bindBarClick(trackEl, onRatio) {
    trackEl.addEventListener("click", (e) => {
      const rect = trackEl.getBoundingClientRect();
      if (!rect.width) return;
      onRatio(Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)));
    });
  }

  bindBarClick(seekTrack, (ratio) => {
    if (!audioEl.duration) return;
    audioEl.currentTime = ratio * audioEl.duration;
    setSeekVisual(ratio * 100);
  });

  bindBarClick(volTrack, (r) => {
    cancelFade();
    if (r > 0.02) prevVolume = r;
    setVolVisual(r);
  });

  document.getElementById("btn-mute").addEventListener("click", () => {
    userTouchedPlayer = true;
    cancelFade();
    if (volume > 0.01) {
      prevVolume = volume;
      setVolVisual(0);
    } else {
      setVolVisual(prevVolume || defaultVol);
    }
  });

  document.getElementById("btn-play").addEventListener("click", () => {
    userTouchedPlayer = true;
    if (isPlaying) pausePlayback();
    else startPlayback({ fadeMs: 800 });
  });
  document.getElementById("btn-prev").addEventListener("click", () => {
    userTouchedPlayer = true;
    selectTrack(currentIdx - 1, isPlaying);
  });
  document.getElementById("btn-next").addEventListener("click", () => {
    userTouchedPlayer = true;
    selectTrack(currentIdx + 1, isPlaying);
  });

  audioEl.addEventListener("timeupdate", () => {
    if (!audioEl.duration) return;
    timeCur.textContent = fmtTime(audioEl.currentTime);
    timeTot.textContent = fmtTime(audioEl.duration);
    setSeekVisual((audioEl.currentTime / audioEl.duration) * 100);
  });
  audioEl.addEventListener("ended", () => selectTrack(currentIdx + 1, true));

  // Tự động phát êm ái khi mở trang (fallback sang lần tương tác đầu tiên nếu trình duyệt chặn autoplay)
  function initGentleAutoPlay() {
    const firstPlayableIdx = tracks.findIndex((t) => Boolean(t.src));
    if (firstPlayableIdx === -1) return;
    if (firstPlayableIdx !== currentIdx) loadTrack(firstPlayableIdx);

    startPlayback({ fadeMs: autoFadeMs, silentError: true }).then((started) => {
      if (started || userTouchedPlayer) return;

      function unlockOnFirstGesture(e) {
        cleanupUnlock();
        if (userTouchedPlayer || isPlaying) return;
        // Không tự phát đè nếu người dùng vừa bấm chính nút điều khiển nhạc
        if (e.target && e.target.closest && e.target.closest("#music")) return;
        startPlayback({ fadeMs: autoFadeMs, silentError: true });
      }

      function cleanupUnlock() {
        window.removeEventListener("pointerdown", unlockOnFirstGesture, true);
        window.removeEventListener("keydown", unlockOnFirstGesture, true);
      }

      window.addEventListener("pointerdown", unlockOnFirstGesture, true);
      window.addEventListener("keydown", unlockOnFirstGesture, true);
    });
  }

  setVolVisual(volume);
  loadTrack(0);
  syncPlayState();
  initGentleAutoPlay();
})();
