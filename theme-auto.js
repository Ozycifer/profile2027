// Tự động trích xuất và đồng bộ toàn bộ bảng màu website theo ảnh Banner và Avatar
(() => {
  const SAMPLE_SIZE = 48;

  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const l = (max + min) / 2;
    if (max === min) return [0, 0, l];
    const d = max - min;
    const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    let h = 0;
    if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    return [h * 60, s, l];
  }

  function clamp(v, min, max) {
    return Math.min(max, Math.max(min, v));
  }

  function hueDistance(a, b) {
    const diff = Math.abs(a - b) % 360;
    return diff > 180 ? 360 - diff : diff;
  }

  function sampleImage(img) {
    if (!img || !img.complete || !img.naturalWidth) return [];
    const canvas = document.createElement("canvas");
    canvas.width = SAMPLE_SIZE;
    canvas.height = SAMPLE_SIZE;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return [];

    try {
      ctx.drawImage(img, 0, 0, SAMPLE_SIZE, SAMPLE_SIZE);
      const { data } = ctx.getImageData(0, 0, SAMPLE_SIZE, SAMPLE_SIZE);
      const samples = [];
      for (let i = 0; i < data.length; i += 4) {
        if (data[i + 3] < 180) continue;
        samples.push(rgbToHsl(data[i], data[i + 1], data[i + 2]));
      }
      return samples;
    } catch {
      // shortcut: canvas bị taint khi mở trực tiếp qua file://, giữ bảng màu mặc định
      return [];
    }
  }

  function extractDominantHues(weightedSamples) {
    const BINS = 18;
    const bins = Array.from({ length: BINS }, () => ({ weight: 0, sin: 0, cos: 0, sSum: 0, lSum: 0 }));
    let totalChromaticWeight = 0;

    for (const { hsl: [h, s, l], weight } of weightedSamples) {
      if (l < 0.08 || l > 0.92 || s < 0.1) continue;
      const midLightScore = 1 - Math.abs(l - 0.45) * 1.3;
      const score = weight * Math.pow(s, 1.1) * Math.max(0.22, midLightScore);
      const idx = Math.floor((((h % 360) + 360) % 360) / (360 / BINS)) % BINS;
      const rad = (h * Math.PI) / 180;
      bins[idx].weight += score;
      bins[idx].sin += Math.sin(rad) * score;
      bins[idx].cos += Math.cos(rad) * score;
      bins[idx].sSum += s * score;
      bins[idx].lSum += l * score;
      totalChromaticWeight += score;
    }

    const ranked = bins
      .filter((b) => b.weight > 0)
      .map((b) => ({
        h: ((Math.atan2(b.sin, b.cos) * 180) / Math.PI + 360) % 360,
        s: b.sSum / b.weight,
        l: b.lSum / b.weight,
        weight: b.weight,
      }))
      .sort((a, b) => b.weight - a.weight);

    return { ranked, totalChromaticWeight };
  }

  function derivePalette(bannerSamples, avatarSamples) {
    const combined = [
      ...bannerSamples.map((hsl) => ({ hsl, weight: 1.4 })),
      ...avatarSamples.map((hsl) => ({ hsl, weight: 1.0 })),
    ];
    if (!combined.length) return null;

    const { ranked, totalChromaticWeight } = extractDominantHues(combined);
    const chromaticRatio = totalChromaticWeight / combined.length;

    // Ảnh đơn sắc đen-trắng / thủy mặc thuần: ruy-băng ánh ngọc trai ấm + đá quý đỏ ruby dịu
    if (!ranked.length || chromaticRatio < 0.04) {
      return {
        mode: "monochrome",
        ink: "hsl(210, 10%, 14%)",
        inkSoft: "hsl(210, 7%, 32%)",
        inkMuted: "hsl(210, 5%, 47%)",
        accent: "hsl(210, 10%, 26%)",
        accentDeep: "hsl(210, 12%, 17%)",
        accentSoft: "hsla(210, 10%, 26%, 0.13)",
        seal: "hsl(354, 48%, 46%)",
        sealGlow: "hsla(354, 48%, 46%, 0.24)",
        stageFrom: "hsl(210, 10%, 14%)",
        stageTo: "hsl(210, 8%, 23%)",
        glassBg: "hsla(36, 12%, 96%, 0.80)",
        glassStrong: "hsla(36, 14%, 99%, 0.94)",
        glassTint: "hsla(210, 8%, 90%, 0.65)",
        glassBorder: "hsla(210, 10%, 20%, 0.18)",
        glassLine: "hsla(210, 10%, 20%, 0.14)",
        shadowColor: "hsla(210, 14%, 12%, 0.12)",
        pageBg: "hsl(36, 8%, 88%)",
        ribbonLight: "hsl(352, 46%, 96%)",
        ribbonMid: "hsl(352, 34%, 85%)",
        ribbonDeep: "hsl(352, 28%, 71%)",
        ribbonStroke: "hsl(352, 24%, 40%)",
        ribbonFold: "hsl(352, 22%, 58%)",
        ribbonJewel: "hsl(354, 54%, 48%)",
        ribbonPearl: "hsl(352, 42%, 95%)",
        ribbonGlow: "hsla(352, 46%, 78%, 0.55)",
      };
    }

    const primary = ranked[0];
    const h = Math.round(primary.h);
    // Độ bão hòa đủ rõ để thấy sự thay đổi màu sắc ngay lập tức nhưng vẫn trang nhã, trưởng thành
    const s = Math.round(clamp(primary.s * 100 * 1.15, 28, 54));

    // Chỉ dùng màu phụ khác tông nếu ảnh thật sự có màu phụ nổi bật (>= 22% trọng số màu chính);
    // nếu ảnh đồng nhất 1 tông (ví dụ xanh lá rêu + hoa trắng) thì đồng bộ toàn bộ theo tông đó
    const distinctSecondary = ranked.find(
      (c) => hueDistance(c.h, primary.h) >= 45 && c.weight >= primary.weight * 0.22 && c.s >= 0.22
    );
    const sealH = distinctSecondary ? Math.round(distinctSecondary.h) : h;
    const sealS = distinctSecondary
      ? Math.round(clamp(distinctSecondary.s * 100 * 1.15, 42, 62))
      : Math.min(62, s + 10);

    return {
      mode: "chromatic",
      ink: `hsl(${h}, ${Math.min(34, Math.round(s * 0.72))}%, 15%)`,
      inkSoft: `hsl(${h}, ${Math.min(26, Math.round(s * 0.58))}%, 31%)`,
      inkMuted: `hsl(${h}, ${Math.min(20, Math.round(s * 0.45))}%, 44%)`,
      accent: `hsl(${h}, ${s}%, 34%)`,
      accentDeep: `hsl(${h}, ${Math.min(58, s + 6)}%, 23%)`,
      accentSoft: `hsla(${h}, ${s}%, 36%, 0.16)`,
      seal: `hsl(${sealH}, ${sealS}%, 38%)`,
      sealGlow: `hsla(${sealH}, ${sealS}%, 46%, 0.28)`,
      stageFrom: `hsl(${h}, ${Math.min(46, Math.round(s * 0.95))}%, 16%)`,
      stageTo: `hsl(${h}, ${Math.min(44, Math.round(s * 0.9))}%, 26%)`,
      glassBg: `hsla(${h}, ${Math.min(34, Math.round(s * 0.68))}%, 93%, 0.78)`,
      glassStrong: `hsla(${h}, ${Math.min(28, Math.round(s * 0.55))}%, 97%, 0.92)`,
      glassTint: `hsla(${h}, ${Math.min(36, Math.round(s * 0.72))}%, 87%, 0.56)`,
      glassBorder: `hsla(${h}, ${Math.min(40, Math.round(s * 0.8))}%, 42%, 0.24)`,
      glassLine: `hsla(${h}, ${Math.min(34, Math.round(s * 0.7))}%, 26%, 0.16)`,
      shadowColor: `hsla(${h}, ${Math.min(42, Math.round(s * 0.85))}%, 14%, 0.14)`,
      pageBg: `hsl(${h}, ${Math.min(26, Math.round(s * 0.55))}%, 84%)`,
      ribbonLight: `hsl(${h}, ${Math.min(46, s + 8)}%, 94%)`,
      ribbonMid: `hsl(${h}, ${Math.min(40, s + 2)}%, 82%)`,
      ribbonDeep: `hsl(${h}, ${Math.min(36, s)}%, 67%)`,
      ribbonStroke: `hsl(${h}, ${Math.min(34, Math.round(s * 0.85))}%, 35%)`,
      ribbonFold: `hsl(${h}, ${Math.min(30, Math.round(s * 0.7))}%, 54%)`,
      ribbonJewel: `hsl(${sealH}, ${sealS}%, 46%)`,
      ribbonPearl: `hsl(${h}, ${Math.min(42, s)}%, 95%)`,
      ribbonGlow: `hsla(${h}, ${Math.min(48, s + 8)}%, 76%, 0.55)`,
    };
  }

  function applyPalette(palette) {
    if (!palette) return;
    const root = document.documentElement.style;
    root.setProperty("--ink", palette.ink);
    root.setProperty("--ink-soft", palette.inkSoft);
    root.setProperty("--ink-muted", palette.inkMuted);
    root.setProperty("--accent", palette.accent);
    root.setProperty("--accent-deep", palette.accentDeep);
    root.setProperty("--accent-soft", palette.accentSoft);
    root.setProperty("--seal", palette.seal);
    root.setProperty("--seal-glow", palette.sealGlow);
    root.setProperty("--stage-from", palette.stageFrom);
    root.setProperty("--stage-to", palette.stageTo);
    root.setProperty("--glass-bg", palette.glassBg);
    root.setProperty("--glass-strong", palette.glassStrong);
    root.setProperty("--glass-tint", palette.glassTint);
    root.setProperty("--glass-border", palette.glassBorder);
    root.setProperty("--glass-line", palette.glassLine);
    root.setProperty("--shadow-color", palette.shadowColor);
    root.setProperty("--page-bg", palette.pageBg);
    root.setProperty("--ribbon-light", palette.ribbonLight);
    root.setProperty("--ribbon-mid", palette.ribbonMid);
    root.setProperty("--ribbon-deep", palette.ribbonDeep);
    root.setProperty("--ribbon-stroke", palette.ribbonStroke);
    root.setProperty("--ribbon-fold", palette.ribbonFold);
    root.setProperty("--ribbon-jewel", palette.ribbonJewel);
    root.setProperty("--ribbon-pearl", palette.ribbonPearl);
    root.setProperty("--ribbon-glow", palette.ribbonGlow);
  }

  function hexToHsl(hex) {
    const clean = String(hex || "").trim().replace(/^#/, "");
    if (!/^[0-9a-f]{6}$/i.test(clean)) return null;
    const n = parseInt(clean, 16);
    return rgbToHsl((n >> 16) & 255, (n >> 8) & 255, n & 255);
  }

  function applyCustomFrameTint(palette) {
    const custom = window.PROFILE_CONFIG?.frameColor;
    if (!custom || !palette) return palette;
    const hsl = hexToHsl(custom);
    if (!hsl) return palette;
    const h = Math.round(hsl[0]);
    const s = Math.round(clamp(hsl[1] * 100, 26, 62));
    return {
      ...palette,
      ribbonLight: `hsl(${h}, ${Math.min(55, s + 8)}%, 95%)`,
      ribbonMid: `hsl(${h}, ${Math.min(48, s + 2)}%, 83%)`,
      ribbonDeep: `hsl(${h}, ${Math.min(44, s)}%, 68%)`,
      ribbonStroke: `hsl(${h}, ${Math.min(38, Math.round(s * 0.8))}%, 36%)`,
      ribbonFold: `hsl(${h}, ${Math.min(34, Math.round(s * 0.7))}%, 54%)`,
      ribbonJewel: `hsl(${h}, ${Math.min(68, s + 12)}%, 46%)`,
      ribbonPearl: `hsl(${h}, ${Math.min(48, s)}%, 95%)`,
      ribbonGlow: `hsla(${h}, ${Math.min(54, s + 8)}%, 76%, 0.58)`,
    };
  }

  function syncThemeFromImages() {
    const bannerImg = document.getElementById("banner-img");
    const avatarImg = document.getElementById("avatar-img");
    const bannerSamples = sampleImage(bannerImg);
    const avatarSamples = sampleImage(avatarImg);
    const palette = applyCustomFrameTint(derivePalette(bannerSamples, avatarSamples));
    if (palette) applyPalette(palette);
    return palette;
  }

  window.AutoTheme = {
    sync: syncThemeFromImages,
    derivePalette,
    rgbToHsl,
  };

  function init() {
    const bannerImg = document.getElementById("banner-img");
    const avatarImg = document.getElementById("avatar-img");
    [bannerImg, avatarImg].forEach((img) => {
      if (!img) return;
      img.addEventListener("load", syncThemeFromImages);
    });
    syncThemeFromImages();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
