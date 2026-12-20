// Bộ 5 kiểu khung SVG tự động ăn màu theo theme-auto.js / frameColor
// Chọn trong config.js: frameStyle: "fan" | "moon" | "wave" | "ribbon" | "floral" | "none"
// Mẹo xem thử nhanh không cần sửa file: thêm ?frame=fan (hoặc moon, wave, ribbon, floral, none) vào cuối URL
(() => {
  const FRAMES = {
    // 1. Trăng khuyết, sao 4 cánh, hoa 5 cánh & nhánh lá phát sáng
    moon: {
      defs: `
        <radialGradient id="fm-blossom-grad" cx="50%" cy="82%" r="85%">
          <stop offset="0%" style="stop-color: var(--ribbon-mid)" />
          <stop offset="55%" style="stop-color: var(--ribbon-light)" />
          <stop offset="100%" stop-color="#ffffff" />
        </radialGradient>
        <linearGradient id="fm-leaf-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ffffff" />
          <stop offset="60%" style="stop-color: var(--ribbon-light)" />
          <stop offset="100%" style="stop-color: var(--ribbon-mid)" />
        </linearGradient>
        <g id="celestial-star">
          <path d="M0,-8 Q0.8,-1.2 6.5,0 Q0.8,1.2 0,8 Q-0.8,1.2 -6.5,0 Q-0.8,-1.2 0,-8 Z"
            fill="url(#fm-leaf-grad)" stroke="var(--ribbon-stroke)" stroke-width="0.45" stroke-linejoin="round" />
        </g>
        <g id="moon-blossom">
          <g fill="url(#fm-blossom-grad)" stroke="var(--ribbon-stroke)" stroke-width="0.6" stroke-linejoin="round">
            <path d="M0,-1.8 C-3.2,-4.4 -5.4,-9.2 -2.6,-11.2 C-1.1,-12.2 0,-10.2 0,-10.2 C0,-10.2 1.1,-12.2 2.6,-11.2 C5.4,-9.2 3.2,-4.4 0,-1.8 Z" />
            <path d="M0,-1.8 C-3.2,-4.4 -5.4,-9.2 -2.6,-11.2 C-1.1,-12.2 0,-10.2 0,-10.2 C0,-10.2 1.1,-12.2 2.6,-11.2 C5.4,-9.2 3.2,-4.4 0,-1.8 Z" transform="rotate(72)" />
            <path d="M0,-1.8 C-3.2,-4.4 -5.4,-9.2 -2.6,-11.2 C-1.1,-12.2 0,-10.2 0,-10.2 C0,-10.2 1.1,-12.2 2.6,-11.2 C5.4,-9.2 3.2,-4.4 0,-1.8 Z" transform="rotate(144)" />
            <path d="M0,-1.8 C-3.2,-4.4 -5.4,-9.2 -2.6,-11.2 C-1.1,-12.2 0,-10.2 0,-10.2 C0,-10.2 1.1,-12.2 2.6,-11.2 C5.4,-9.2 3.2,-4.4 0,-1.8 Z" transform="rotate(216)" />
            <path d="M0,-1.8 C-3.2,-4.4 -5.4,-9.2 -2.6,-11.2 C-1.1,-12.2 0,-10.2 0,-10.2 C0,-10.2 1.1,-12.2 2.6,-11.2 C5.4,-9.2 3.2,-4.4 0,-1.8 Z" transform="rotate(288)" />
          </g>
          <circle cx="0" cy="0" r="2.6" fill="var(--ribbon-jewel)" opacity="0.88" />
          <circle cx="0" cy="0" r="1.1" fill="#ffffff" />
        </g>
        <g id="leaf-sprig">
          <path d="M0,0 C10,-1 20,-4 30,-7" fill="none" stroke="var(--ribbon-light)" stroke-width="1.25" stroke-linecap="round" />
          <path d="M7,-1 C9,-7 16,-9 19,-4 C15,-2 11,0 7,-1 Z" fill="url(#fm-leaf-grad)" stroke="var(--ribbon-stroke)" stroke-width="0.5" />
          <path d="M13,-2 C18,1 22,5 17,7 C13,6 11,2 13,-2 Z" fill="url(#fm-leaf-grad)" stroke="var(--ribbon-stroke)" stroke-width="0.5" />
          <path d="M21,-5 C25,-10 32,-10 34,-5 C30,-3 25,-3 21,-5 Z" fill="url(#fm-leaf-grad)" stroke="var(--ribbon-stroke)" stroke-width="0.5" />
          <circle cx="27" cy="2" r="1.1" fill="var(--ribbon-light)" />
        </g>`,
      banner: `
        <div class="banner-frame-ring" aria-hidden="true"></div>
        <svg class="moon-crown-top" viewBox="0 0 210 68" aria-hidden="true">
          <use href="#leaf-sprig" transform="translate(88, 22) scale(-1.12, 1.08)" />
          <use href="#leaf-sprig" transform="translate(122, 22) scale(1.12, 1.08)" />
          <path d="M84,24 Q105,34 126,24" fill="none" stroke="var(--ribbon-light)" stroke-width="1.2" stroke-linecap="round" opacity="0.9" />
          <path d="M107,5 C96,6 90,17 95,27 C99,35 111,36 117,29 C110,31 102,27 100,20 C98,13 102,7 107,5 Z"
            fill="url(#fm-leaf-grad)" stroke="var(--ribbon-stroke)" stroke-width="0.85" stroke-linejoin="round" />
          <line x1="105" y1="33" x2="105" y2="41" stroke="var(--ribbon-light)" stroke-width="0.9" opacity="0.85" />
          <use href="#celestial-star" transform="translate(105, 46) scale(0.95)" />
          <circle cx="105" cy="57" r="1.4" fill="var(--ribbon-light)" />
          <circle cx="105" cy="62.5" r="1" fill="var(--ribbon-mid)" />
          <circle cx="48" cy="14" r="1.2" fill="#ffffff" />
          <circle cx="162" cy="14" r="1.2" fill="#ffffff" />
        </svg>
        <svg class="moon-corner mc-tl" viewBox="0 0 78 78" aria-hidden="true">
          <path d="M10,68 C9,44 13,22 25,15 C37,9 54,10 72,10" fill="none" stroke="var(--ribbon-light)" stroke-width="1.35" stroke-linecap="round" />
          <use href="#leaf-sprig" transform="translate(30, 15) rotate(8) scale(0.95)" />
          <use href="#leaf-sprig" transform="translate(15, 34) rotate(84) scale(0.9)" />
          <use href="#moon-blossom" transform="translate(22, 22) scale(1.08)" />
          <use href="#celestial-star" transform="translate(48, 8) scale(0.55)" />
          <circle cx="12" cy="48" r="1.2" fill="#ffffff" />
        </svg>
        <svg class="moon-corner mc-tr" viewBox="0 0 78 78" aria-hidden="true">
          <path d="M10,68 C9,44 13,22 25,15 C37,9 54,10 72,10" fill="none" stroke="var(--ribbon-light)" stroke-width="1.35" stroke-linecap="round" />
          <use href="#leaf-sprig" transform="translate(30, 15) rotate(8) scale(0.95)" />
          <use href="#leaf-sprig" transform="translate(15, 34) rotate(84) scale(0.9)" />
          <use href="#moon-blossom" transform="translate(22, 22) scale(1.08)" />
          <use href="#celestial-star" transform="translate(48, 8) scale(0.55)" />
          <circle cx="12" cy="48" r="1.2" fill="#ffffff" />
        </svg>
        <svg class="moon-corner mc-br" viewBox="0 0 78 78" aria-hidden="true">
          <path d="M10,68 C9,44 13,22 25,15 C37,9 54,10 72,10" fill="none" stroke="var(--ribbon-light)" stroke-width="1.35" stroke-linecap="round" />
          <use href="#leaf-sprig" transform="translate(30, 15) rotate(8) scale(0.95)" />
          <use href="#leaf-sprig" transform="translate(15, 34) rotate(84) scale(0.9)" />
          <use href="#moon-blossom" transform="translate(22, 22) scale(1.08)" />
          <use href="#celestial-star" transform="translate(48, 8) scale(0.55)" />
        </svg>
        <svg class="moon-side ms-l" viewBox="0 0 22 44" aria-hidden="true">
          <circle cx="11" cy="7" r="1.2" fill="var(--ribbon-light)" />
          <use href="#celestial-star" transform="translate(11, 22) scale(0.82)" />
          <circle cx="11" cy="37" r="1.2" fill="var(--ribbon-light)" />
        </svg>
        <svg class="moon-side ms-r" viewBox="0 0 22 44" aria-hidden="true">
          <circle cx="11" cy="7" r="1.2" fill="var(--ribbon-light)" />
          <use href="#celestial-star" transform="translate(11, 22) scale(0.82)" />
          <circle cx="11" cy="37" r="1.2" fill="var(--ribbon-light)" />
        </svg>`,
      avatar: `
        <svg class="avatar-filigree" viewBox="0 0 176 176" aria-hidden="true">
          <circle cx="88" cy="88" r="73" fill="none" stroke="var(--ribbon-light)" stroke-width="1.6" opacity="0.96" />
          <circle cx="88" cy="88" r="68.5" fill="none" stroke="var(--ribbon-light)" stroke-width="1.15" opacity="0.88" />
          <circle cx="88" cy="88" r="70.8" fill="none" stroke="var(--ribbon-stroke)" stroke-width="0.7" opacity="0.65" />
          <circle class="af-sheen" cx="88" cy="88" r="73" pathLength="100" fill="none" stroke="#ffffff" stroke-width="2.1" stroke-linecap="round" stroke-dasharray="14 86" />
          <circle class="af-sheen af-sheen-alt" cx="88" cy="88" r="68.5" pathLength="100" fill="none" stroke="var(--ribbon-light)" stroke-width="1.4" stroke-linecap="round" stroke-dasharray="9 91" />
          <use href="#leaf-sprig" transform="translate(76, 159) rotate(162) scale(1.05)" />
          <use href="#leaf-sprig" transform="translate(100, 159) rotate(18) scale(1.05, -1.05)" />
          <use href="#leaf-sprig" transform="translate(154, 108) rotate(-52) scale(0.85)" />
          <use href="#leaf-sprig" transform="translate(22, 74) rotate(118) scale(0.82)" />
          <g transform="translate(30, 48) scale(1.02)"><use href="#moon-blossom" class="af-sway" /></g>
          <g transform="translate(142, 134) scale(1.12)"><use href="#moon-blossom" class="af-sway af-d2" /></g>
          <g transform="translate(88, 162) scale(1.1)"><use href="#celestial-star" class="af-twinkle" /></g>
          <g transform="translate(16, 98) scale(0.55)"><use href="#celestial-star" class="af-twinkle af-d2" /></g>
          <circle class="af-sparkle" cx="62" cy="18" r="1.4" fill="#ffffff" />
          <circle class="af-sparkle af-d1" cx="132" cy="30" r="1.3" fill="var(--ribbon-light)" />
          <circle class="af-sparkle af-d2" cx="158" cy="76" r="1.2" fill="#ffffff" />
          <circle class="af-sparkle af-d3" cx="62" cy="156" r="1.3" fill="#ffffff" />
          <circle class="af-sparkle af-d1" cx="114" cy="156" r="1.3" fill="#ffffff" />
        </svg>`,
      handle: `
        <svg class="handle-sprig hs-l" viewBox="0 0 38 30" aria-hidden="true">
          <use href="#leaf-sprig" transform="translate(36, 16) scale(-0.92, 0.92)" />
          <circle cx="6" cy="22" r="1.2" fill="#ffffff" />
        </svg>
        <svg class="handle-sprig hs-r" viewBox="0 0 38 30" aria-hidden="true">
          <use href="#leaf-sprig" transform="translate(2, 16) scale(0.92, 0.92)" />
          <circle cx="32" cy="22" r="1.2" fill="#ffffff" />
        </svg>
        <svg class="handle-star-bottom" viewBox="0 0 36 22" aria-hidden="true">
          <use href="#celestial-star" transform="translate(18, 11) scale(0.85)" />
          <circle cx="7" cy="10" r="1.1" fill="var(--ribbon-light)" />
          <circle cx="29" cy="10" r="1.1" fill="var(--ribbon-light)" />
        </svg>`
    },

    // 2. Dải sóng uốn lượn đan xen + hoa 5 cánh & cánh hoa bay
    wave: {
      defs: `
        <radialGradient id="fw-blossom-grad" cx="50%" cy="85%" r="85%">
          <stop offset="0%" style="stop-color: var(--ribbon-mid)" />
          <stop offset="52%" style="stop-color: var(--ribbon-light)" />
          <stop offset="100%" stop-color="#ffffff" />
        </radialGradient>
        <linearGradient id="fw-petal-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color: var(--ribbon-light)" />
          <stop offset="52%" style="stop-color: var(--ribbon-mid)" />
          <stop offset="100%" style="stop-color: var(--ribbon-jewel)" />
        </linearGradient>
        <linearGradient id="fw-strand-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color: var(--ribbon-light)" />
          <stop offset="50%" style="stop-color: var(--ribbon-jewel)" />
          <stop offset="100%" style="stop-color: var(--ribbon-mid)" />
        </linearGradient>
        <g id="fw-blossom">
          <g fill="url(#fw-blossom-grad)" stroke="var(--ribbon-stroke)" stroke-width="0.6" stroke-linejoin="round">
            <path d="M0,-1.8 C-3.2,-4.4 -5.4,-9.2 -2.6,-11.4 C-1.1,-12.5 0,-10.3 0,-10.3 C0,-10.3 1.1,-12.5 2.6,-11.4 C5.4,-9.2 3.2,-4.4 0,-1.8 Z" />
            <path d="M0,-1.8 C-3.2,-4.4 -5.4,-9.2 -2.6,-11.4 C-1.1,-12.5 0,-10.3 0,-10.3 C0,-10.3 1.1,-12.5 2.6,-11.4 C5.4,-9.2 3.2,-4.4 0,-1.8 Z" transform="rotate(72)" />
            <path d="M0,-1.8 C-3.2,-4.4 -5.4,-9.2 -2.6,-11.4 C-1.1,-12.5 0,-10.3 0,-10.3 C0,-10.3 1.1,-12.5 2.6,-11.4 C5.4,-9.2 3.2,-4.4 0,-1.8 Z" transform="rotate(144)" />
            <path d="M0,-1.8 C-3.2,-4.4 -5.4,-9.2 -2.6,-11.4 C-1.1,-12.5 0,-10.3 0,-10.3 C0,-10.3 1.1,-12.5 2.6,-11.4 C5.4,-9.2 3.2,-4.4 0,-1.8 Z" transform="rotate(216)" />
            <path d="M0,-1.8 C-3.2,-4.4 -5.4,-9.2 -2.6,-11.4 C-1.1,-12.5 0,-10.3 0,-10.3 C0,-10.3 1.1,-12.5 2.6,-11.4 C5.4,-9.2 3.2,-4.4 0,-1.8 Z" transform="rotate(288)" />
          </g>
          <circle cx="0" cy="0" r="3.1" fill="var(--ribbon-jewel)" opacity="0.92" />
          <circle cx="0" cy="0" r="1.4" fill="var(--ribbon-stroke)" />
          <circle cx="0" cy="-3.4" r="0.65" fill="var(--ribbon-light)" />
          <circle cx="3.2" cy="-1" r="0.65" fill="var(--ribbon-light)" />
          <circle cx="2" cy="2.8" r="0.65" fill="var(--ribbon-light)" />
          <circle cx="-2" cy="2.8" r="0.65" fill="var(--ribbon-light)" />
          <circle cx="-3.2" cy="-1" r="0.65" fill="var(--ribbon-light)" />
        </g>
        <g id="fw-petal">
          <path d="M0,0 C-3,-3.2 -4.2,-8.8 -1.4,-11 C-0.5,-11.6 0,-10 0,-10 C0,-10 0.5,-11.6 1.4,-11 C4.2,-8.8 3,-3.2 0,0 Z"
            fill="url(#fw-petal-grad)" stroke="var(--ribbon-stroke)" stroke-width="0.45" stroke-linejoin="round" />
        </g>`,
      banner: `
        <div class="banner-frame-ring ring-thin" aria-hidden="true"></div>
        <svg class="banner-wave-frame" viewBox="0 0 900 264" preserveAspectRatio="none" aria-hidden="true">
          <path d="M36,11 C130,3 215,19 315,10 C390,4 425,17 450,11 C475,5 520,18 615,10 C720,3 795,18 864,11 C884,11 892,26 892,48 C897,102 885,156 893,216 C893,239 884,253 864,253 C772,261 686,245 588,254 C486,261 402,246 300,254 C205,260 118,246 36,253 C16,253 7,239 7,216 C3,162 15,104 7,48 C7,26 16,11 36,11 Z"
            fill="none" stroke="var(--ribbon-stroke)" stroke-width="1.9" opacity="0.85" />
          <path d="M36,11 C118,19 208,3 310,12 C382,18 424,5 450,12 C476,19 528,4 622,12 C718,19 798,4 864,11 C883,12 891,28 891,48 C884,104 897,160 890,216 C889,238 882,252 864,253 C780,245 692,260 594,252 C494,245 404,260 302,252 C204,245 118,260 36,253 C17,252 9,238 9,216 C16,160 3,104 9,48 C10,28 17,12 36,11 Z"
            fill="none" stroke="var(--ribbon-light)" stroke-width="2" opacity="0.96" />
          <path d="M68,14 C122,4 176,5 228,13" fill="none" stroke="url(#fw-strand-grad)" stroke-width="2.2" stroke-linecap="round" />
          <path d="M652,13 C712,4 776,5 836,13" fill="none" stroke="url(#fw-strand-grad)" stroke-width="2.2" stroke-linecap="round" />
          <path d="M891,64 C897,108 886,154 892,198" fill="none" stroke="url(#fw-strand-grad)" stroke-width="2" stroke-linecap="round" />
          <path d="M510,252 C572,261 638,246 704,254" fill="none" stroke="url(#fw-strand-grad)" stroke-width="2.2" stroke-linecap="round" />
          <path d="M9,62 C3,106 14,150 8,194" fill="none" stroke="url(#fw-strand-grad)" stroke-width="2" stroke-linecap="round" />
        </svg>
        <svg class="wave-floral wf-tl" viewBox="0 0 74 66" aria-hidden="true">
          <use href="#fw-petal" transform="translate(56, 16) rotate(48) scale(0.95)" />
          <use href="#fw-petal" transform="translate(15, 42) rotate(-132) scale(0.8)" />
          <circle cx="42" cy="11" r="1.4" fill="#ffffff" />
          <use href="#fw-blossom" transform="translate(26, 22) scale(1.18)" />
        </svg>
        <svg class="wave-floral wf-tc" viewBox="0 0 130 40" aria-hidden="true">
          <use href="#fw-petal" transform="translate(26, 22) rotate(-72) scale(0.88)" />
          <use href="#fw-petal" transform="translate(104, 22) rotate(72) scale(0.88)" />
          <circle cx="44" cy="23" r="1.3" fill="#ffffff" />
          <circle cx="86" cy="23" r="1.3" fill="#ffffff" />
          <use href="#fw-blossom" transform="translate(65, 19) scale(1.06)" />
        </svg>
        <svg class="wave-floral wf-tr" viewBox="0 0 68 68" aria-hidden="true">
          <use href="#fw-petal" transform="translate(26, 16) rotate(-54) scale(0.88)" />
          <use href="#fw-petal" transform="translate(53, 30) rotate(28) scale(0.92)" />
          <use href="#fw-petal" transform="translate(56, 52) rotate(138) scale(0.75)" />
          <circle cx="42" cy="14" r="1.4" fill="#ffffff" />
        </svg>
        <svg class="wave-floral wf-br" viewBox="0 0 74 66" aria-hidden="true">
          <use href="#fw-petal" transform="translate(16, 48) rotate(-118) scale(0.95)" />
          <use href="#fw-petal" transform="translate(58, 22) rotate(28) scale(0.85)" />
          <use href="#fw-blossom" transform="translate(48, 42) scale(1.16)" />
        </svg>
        <svg class="wave-floral wf-bl" viewBox="0 0 54 34" aria-hidden="true">
          <use href="#fw-petal" transform="translate(28, 22) rotate(116) scale(0.95)" />
          <circle cx="14" cy="16" r="1.3" fill="#ffffff" />
        </svg>`,
      avatar: `
        <svg class="avatar-filigree" viewBox="0 0 176 176" aria-hidden="true">
          <circle cx="88" cy="88" r="69.5" fill="none" stroke="var(--ribbon-light)" stroke-width="2" opacity="0.96" />
          <circle class="af-sheen" cx="88" cy="88" r="69.5" pathLength="100" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="14 86" />
          <g class="af-spin-88">
            <path d="M88,14 C122,12 150,34 160,68 C166,94 156,128 134,148 C110,166 72,167 44,150 C18,132 10,96 18,62 C26,32 54,15 88,14 Z"
              fill="none" stroke="var(--ribbon-stroke)" stroke-width="1.8" opacity="0.86" />
            <path d="M120,23 C146,38 162,64 160,96" fill="none" stroke="url(#fw-strand-grad)" stroke-width="2" stroke-linecap="round" />
          </g>
          <g class="af-spin-88-rev">
            <path d="M88,16 C126,18 158,44 161,84 C163,118 140,152 104,160 C68,167 30,148 18,114 C8,82 22,40 52,22 C64,16 76,15 88,16 Z"
              fill="none" stroke="var(--ribbon-light)" stroke-width="1.7" opacity="0.95" />
            <path d="M126,151 C100,164 68,164 42,148" fill="none" stroke="url(#fw-strand-grad)" stroke-width="2" stroke-linecap="round" />
          </g>
          <g transform="translate(132, 34) rotate(36) scale(0.86)"><use href="#fw-petal" class="af-sway af-d1" /></g>
          <g transform="translate(154, 114) rotate(126) scale(0.88)"><use href="#fw-petal" class="af-sway af-d2" /></g>
          <g transform="translate(136, 146) rotate(148) scale(0.8)"><use href="#fw-petal" class="af-sway af-d3" /></g>
          <g transform="translate(22, 118) rotate(-142) scale(0.82)"><use href="#fw-petal" class="af-sway" /></g>
          <g transform="translate(30, 50) scale(0.95)"><use href="#fw-blossom" class="af-sway af-d1" /></g>
          <g transform="translate(42, 144) scale(1.14)"><use href="#fw-blossom" class="af-sway af-d2" /></g>
        </svg>`,
      handle: `
        <svg class="handle-wave-ring" viewBox="0 0 210 46" preserveAspectRatio="none" aria-hidden="true">
          <path d="M24,6 C68,2 142,10 186,6 C200,6 205,15 205,23 C205,31 200,40 186,40 C142,44 68,36 24,40 C10,40 5,31 5,23 C5,15 10,6 24,6 Z"
            fill="none" stroke="var(--ribbon-stroke)" stroke-width="1.6" opacity="0.85" />
          <path d="M24,7 C72,11 138,3 186,7 C198,7 204,16 204,23 C204,30 198,39 186,39 C138,35 72,43 24,39 C12,39 6,30 6,23 C6,16 12,7 24,7 Z"
            fill="none" stroke="var(--ribbon-light)" stroke-width="1.6" opacity="0.95" />
          <path d="M44,6 C78,3 114,4 148,7" fill="none" stroke="url(#fw-strand-grad)" stroke-width="1.6" stroke-linecap="round" />
        </svg>
        <svg class="handle-petal-l" viewBox="0 0 28 28" aria-hidden="true">
          <use href="#fw-petal" transform="translate(15, 20) rotate(-32) scale(0.95)" />
        </svg>
        <svg class="handle-blossom-r" viewBox="0 0 32 32" aria-hidden="true">
          <use href="#fw-blossom" transform="translate(15, 16) scale(0.82)" />
        </svg>`
    },

    // 3. Ruy-băng lụa ngọc trai, nơ 4 góc, nơ đỉnh & đá quý
    ribbon: {
      defs: `
        <linearGradient id="fr-silk-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color: var(--ribbon-light)" />
          <stop offset="55%" style="stop-color: var(--ribbon-mid)" />
          <stop offset="100%" style="stop-color: var(--ribbon-deep)" />
        </linearGradient>
        <linearGradient id="fr-silk-shade" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color: var(--ribbon-mid)" />
          <stop offset="100%" style="stop-color: var(--ribbon-deep)" />
        </linearGradient>
        <g id="fr-bow-wide">
          <path d="M-3,3 C-10,9 -18,15 -26,18 C-21,13 -15,8 -9,2 Z" fill="url(#fr-silk-shade)" stroke="var(--ribbon-stroke)" stroke-width="1" stroke-linejoin="round" />
          <path d="M3,3 C10,9 18,15 26,18 C21,13 15,8 9,2 Z" fill="url(#fr-silk-shade)" stroke="var(--ribbon-stroke)" stroke-width="1" stroke-linejoin="round" />
          <path d="M-2,0 C-10,-8 -25,-13 -31,-7 C-35,-2 -31,9 -23,9 C-15,9 -8,4 -2,2 Z" fill="url(#fr-silk-grad)" stroke="var(--ribbon-stroke)" stroke-width="1.15" stroke-linejoin="round" />
          <path d="M-5,0 C-13,-4 -23,-6 -28,-2" fill="none" stroke="var(--ribbon-fold)" stroke-width="0.85" stroke-linecap="round" />
          <path d="M2,0 C10,-8 25,-13 31,-7 C35,-2 31,9 23,9 C15,9 8,4 2,2 Z" fill="url(#fr-silk-grad)" stroke="var(--ribbon-stroke)" stroke-width="1.15" stroke-linejoin="round" />
          <path d="M5,0 C13,-4 23,-6 28,-2" fill="none" stroke="var(--ribbon-fold)" stroke-width="0.85" stroke-linecap="round" />
          <polygon points="0,-5 4.2,0.5 0,6 -4.2,0.5" fill="var(--ribbon-pearl)" stroke="var(--ribbon-stroke)" stroke-width="1.05" stroke-linejoin="round" />
          <polygon points="0,-2.8 2.2,0.5 0,3.8 -2.2,0.5" fill="var(--ribbon-jewel)" />
          <circle cx="0" cy="9.5" r="1.4" fill="var(--ribbon-pearl)" stroke="var(--ribbon-stroke)" stroke-width="0.75" />
          <circle cx="0" cy="13.2" r="1.1" fill="var(--ribbon-pearl)" stroke="var(--ribbon-stroke)" stroke-width="0.7" />
        </g>
        <g id="fr-bow-corner">
          <path d="M-2,2 C-9,11 -16,18 -24,23 C-18,22 -11,17 -4,9 Z" fill="url(#fr-silk-grad)" stroke="var(--ribbon-stroke)" stroke-width="1.05" stroke-linejoin="round" />
          <path d="M2,2 C9,11 16,18 24,23 C18,22 11,17 4,9 Z" fill="url(#fr-silk-grad)" stroke="var(--ribbon-stroke)" stroke-width="1.05" stroke-linejoin="round" />
          <path d="M-1,0 C-8,-9 -21,-11 -24,-4 C-26,2 -18,9 -10,6 C-6,5 -3,3 -1,1 Z" fill="url(#fr-silk-grad)" stroke="var(--ribbon-stroke)" stroke-width="1.15" stroke-linejoin="round" />
          <path d="M1,0 C8,-9 21,-11 24,-4 C26,2 18,9 10,6 C6,5 3,3 1,1 Z" fill="url(#fr-silk-grad)" stroke="var(--ribbon-stroke)" stroke-width="1.15" stroke-linejoin="round" />
          <ellipse cx="0" cy="0.5" rx="3.4" ry="3.8" fill="var(--ribbon-light)" stroke="var(--ribbon-stroke)" stroke-width="1.05" />
          <circle cx="0" cy="0.5" r="1.4" fill="var(--ribbon-jewel)" />
        </g>
        <g id="fr-side-jewel">
          <circle cx="0" cy="-14" r="1.4" fill="var(--ribbon-pearl)" stroke="var(--ribbon-stroke)" stroke-width="0.75" />
          <circle cx="0" cy="-8.5" r="1.8" fill="var(--ribbon-pearl)" stroke="var(--ribbon-stroke)" stroke-width="0.8" />
          <polygon points="0,-4.2 4.2,0 0,4.2 -4.2,0" fill="var(--ribbon-jewel)" stroke="var(--ribbon-stroke)" stroke-width="0.95" />
          <circle cx="0" cy="8.5" r="1.8" fill="var(--ribbon-pearl)" stroke="var(--ribbon-stroke)" stroke-width="0.8" />
          <circle cx="0" cy="14" r="1.4" fill="var(--ribbon-pearl)" stroke="var(--ribbon-stroke)" stroke-width="0.75" />
        </g>`,
      banner: `
        <div class="banner-frame-ring ring-ribbon" aria-hidden="true"></div>
        <svg class="banner-ribbon-top" viewBox="0 0 360 44" aria-hidden="true">
          <path d="M18,22 C54,10 86,12 118,22 C134,27 148,26 164,20" fill="none" stroke="url(#fr-silk-grad)" stroke-width="5.5" stroke-linecap="round" />
          <path d="M18,22 C54,10 86,12 118,22 C134,27 148,26 164,20" fill="none" stroke="var(--ribbon-stroke)" stroke-width="1" stroke-linecap="round" />
          <path d="M342,22 C306,10 274,12 242,22 C226,27 212,26 196,20" fill="none" stroke="url(#fr-silk-grad)" stroke-width="5.5" stroke-linecap="round" />
          <path d="M342,22 C306,10 274,12 242,22 C226,27 212,26 196,20" fill="none" stroke="var(--ribbon-stroke)" stroke-width="1" stroke-linecap="round" />
          <use href="#fr-bow-wide" transform="translate(180, 17) scale(1.12)" />
        </svg>
        <svg class="ribbon-corner rc-tl" viewBox="0 0 72 72" aria-hidden="true">
          <path d="M8,62 C5,40 12,18 32,12 C45,8 56,9 66,13" fill="none" stroke="url(#fr-silk-grad)" stroke-width="5" stroke-linecap="round" />
          <path d="M8,62 C5,40 12,18 32,12 C45,8 56,9 66,13" fill="none" stroke="var(--ribbon-stroke)" stroke-width="0.95" stroke-linecap="round" />
          <use href="#fr-bow-corner" transform="translate(22, 22) rotate(-42) scale(0.92)" />
        </svg>
        <svg class="ribbon-corner rc-tr" viewBox="0 0 72 72" aria-hidden="true">
          <path d="M8,62 C5,40 12,18 32,12 C45,8 56,9 66,13" fill="none" stroke="url(#fr-silk-grad)" stroke-width="5" stroke-linecap="round" />
          <path d="M8,62 C5,40 12,18 32,12 C45,8 56,9 66,13" fill="none" stroke="var(--ribbon-stroke)" stroke-width="0.95" stroke-linecap="round" />
          <use href="#fr-bow-corner" transform="translate(22, 22) rotate(-42) scale(0.92)" />
        </svg>
        <svg class="ribbon-corner rc-bl" viewBox="0 0 72 72" aria-hidden="true">
          <path d="M8,62 C5,40 12,18 32,12 C45,8 56,9 66,13" fill="none" stroke="url(#fr-silk-grad)" stroke-width="5" stroke-linecap="round" />
          <path d="M8,62 C5,40 12,18 32,12 C45,8 56,9 66,13" fill="none" stroke="var(--ribbon-stroke)" stroke-width="0.95" stroke-linecap="round" />
          <use href="#fr-bow-corner" transform="translate(22, 22) rotate(-42) scale(0.92)" />
        </svg>
        <svg class="ribbon-corner rc-br" viewBox="0 0 72 72" aria-hidden="true">
          <path d="M8,62 C5,40 12,18 32,12 C45,8 56,9 66,13" fill="none" stroke="url(#fr-silk-grad)" stroke-width="5" stroke-linecap="round" />
          <path d="M8,62 C5,40 12,18 32,12 C45,8 56,9 66,13" fill="none" stroke="var(--ribbon-stroke)" stroke-width="0.95" stroke-linecap="round" />
          <use href="#fr-bow-corner" transform="translate(22, 22) rotate(-42) scale(0.92)" />
        </svg>
        <svg class="banner-side side-l" viewBox="0 0 18 42" aria-hidden="true">
          <use href="#fr-side-jewel" transform="translate(9, 21)" />
        </svg>
        <svg class="banner-side side-r" viewBox="0 0 18 42" aria-hidden="true">
          <use href="#fr-side-jewel" transform="translate(9, 21)" />
        </svg>`,
      avatar: `
        <svg class="avatar-filigree" viewBox="0 0 176 176" aria-hidden="true">
          <circle cx="88" cy="88" r="72" fill="none" stroke="url(#fr-silk-grad)" stroke-width="5" />
          <circle cx="88" cy="88" r="74.6" fill="none" stroke="var(--ribbon-stroke)" stroke-width="1.05" />
          <circle cx="88" cy="88" r="69.4" fill="none" stroke="var(--ribbon-stroke)" stroke-width="0.95" />
          <circle class="af-sheen" cx="88" cy="88" r="72" pathLength="100" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="15 85" opacity="0.88" />
          <path d="M155,74 C166,94 162,120 144,138 C134,148 122,154 108,158" fill="none" stroke="url(#fr-silk-grad)" stroke-width="5" stroke-linecap="round" />
          <path d="M155,74 C166,94 162,120 144,138 C134,148 122,154 108,158" fill="none" stroke="var(--ribbon-stroke)" stroke-width="0.95" stroke-linecap="round" />
          <circle class="af-sparkle" cx="114" cy="21" r="3.1" fill="var(--ribbon-pearl)" stroke="var(--ribbon-stroke)" stroke-width="0.95" />
          <circle class="af-sparkle af-d1" cx="152" cy="70" r="2.9" fill="var(--ribbon-pearl)" stroke="var(--ribbon-stroke)" stroke-width="0.95" />
          <circle class="af-sparkle af-d2" cx="115" cy="154" r="2.5" fill="var(--ribbon-pearl)" stroke="var(--ribbon-stroke)" stroke-width="0.9" />
          <g transform="translate(41, 144) rotate(26) scale(1.06)"><use href="#fr-bow-corner" class="af-sway" /></g>
        </svg>`,
      handle: `
        <svg class="mini-bow mini-bow-l" viewBox="0 0 36 32" aria-hidden="true">
          <use href="#fr-bow-corner" transform="translate(18, 15) rotate(-18) scale(0.56)" />
        </svg>
        <svg class="mini-bow mini-bow-r" viewBox="0 0 36 32" aria-hidden="true">
          <use href="#fr-bow-corner" transform="translate(18, 15) rotate(18) scale(0.56)" />
        </svg>`
    },

    // 4. Hoa 5 cánh tối giản (viền kép mảnh, hoa trên/dưới + 4 hoa vòng tròn avatar)
    floral: {
      defs: `
        <g id="ff-blossom">
          <g fill="var(--ribbon-light)" stroke="var(--ribbon-stroke)" stroke-width="0.65" stroke-linejoin="round">
            <path d="M0,-2.2 C-2.4,-4.4 -4.6,-8.6 -2.2,-10.6 C-0.8,-11.7 0,-9.8 0,-9.8 C0,-9.8 0.8,-11.7 2.2,-10.6 C4.6,-8.6 2.4,-4.4 0,-2.2 Z" />
            <path d="M0,-2.2 C-2.4,-4.4 -4.6,-8.6 -2.2,-10.6 C-0.8,-11.7 0,-9.8 0,-9.8 C0,-9.8 0.8,-11.7 2.2,-10.6 C4.6,-8.6 2.4,-4.4 0,-2.2 Z" transform="rotate(72)" />
            <path d="M0,-2.2 C-2.4,-4.4 -4.6,-8.6 -2.2,-10.6 C-0.8,-11.7 0,-9.8 0,-9.8 C0,-9.8 0.8,-11.7 2.2,-10.6 C4.6,-8.6 2.4,-4.4 0,-2.2 Z" transform="rotate(144)" />
            <path d="M0,-2.2 C-2.4,-4.4 -4.6,-8.6 -2.2,-10.6 C-0.8,-11.7 0,-9.8 0,-9.8 C0,-9.8 0.8,-11.7 2.2,-10.6 C4.6,-8.6 2.4,-4.4 0,-2.2 Z" transform="rotate(216)" />
            <path d="M0,-2.2 C-2.4,-4.4 -4.6,-8.6 -2.2,-10.6 C-0.8,-11.7 0,-9.8 0,-9.8 C0,-9.8 0.8,-11.7 2.2,-10.6 C4.6,-8.6 2.4,-4.4 0,-2.2 Z" transform="rotate(288)" />
          </g>
          <circle cx="0" cy="0" r="2.2" fill="var(--ribbon-jewel)" stroke="var(--ribbon-stroke)" stroke-width="0.6" />
          <circle cx="0" cy="0" r="0.9" fill="#ffffff" />
        </g>`,
      banner: `
        <div class="banner-frame-ring" aria-hidden="true"></div>
        <svg class="banner-crown banner-crown-top" viewBox="0 0 180 34" aria-hidden="true">
          <path d="M18,22 C40,22 52,14 72,17 C80,18 85,15 90,15 C95,15 100,18 108,17 C128,14 140,22 162,22" fill="none" stroke="var(--ribbon-light)" stroke-width="1.35" stroke-linecap="round" />
          <path d="M52,16 C47,10 54,6 60,12 C62,14 60,17 56,17 Z" fill="var(--ribbon-light)" opacity="0.92" />
          <path d="M128,16 C133,10 126,6 120,12 C118,14 120,17 124,17 Z" fill="var(--ribbon-light)" opacity="0.92" />
          <use href="#ff-blossom" transform="translate(90, 17) scale(1.18)" />
        </svg>
        <svg class="banner-crown banner-crown-bottom" viewBox="0 0 160 32" aria-hidden="true">
          <path d="M22,14 C44,14 54,20 72,17 C78,16 82,16 88,17 C106,20 116,14 138,14" fill="none" stroke="var(--ribbon-light)" stroke-width="1.25" stroke-linecap="round" />
          <use href="#ff-blossom" transform="translate(80, 16) scale(1.02)" />
        </svg>
        <svg class="banner-corner corner-tl" viewBox="0 0 64 42" aria-hidden="true">
          <path d="M6,34 C7,16 18,9 36,9 C45,9 53,7 58,4" fill="none" stroke="var(--ribbon-light)" stroke-width="1.3" stroke-linecap="round" />
          <path d="M16,12 C11,6 18,2 23,8 C24,10 21,13 18,12 Z" fill="var(--ribbon-light)" opacity="0.9" />
          <path d="M29,8 C27,2 34,0 37,6 C37,8 33,9 29,8 Z" fill="var(--ribbon-light)" opacity="0.85" />
        </svg>
        <svg class="banner-corner corner-tr" viewBox="0 0 64 42" aria-hidden="true">
          <path d="M6,34 C7,16 18,9 36,9 C45,9 53,7 58,4" fill="none" stroke="var(--ribbon-light)" stroke-width="1.3" stroke-linecap="round" />
          <path d="M16,12 C11,6 18,2 23,8 C24,10 21,13 18,12 Z" fill="var(--ribbon-light)" opacity="0.9" />
          <path d="M29,8 C27,2 34,0 37,6 C37,8 33,9 29,8 Z" fill="var(--ribbon-light)" opacity="0.85" />
        </svg>`,
      avatar: `
        <svg class="avatar-filigree" viewBox="0 0 160 160" aria-hidden="true">
          <circle cx="80" cy="80" r="73" fill="none" stroke="var(--ribbon-light)" stroke-width="1.5" opacity="0.95" />
          <circle cx="80" cy="80" r="68.5" fill="none" stroke="var(--ribbon-light)" stroke-width="1" opacity="0.85" />
          <circle cx="80" cy="80" r="70.8" fill="none" stroke="var(--ribbon-stroke)" stroke-width="0.6" opacity="0.6" />
          <circle class="af-sheen" cx="80" cy="80" r="73" pathLength="100" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-dasharray="13 87" />
          <g class="af-spin-80">
            <use href="#ff-blossom" transform="translate(80, 9.5) scale(0.72)" />
            <use href="#ff-blossom" transform="translate(80, 150.5) scale(0.72)" />
            <use href="#ff-blossom" transform="translate(9.5, 80) scale(0.72)" />
            <use href="#ff-blossom" transform="translate(150.5, 80) scale(0.72)" />
            <circle class="af-sparkle" cx="29" cy="29" r="1.4" fill="#ffffff" />
            <circle class="af-sparkle af-d1" cx="131" cy="29" r="1.4" fill="#ffffff" />
            <circle class="af-sparkle af-d2" cx="29" cy="131" r="1.4" fill="#ffffff" />
            <circle class="af-sparkle af-d3" cx="131" cy="131" r="1.4" fill="#ffffff" />
          </g>
        </svg>`,
      handle: ""
    },

    // 5. Trơn tối giản (chỉ viền sáng mảnh, không hoa văn)
    none: {
      defs: "",
      banner: `<div class="banner-frame-ring ring-thin" aria-hidden="true"></div>`,
      avatar: `
        <svg class="avatar-filigree" viewBox="0 0 160 160" aria-hidden="true">
          <circle cx="80" cy="80" r="70" fill="none" stroke="var(--ribbon-light)" stroke-width="2" opacity="0.92" />
          <circle class="af-sheen" cx="80" cy="80" r="70" pathLength="100" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="15 85" />
        </svg>`,
      handle: ""
    },

    // 6. Cổ phong quạt xếp, hoa văn cuộn mạ ánh kim, hạt ngọc & tua rua
    fan: {
      defs: `
        <linearGradient id="fa-metal-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#ffffff" />
          <stop offset="28%" style="stop-color: var(--ribbon-light)" />
          <stop offset="72%" style="stop-color: var(--ribbon-mid)" />
          <stop offset="100%" style="stop-color: var(--ribbon-deep)" />
        </linearGradient>
        <linearGradient id="fa-fan-paper" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color: var(--ribbon-light)" />
          <stop offset="65%" style="stop-color: var(--ribbon-mid)" />
          <stop offset="100%" style="stop-color: var(--ribbon-deep)" />
        </linearGradient>
        <linearGradient id="fa-tassel-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color: var(--ribbon-jewel)" />
          <stop offset="55%" style="stop-color: var(--ribbon-deep)" />
          <stop offset="100%" style="stop-color: var(--ribbon-stroke)" />
        </linearGradient>
        <radialGradient id="fa-gem-grad" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#ffffff" />
          <stop offset="35%" style="stop-color: var(--ribbon-jewel)" />
          <stop offset="100%" style="stop-color: var(--ribbon-stroke)" />
        </radialGradient>

        <!-- Open East Asian folding fan with radial ribs & centered gem pivot -->
        <g id="fa-folding-fan">
          <path d="M-28,0 A29,29 0 0,1 28,0 L0,11 Z" fill="url(#fa-fan-paper)" stroke="var(--ribbon-stroke)" stroke-width="1.15" stroke-linejoin="round" />
          <path d="M-24.5,-1 A25.5,25.5 0 0,1 24.5,-1" fill="none" stroke="var(--ribbon-light)" stroke-width="1" opacity="0.9" />
          <g stroke="var(--ribbon-stroke)" stroke-width="0.65" opacity="0.78">
            <line x1="0" y1="10" x2="-22" y2="-8" />
            <line x1="0" y1="10" x2="-15" y2="-15.5" />
            <line x1="0" y1="10" x2="-7.5" y2="-19.5" />
            <line x1="0" y1="10" x2="0" y2="-21" />
            <line x1="0" y1="10" x2="7.5" y2="-19.5" />
            <line x1="0" y1="10" x2="15" y2="-15.5" />
            <line x1="0" y1="10" x2="22" y2="-8" />
          </g>
          <path d="M-28,0 A29,29 0 0,1 28,0" fill="none" stroke="url(#fa-metal-grad)" stroke-width="1.8" stroke-linecap="round" />
          <polygon points="0,4.5 5,10 0,15.5 -5,10" fill="url(#fa-metal-grad)" stroke="var(--ribbon-stroke)" stroke-width="0.85" />
          <circle cx="0" cy="10" r="2.7" fill="url(#fa-gem-grad)" stroke="var(--ribbon-stroke)" stroke-width="0.55" />
        </g>

        <!-- Ornate antique filigree scroll extending rightward -->
        <g id="fa-scroll-r">
          <path d="M0,0 C8,-6 18,-8 26,-3 C32,1 30,9 23,9 C18,9 16,4 20,2 C23,1 26,3 25,6"
            fill="none" stroke="var(--ribbon-stroke)" stroke-width="3.2" stroke-linecap="round" />
          <path d="M0,0 C8,-6 18,-8 26,-3 C32,1 30,9 23,9 C18,9 16,4 20,2 C23,1 26,3 25,6"
            fill="none" stroke="url(#fa-metal-grad)" stroke-width="1.8" stroke-linecap="round" />
          <path d="M26,-3 C34,-6 43,-3 48,2 C51,5 48,9 44,8"
            fill="none" stroke="var(--ribbon-stroke)" stroke-width="2.5" stroke-linecap="round" />
          <path d="M26,-3 C34,-6 43,-3 48,2 C51,5 48,9 44,8"
            fill="none" stroke="url(#fa-metal-grad)" stroke-width="1.35" stroke-linecap="round" />
          <circle cx="14" cy="-3" r="1.4" fill="var(--ribbon-pearl)" stroke="var(--ribbon-stroke)" stroke-width="0.5" />
        </g>

        <!-- Hanging silk tassel with bead chain (origin at top tie point 0,0) -->
        <g id="fa-tassel">
          <line x1="0" y1="0" x2="0" y2="11" stroke="var(--ribbon-stroke)" stroke-width="1.35" />
          <line x1="0" y1="0" x2="0" y2="11" stroke="var(--ribbon-light)" stroke-width="0.7" />
          <circle cx="0" cy="4.5" r="1.7" fill="url(#fa-metal-grad)" stroke="var(--ribbon-stroke)" stroke-width="0.55" />
          <circle cx="0" cy="9.5" r="2.2" fill="url(#fa-gem-grad)" stroke="var(--ribbon-stroke)" stroke-width="0.6" />
          <path d="M-2.2,12 L2.2,12 L4.4,32 C2.2,33.4 0.8,33.6 0,33.6 C-0.8,33.6 -2.2,33.4 -4.4,32 Z"
            fill="url(#fa-tassel-grad)" stroke="var(--ribbon-stroke)" stroke-width="0.7" stroke-linejoin="round" />
          <line x1="-1.3" y1="14" x2="-2.2" y2="31.5" stroke="var(--ribbon-light)" stroke-width="0.55" opacity="0.7" />
          <line x1="0" y1="14" x2="0" y2="32.5" stroke="var(--ribbon-light)" stroke-width="0.6" opacity="0.85" />
          <line x1="1.3" y1="14" x2="2.2" y2="31.5" stroke="var(--ribbon-light)" stroke-width="0.55" opacity="0.7" />
          <rect x="-2.6" y="11" width="5.2" height="2.4" rx="1" fill="url(#fa-metal-grad)" stroke="var(--ribbon-stroke)" stroke-width="0.55" />
        </g>

        <!-- Baroque bottom corner scroll bracket -->
        <g id="fa-corner-scroll">
          <path d="M6,58 C6,42 10,24 22,15 C34,7 50,7 66,7" fill="none" stroke="var(--ribbon-stroke)" stroke-width="3.6" stroke-linecap="round" />
          <path d="M6,58 C6,42 10,24 22,15 C34,7 50,7 66,7" fill="none" stroke="url(#fa-metal-grad)" stroke-width="2" stroke-linecap="round" />
          <path d="M12,48 C18,46 25,40 24,32 C23,26 16,24 14,29 C12,33 16,37 19,35" fill="none" stroke="var(--ribbon-stroke)" stroke-width="2.8" stroke-linecap="round" />
          <path d="M12,48 C18,46 25,40 24,32 C23,26 16,24 14,29 C12,33 16,37 19,35" fill="none" stroke="url(#fa-metal-grad)" stroke-width="1.5" stroke-linecap="round" />
          <path d="M48,11 C46,18 40,24 32,23 C27,22 25,16 30,14 C33,13 37,16 35,19" fill="none" stroke="var(--ribbon-stroke)" stroke-width="2.6" stroke-linecap="round" />
          <path d="M48,11 C46,18 40,24 32,23 C27,22 25,16 30,14 C33,13 37,16 35,19" fill="none" stroke="url(#fa-metal-grad)" stroke-width="1.4" stroke-linecap="round" />
          <circle cx="19" cy="19" r="3.4" fill="url(#fa-gem-grad)" stroke="var(--ribbon-stroke)" stroke-width="0.7" />
          <circle cx="38" cy="11" r="1.4" fill="var(--ribbon-pearl)" stroke="var(--ribbon-stroke)" stroke-width="0.45" />
          <circle cx="11" cy="39" r="1.4" fill="var(--ribbon-pearl)" stroke="var(--ribbon-stroke)" stroke-width="0.45" />
        </g>`,
      banner: `
        <div class="banner-frame-ring ring-fan" aria-hidden="true"></div>
        <!-- Top-center open folding fan + symmetrical scroll filigree -->
        <svg class="fan-crown-top" viewBox="0 0 230 56" aria-hidden="true">
          <use href="#fa-scroll-r" transform="translate(88, 30) scale(-1.15, 1.15)" />
          <use href="#fa-scroll-r" transform="translate(142, 30) scale(1.15, 1.15)" />
          <use href="#fa-folding-fan" transform="translate(115, 29) scale(1.18)" />
        </svg>
        <!-- Bottom-center jewel & filigree stud -->
        <svg class="fan-crown-bottom" viewBox="0 0 150 30" aria-hidden="true">
          <use href="#fa-scroll-r" transform="translate(69, 15) scale(-0.92, -0.92)" />
          <use href="#fa-scroll-r" transform="translate(81, 15) scale(0.92, -0.92)" />
          <polygon points="75,7 81.5,14 75,21 68.5,14" fill="url(#fa-metal-grad)" stroke="var(--ribbon-stroke)" stroke-width="0.9" />
          <circle cx="75" cy="14" r="3.3" fill="url(#fa-gem-grad)" stroke="var(--ribbon-stroke)" stroke-width="0.6" />
        </svg>
        <!-- Top-left corner filigree + layered hanging tassels -->
        <svg class="fan-corner-top fct-l" viewBox="0 0 88 128" aria-hidden="true">
          <use href="#fa-corner-scroll" transform="translate(4, 4) scale(0.95)" />
          <g transform="translate(16, 40) rotate(2)"><use href="#fa-tassel" class="fa-tassel-sway" /></g>
          <g transform="translate(27, 26) rotate(-4) scale(0.86)"><use href="#fa-tassel" class="fa-tassel-sway af-d1" /></g>
          <g transform="translate(38, 18) rotate(-8) scale(0.76)"><use href="#fa-tassel" class="fa-tassel-sway af-d2" /></g>
        </svg>
        <!-- Top-right corner filigree + layered hanging tassels -->
        <svg class="fan-corner-top fct-r" viewBox="0 0 88 128" aria-hidden="true">
          <use href="#fa-corner-scroll" transform="translate(4, 4) scale(0.95)" />
          <g transform="translate(16, 40) rotate(2)"><use href="#fa-tassel" class="fa-tassel-sway af-d1" /></g>
          <g transform="translate(27, 26) rotate(-4) scale(0.86)"><use href="#fa-tassel" class="fa-tassel-sway af-d2" /></g>
          <g transform="translate(38, 18) rotate(-8) scale(0.76)"><use href="#fa-tassel" class="fa-tassel-sway" /></g>
        </svg>
        <!-- Bottom-left & bottom-right baroque corner scrolls -->
        <svg class="fan-corner-bot fcb-l" viewBox="0 0 74 74" aria-hidden="true">
          <use href="#fa-corner-scroll" transform="translate(4, 4)" />
        </svg>
        <svg class="fan-corner-bot fcb-r" viewBox="0 0 74 74" aria-hidden="true">
          <use href="#fa-corner-scroll" transform="translate(4, 4)" />
        </svg>`,
      avatar: `
        <svg class="avatar-filigree fan-avatar-svg" viewBox="0 0 176 176" aria-hidden="true">
          <!-- Double beveled antique metallic ring -->
          <circle cx="88" cy="88" r="74.5" fill="none" stroke="var(--ribbon-stroke)" stroke-width="1.35" />
          <circle cx="88" cy="88" r="72" fill="none" stroke="url(#fa-metal-grad)" stroke-width="4.2" />
          <circle cx="88" cy="88" r="69.5" fill="none" stroke="var(--ribbon-stroke)" stroke-width="1" />
          <circle cx="88" cy="88" r="67" fill="none" stroke="var(--ribbon-light)" stroke-width="0.9" opacity="0.82" />
          <circle class="af-sheen" cx="88" cy="88" r="72" pathLength="100" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="14 86" opacity="0.9" />
          <!-- Side filigree bead studs (3h & 9h) -->
          <polygon points="15.5,83.5 19.5,88 15.5,92.5 11.5,88" fill="url(#fa-metal-grad)" stroke="var(--ribbon-stroke)" stroke-width="0.7" />
          <circle class="af-sparkle" cx="15.5" cy="88" r="1.8" fill="url(#fa-gem-grad)" />
          <polygon points="160.5,83.5 164.5,88 160.5,92.5 156.5,88" fill="url(#fa-metal-grad)" stroke="var(--ribbon-stroke)" stroke-width="0.7" />
          <circle class="af-sparkle af-d2" cx="160.5" cy="88" r="1.8" fill="url(#fa-gem-grad)" />
          <!-- 12 o'clock miniature folding fan crest + flanking curls -->
          <use href="#fa-scroll-r" transform="translate(72, 16) scale(-0.7, 0.7)" />
          <use href="#fa-scroll-r" transform="translate(104, 16) scale(0.7, 0.7)" />
          <use href="#fa-folding-fan" transform="translate(88, 12) scale(0.84)" />
          <!-- 6 o'clock filigree curls + gem + gently swaying hanging tassel -->
          <use href="#fa-scroll-r" transform="translate(82, 160) scale(-0.76, -0.76)" />
          <use href="#fa-scroll-r" transform="translate(94, 160) scale(0.76, -0.76)" />
          <g transform="translate(88, 165) scale(0.95)"><use href="#fa-tassel" class="fa-tassel-sway" /></g>
          <polygon points="88,154 94,160.5 88,167 82,160.5" fill="url(#fa-metal-grad)" stroke="var(--ribbon-stroke)" stroke-width="0.85" />
          <circle class="af-sparkle af-d1" cx="88" cy="160.5" r="3.2" fill="url(#fa-gem-grad)" stroke="var(--ribbon-stroke)" stroke-width="0.55" />
        </svg>`,
      handle: `
        <svg class="fan-handle-stud fhs-top" viewBox="0 0 26 14" aria-hidden="true">
          <polygon points="13,2 18,7 13,12 8,7" fill="url(#fa-metal-grad)" stroke="var(--ribbon-stroke)" stroke-width="0.75" />
          <circle cx="13" cy="7" r="2" fill="url(#fa-gem-grad)" />
        </svg>
        <svg class="fan-handle-stud fhs-bot" viewBox="0 0 26 14" aria-hidden="true">
          <polygon points="13,2 18,7 13,12 8,7" fill="url(#fa-metal-grad)" stroke="var(--ribbon-stroke)" stroke-width="0.75" />
          <circle cx="13" cy="7" r="2" fill="url(#fa-gem-grad)" />
        </svg>
        <svg class="fan-handle-tassel fht-l" viewBox="0 0 18 38" aria-hidden="true">
          <g transform="translate(9, 2) scale(0.75)"><use href="#fa-tassel" class="fa-tassel-sway" /></g>
        </svg>
        <svg class="fan-handle-tassel fht-r" viewBox="0 0 18 38" aria-hidden="true">
          <g transform="translate(9, 2) scale(0.75)"><use href="#fa-tassel" class="fa-tassel-sway af-d2" /></g>
        </svg>`
    }
  };

  function applyFrameStyle(name) {
    const key = FRAMES[name] ? name : "moon";
    const preset = FRAMES[key];

    const defsEl = document.getElementById("frame-defs");
    const bannerEl = document.getElementById("banner-ornaments");
    const avatarEl = document.getElementById("avatar-ornaments");
    const handleEl = document.getElementById("handle-ornaments");

    if (defsEl) defsEl.innerHTML = preset.defs;
    if (bannerEl) bannerEl.innerHTML = preset.banner;
    if (avatarEl) avatarEl.innerHTML = preset.avatar;
    if (handleEl) handleEl.innerHTML = preset.handle;

    document.documentElement.dataset.frameStyle = key;
    const animOn = window.PROFILE_CONFIG?.avatarFrameAnim !== false;
    document.documentElement.dataset.avatarAnim = animOn ? "on" : "off";
    return key;
  }

  window.FrameStyles = {
    list: Object.keys(FRAMES),
    apply: applyFrameStyle
  };

  function init() {
    const queryFrame = new URLSearchParams(window.location.search).get("frame");
    const configured = window.PROFILE_CONFIG?.frameStyle || "moon";
    applyFrameStyle(queryFrame || configured);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
