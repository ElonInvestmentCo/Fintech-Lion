export function PayvoraCard() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem", background: "#0a0a0f" }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1.5rem" }}>
        <CardFront />
        <p style={{ color: "#475569", fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase" }}>
          PayVora Elite &middot; Premium Credit Card
        </p>
      </div>
    </div>
  );
}

function CardFront() {
  return (
    <div style={{ width: "680px", height: "428px", borderRadius: "20px", position: "relative", overflow: "hidden", boxShadow: "0 40px 100px rgba(0,0,0,0.9), 0 0 0 1px rgba(255,255,255,0.07), inset 0 1px 0 rgba(255,255,255,0.1)", fontFamily: "'Segoe UI', system-ui, sans-serif", userSelect: "none" }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(125deg, #0d0d1a 0%, #171730 55%, #0c0c18 100%)" }} />
      <PolygonBackground />
      <LionArtwork />
      <div style={{ position: "absolute", left: 0, top: 0, width: "400px", height: "428px", background: "radial-gradient(ellipse at 38% 52%, rgba(100,5,5,0.14) 0%, transparent 58%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", inset: 0, padding: "28px 36px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <div style={{ textAlign: "right" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "9px", justifyContent: "flex-end", marginBottom: "5px" }}>
              <HexLogo size={26} />
              <span style={{ fontSize: "20px", fontWeight: "800", letterSpacing: "0.14em", color: "#fff", lineHeight: 1 }}>PAYVORA</span>
            </div>
            <div style={{ fontSize: "10px", letterSpacing: "0.24em", color: "rgba(255,255,255,0.42)", textTransform: "uppercase" }}>ELITE RESERVE</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "18px", paddingLeft: "2px" }}>
          <Chip />
          <NFCWaves />
        </div>
        <div>
          <div style={{ fontSize: "18px", letterSpacing: "0.2em", color: "rgba(255,255,255,0.85)", fontFamily: "'Courier New', monospace", fontWeight: "500", marginBottom: "18px" }}>4892 •••• •••• 7741</div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
            <div>
              <div style={{ fontSize: "8px", letterSpacing: "0.2em", color: "rgba(255,255,255,0.32)", textTransform: "uppercase", marginBottom: "3px" }}>Card Holder</div>
              <div style={{ fontSize: "12px", letterSpacing: "0.1em", color: "rgba(255,255,255,0.82)", fontWeight: "600", textTransform: "uppercase" }}>ALEXANDER CHEN</div>
            </div>
            <div>
              <div style={{ fontSize: "8px", letterSpacing: "0.2em", color: "rgba(255,255,255,0.32)", textTransform: "uppercase", marginBottom: "3px" }}>Valid Thru</div>
              <div style={{ fontSize: "12px", letterSpacing: "0.12em", color: "rgba(255,255,255,0.82)", fontWeight: "600" }}>09/29</div>
            </div>
            <MCLogo />
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "1px", background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.16) 30%, rgba(255,255,255,0.05) 100%)" }} />
    </div>
  );
}

/* ─── Right polygon panel ─── */
function PolygonBackground() {
  return (
    <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} viewBox="0 0 680 428" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="bgR" cx="72%" cy="42%" r="52%">
          <stop offset="0%" stopColor="#1c1c36" /><stop offset="100%" stopColor="#070710" />
        </radialGradient>
      </defs>
      <rect x="310" y="0" width="370" height="428" fill="url(#bgR)" />
      <polygon points="310,0 500,0 460,68 360,50" fill="#181832" />
      <polygon points="500,0 680,0 680,78 524,58" fill="#121222" />
      <polygon points="460,68 524,58 542,148 432,128" fill="#161630" />
      <polygon points="360,50 460,68 432,128 328,115" fill="#1c1c36" />
      <polygon points="524,58 680,78 655,168 542,148" fill="#10101e" />
      <polygon points="432,128 542,148 514,234 390,215" fill="#141428" />
      <polygon points="328,115 432,128 390,215 305,205" fill="#1a1a30" />
      <polygon points="542,148 655,168 628,258 514,238" fill="#0e0e1c" />
      <polygon points="655,168 680,78 680,288 628,258" fill="#0c0c18" />
      <polygon points="390,215 514,238 488,322 368,315" fill="#161626" />
      <polygon points="305,205 390,215 368,315 292,318" fill="#1c1c30" />
      <polygon points="514,238 628,258 602,348 488,338" fill="#0a0a16" />
      <polygon points="602,348 628,258 680,288 680,378" fill="#0c0c1a" />
      <polygon points="368,315 488,338 466,428 352,428" fill="#131326" />
      <polygon points="292,318 368,315 352,428 276,428" fill="#181830" />
      <polygon points="488,338 602,348 580,428 466,428" fill="#0b0b18" />
      <polygon points="602,348 680,378 680,428 580,428" fill="#0e0e1e" />
      <g stroke="rgba(255,255,255,0.024)" strokeWidth="0.8" fill="none">
        <polyline points="360,50 432,128 390,215 368,315 352,428" />
        <polyline points="460,68 542,148 514,238 488,338 466,428" />
        <polyline points="524,58 655,168 628,258 602,348 580,428" />
      </g>
    </svg>
  );
}

/*
 * LION ARTWORK
 *
 * Strategy: silhouette-first approach.
 * - Mane: smooth dark path (reads clearly as mane)
 * - Face facets: 12 LARGE bold polygons (not many small ones)
 * - Eyes, nose, muzzle: clean shapes overlaid
 *
 * Face = roughly 8-sided polygon, ≈215px wide, ≈270px tall
 * Center: (175, 210)
 * Face corners:
 *   TL=(115,80)  TC=(175,65)  TR=(232,80)
 *   L=(58,205)               R=(292,205)
 *   BL=(80,308)  BC=(175,350) BR=(270,308)
 */
function LionArtwork() {
  // Key face polygon vertices
  const F = {
    TL: [115, 80], TC: [175, 65], TR: [232, 80],
    ML: [58, 205], MR: [292, 205],
    BL: [80, 318], BC: [175, 352], BR: [270, 318],
    // Mid-horizontal reference points
    BRL: [78, 128], BRR: [272, 128], // brow level
    EL: [88, 165], ER: [262, 165],   // eye level outer
    CL: [65, 248], CR: [285, 248],   // cheek / muzzle level
  };

  // Face facets — 12 large, clearly distinct tonal panels
  // Colors shift: lit surfaces brighter, shadowed surfaces darker
  const facets: [string, string][] = [
    // Forehead — top 3 panels (skull catching top-light)
    [`${F.TL} ${F.TC} ${F.TR} ${F.BRR} ${F.BRL}`, "#d03028"],          // forehead main
    [`${F.TL} ${F.BRL} ${F.EL}`, "#be2420"],                            // left forehead shadow
    [`${F.TR} ${F.BRR} ${F.ER}`, "#bc2220"],                            // right forehead shadow
    // Brow ridges — horizontal shadow band
    [`${F.BRL} ${F.BRR} ${F.ER} ${[175,148]} ${F.EL}`, "#5a0a08"],     // brow shadow strip
    // Cheek planes (mid-face — brightest lit area)
    [`${F.EL} ${[175,148]} ${[175,205]} ${[100,215]} ${F.ML}`, "#c82828"],  // left upper cheek
    [`${[175,148]} ${F.ER} ${F.MR} ${[250,215]} ${[175,205]}`, "#c02828"],  // right upper cheek
    // Lower cheek / muzzle shelf
    [`${F.ML} ${[100,215]} ${F.CL} ${F.BL}`, "#b82020"],               // left lower cheek
    [`${F.MR} ${[250,215]} ${F.CR} ${F.BR}`, "#b01e1e"],               // right lower cheek
    // Nose bridge (central dark shadow)
    [`${[155,148]} ${[195,148]} ${[200,205]} ${[150,205]}`, "#5a0808"],  // nose bridge shadow
    // Chin / lower jaw panels
    [`${F.BL} ${F.CL} ${[120,308]} ${F.BC}`, "#aa1e1e"],               // lower left
    [`${F.BC} ${[240,308]} ${F.CR} ${F.BR}`, "#a01c1c"],               // lower right
    [`${F.BL} ${F.BC} ${F.BR}`, "#982020"],                            // chin center
  ];

  return (
    <svg
      style={{ position: "absolute", left: "-5px", top: "0", width: "390px", height: "428px" }}
      viewBox="0 0 385 428"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <clipPath id="cardBound"><rect x="-5" y="0" width="395" height="428" /></clipPath>
        {/* Clip face facets & details to the face polygon */}
        <clipPath id="faceShape">
          <polygon points={`${F.TL} ${F.TC} ${F.TR} ${F.BRR} ${F.MR} ${F.CR} ${F.BR} ${F.BC} ${F.BL} ${F.CL} ${F.ML} ${F.BRL}`} />
        </clipPath>
      </defs>

      <g clipPath="url(#cardBound)">

        {/* ═══ MANE — organic dark crimson path ═══ */}
        {/* Fills behind ears and face, bleeds to card edges */}
        <path
          d={`
            M 0,0
            L 112,0 L 115,28 L 132,52 L 115,80
            L ${F.BRL}
            L ${F.EL} L ${F.ML} L ${F.CL} L ${F.BL} L ${F.BC} L ${F.BR} L ${F.CR} L ${F.MR}
            L ${F.ER} L ${F.BRR} L ${F.TR}
            L 250,40 L 240,0 L 385,0 L 385,428
            L 0,428
            Z
          `}
          fill="#350000"
        />

        {/* Mane polygon texture (tonal variation within mane) */}
        <g clipPath="url(#cardBound)">
          {/* Left column */}
          <polygon points="0,0 55,0 48,70 0,55" fill="#2e0000" />
          <polygon points="0,55 48,70 42,145 0,130" fill="#340000" />
          <polygon points="0,130 42,145 38,222 0,208" fill="#2c0000" />
          <polygon points="0,208 38,222 35,302 0,288" fill="#320000" />
          <polygon points="0,288 35,302 42,378 0,365" fill="#2a0000" />
          <polygon points="0,365 42,378 48,428 0,428" fill="#260000" />
          {/* Top arch */}
          <polygon points="55,0 112,0 112,28 48,70" fill="#3a0000" />
          <polygon points="112,0 240,0 238,30 112,28" fill="#420000" />
          <polygon points="238,30 240,0 385,0 310,55" fill="#360000" />
          {/* Right mane side */}
          <polygon points="310,55 385,0 385,110 345,100" fill="#280000" />
          <polygon points="345,100 385,110 385,210 355,195" fill="#2c0000" />
          <polygon points="355,195 385,210 385,310 362,295" fill="#280000" />
          <polygon points="362,295 385,310 385,428 350,390" fill="#240000" />
          <polygon points="350,390 385,428 300,428 308,375" fill="#2a0000" />
          {/* Bottom mane */}
          <polygon points="48,428 42,378 90,368 95,428" fill="#300000" />
          <polygon points="95,428 90,368 140,372 142,428" fill="#380000" />
          <polygon points="142,428 140,372 185,378 185,428" fill="#3c0000" />
          <polygon points="185,428 185,378 230,372 228,428" fill="#380000" />
          <polygon points="228,428 230,372 275,365 275,428" fill="#320000" />
          <polygon points="275,428 275,365 308,375 300,428" fill="#2c0000" />
          {/* Mane facet lines */}
          <g stroke="rgba(0,0,0,0.2)" strokeWidth="0.7" fill="none">
            <polyline points="48,70 42,145 38,222 35,302 42,378" />
            <polyline points="112,28 115,80 88,165 65,248 80,318 95,368" />
            <line x1="0,0" x2="112" y1="0" y2="28" />
            <line x1="48" y1="70" x2="0" y2="130" />
          </g>
        </g>

        {/* ═══ EARS ═══ */}
        {/* Left ear — rounded triangle, sits between mane and skull top */}
        <polygon points="80,55  112,0  138,52" fill="#2e0000" />
        <polygon points="92,40  112,8  130,42" fill="#440000" />
        <polygon points="98,30  112,12  122,32" fill="#5e0000" />
        {/* Ear inner (lighter cup) */}
        <polygon points="103,26 112,16 118,28" fill="#820000" />

        {/* Right ear */}
        <polygon points="235,52 238,0  270,0  272,48" fill="#2a0000" />
        <polygon points="238,40 240,10 262,10 258,40" fill="#400000" />
        <polygon points="240,30 243,16 255,16 252,32" fill="#5a0000" />
        {/* Ear inner */}
        <polygon points="243,26 246,18 252,19 248,28" fill="#7e0000" />

        {/* ═══ FACE FACETS — large bold panels ═══ */}
        {facets.map(([pts, fill], i) => (
          <polygon key={i} points={pts} fill={fill} />
        ))}

        {/* ═══ FACE DETAILS (overlaid on facets) ═══ */}

        {/* Brow ridge — hard shadow above eyes */}
        <polygon points="88,152 175,143 262,152 262,162 175,155 88,162" fill="#200000" opacity="0.6" />

        {/* LEFT EYE */}
        {/* Socket shadow */}
        <ellipse cx="128" cy="175" rx="40" ry="22" fill="#280202" />
        {/* Eyeball */}
        <ellipse cx="128" cy="174" rx="34" ry="18" fill="#700a0a" />
        {/* Iris */}
        <ellipse cx="128" cy="173" rx="25" ry="14" fill="#e01818" />
        {/* Pupil — cat slit */}
        <ellipse cx="128" cy="173" rx="7" ry="14" fill="#040000" />
        {/* Inner iris ring */}
        <ellipse cx="128" cy="173" rx="17" ry="10" fill="none" stroke="rgba(255,70,50,0.35)" strokeWidth="1.2" />
        {/* Specular */}
        <ellipse cx="117" cy="167" rx="6" ry="4" fill="rgba(255,90,70,0.6)" />
        <ellipse cx="114" cy="164" rx="3" ry="2" fill="rgba(255,220,210,0.92)" />
        {/* Eyelids */}
        <path d="M 90,165 Q 128,153 166,165" fill="none" stroke="#150000" strokeWidth="3" strokeLinecap="round" />
        <path d="M 93,182 Q 128,190 163,182" fill="none" stroke="#150000" strokeWidth="2" strokeLinecap="round" />

        {/* RIGHT EYE */}
        <ellipse cx="222" cy="178" rx="38" ry="21" fill="#280202" />
        <ellipse cx="222" cy="177" rx="32" ry="17" fill="#700a0a" />
        <ellipse cx="222" cy="176" rx="23" ry="13" fill="#e01818" />
        <ellipse cx="222" cy="176" rx="6.5" ry="13" fill="#040000" />
        <ellipse cx="222" cy="176" rx="15" ry="9" fill="none" stroke="rgba(255,70,50,0.35)" strokeWidth="1.2" />
        <ellipse cx="212" cy="170" rx="5.5" ry="3.5" fill="rgba(255,90,70,0.6)" />
        <ellipse cx="209" cy="167" rx="2.8" ry="1.8" fill="rgba(255,220,210,0.92)" />
        <path d="M 185,168 Q 222,157 259,168" fill="none" stroke="#150000" strokeWidth="3" strokeLinecap="round" />
        <path d="M 187,185 Q 222,193 257,185" fill="none" stroke="#150000" strokeWidth="2" strokeLinecap="round" />

        {/* NOSE */}
        {/* Wide flat lion nose */}
        {/* Left nostril wing */}
        <path d="M 95,222 C 95,212 108,208 120,212 C 132,215 140,225 138,235 C 135,243 122,248 110,242 C 98,238 94,232 95,222 Z" fill="#700c0c" />
        {/* Right nostril wing */}
        <path d="M 255,222 C 255,212 242,208 230,212 C 218,215 210,225 212,235 C 215,243 228,248 240,242 C 252,238 256,232 255,222 Z" fill="#700c0c" />
        {/* Nose bridge center */}
        <path d="M 148,208 C 158,202 175,200 202,208 C 212,215 215,225 210,232 L 200,238 L 175,240 L 150,238 L 140,232 C 135,225 138,215 148,208 Z" fill="#800e0e" />
        {/* Bridge highlight */}
        <path d="M 158,205 Q 175,200 192,205 Q 182,215 175,217 Q 168,215 158,205 Z" fill="#c82828" />
        {/* Left nostril hole */}
        <ellipse cx="112" cy="232" rx="11" ry="8" fill="#0a0000" />
        {/* Right nostril hole */}
        <ellipse cx="238" cy="232" rx="11" ry="8" fill="#0a0000" />

        {/* MUZZLE PADS — very wide puffy lion cheeks */}
        {/* Left pad */}
        <path d="M 62,248 C 58,230 65,215 80,215 C 95,215 105,225 112,240 C 120,258 118,278 112,290 C 105,302 90,308 75,302 C 60,295 58,268 62,248 Z" fill="#c03030" />
        {/* Left pad tonal facets */}
        <polygon points="62,248 80,215 105,225 100,260 68,268" fill="#cc3838" />
        <polygon points="100,260 105,225 115,245 112,280" fill="#b82828" />
        <polygon points="68,268 100,260 112,280 90,308 62,290" fill="#be2c2c" />
        {/* Right pad */}
        <path d="M 288,248 C 292,230 285,215 270,215 C 255,215 245,225 238,240 C 230,258 232,278 238,290 C 245,302 260,308 275,302 C 290,295 292,268 288,248 Z" fill="#c03030" />
        {/* Right pad tonal facets */}
        <polygon points="288,248 270,215 245,225 250,260 282,268" fill="#cc3838" />
        <polygon points="250,260 245,225 235,245 238,280" fill="#b82828" />
        <polygon points="282,268 250,260 238,280 260,308 288,290" fill="#be2c2c" />

        {/* PHILTRUM & MOUTH */}
        {/* Upper lip / philtrum */}
        <path d="M 150,248 L 158,238 L 175,242 L 192,238 L 200,248 L 192,260 L 175,264 L 158,260 Z" fill="#700c0c" />
        {/* Philtrum groove */}
        <line x1="175" y1="240" x2="175" y2="258" stroke="#3a0000" strokeWidth="2.5" />
        {/* Lower lip */}
        <path d="M 155,262 C 162,255 175,258 188,255 C 202,252 210,258 218,265 C 212,280 200,290 175,292 C 150,290 138,278 132,265 C 138,258 148,268 155,262 Z" fill="#5e0808" />
        {/* Mouth corner left */}
        <path d="M 112,285 C 118,278 132,272 148,270 L 152,278 C 138,282 126,288 112,285 Z" fill="#8a1010" />
        {/* Mouth corner right */}
        <path d="M 238,285 C 232,278 218,272 202,270 L 198,278 C 212,282 224,288 238,285 Z" fill="#8a1010" />

        {/* CHIN */}
        <polygon points="132,272 218,272 230,310 175,325 120,310" fill="#9a1818" />
        <polygon points="120,310 175,325 230,310 222,342 175,352 128,342" fill="#8a1414" />

        {/* NECK / THROAT */}
        <polygon points="80,318 120,310 128,342 95,358 65,342" fill="#821010" />
        <polygon points="128,342 175,352 222,342 215,372 175,378 135,372" fill="#9a1c1c" />
        <polygon points="65,342 95,358 88,390 55,375" fill="#6a0e0e" />
        <polygon points="215,372 270,358 282,385 240,395 175,398 110,395 68,385 88,390 135,372" fill="#8a1818" />

        {/* FACET LINES OVER FACE */}
        <g stroke="rgba(0,0,0,0.18)" strokeWidth="0.8" fill="none">
          {/* Structural grid lines */}
          <line x1="115" y1="80" x2="88" y2="165" />
          <line x1="232" y1="80" x2="262" y2="165" />
          <line x1="115" y1="80" x2="292" y2="128" />
          <line x1="115" y1="80" x2="58" y2="205" />
          <line x1="232" y1="80" x2="58" y2="205" />
          <line x1="88" y1="128" x2="292" y2="128" />
          <line x1="88" y1="165" x2="262" y2="165" />
          <line x1="58" y1="205" x2="292" y2="205" />
          <line x1="65" y1="248" x2="285" y2="248" />
          <line x1="80" y1="318" x2="270" y2="318" />
          {/* Diagonal cross-connections */}
          <line x1="115" y1="80" x2="58" y2="128" />
          <line x1="175" y1="65" x2="58" y2="205" />
          <line x1="175" y1="65" x2="292" y2="205" />
          <line x1="88" y1="128" x2="292" y2="205" />
          <line x1="58" y1="128" x2="272" y2="128" />
          <line x1="88" y1="165" x2="58" y2="248" />
          <line x1="262" y1="165" x2="285" y2="248" />
          <line x1="58" y1="205" x2="270" y2="318" />
          <line x1="292" y1="205" x2="80" y2="318" />
          <line x1="65" y1="248" x2="175" y2="352" />
          <line x1="285" y1="248" x2="175" y2="352" />
          {/* Nose bridge vertical */}
          <line x1="175" y1="143" x2="175" y2="205" />
        </g>

      </g>
    </svg>
  );
}

function HexLogo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="hg" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse"><stop offset="0%" stopColor="#e03020" /><stop offset="100%" stopColor="#8b0000" /></linearGradient></defs>
      <polygon points="14,1 26,8 26,22 14,27 2,20 2,8" fill="url(#hg)" />
      <polygon points="14,5 22,10 22,20 14,23 6,18 6,10" fill="rgba(0,0,0,0.28)" />
      <text x="14" y="19" textAnchor="middle" fill="white" fontSize="11" fontWeight="800" fontFamily="system-ui">P</text>
    </svg>
  );
}

function Chip() {
  return (
    <svg width="56" height="42" viewBox="0 0 56 42" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="cg" x1="0" y1="0" x2="56" y2="42" gradientUnits="userSpaceOnUse"><stop offset="0%" stopColor="#e8c050" /><stop offset="35%" stopColor="#f5d468" /><stop offset="65%" stopColor="#c8980a" /><stop offset="100%" stopColor="#a07820" /></linearGradient></defs>
      <rect width="56" height="42" rx="6" fill="url(#cg)" />
      <rect x="0" y="13" width="13" height="3" rx="1" fill="rgba(0,0,0,0.18)" />
      <rect x="43" y="13" width="13" height="3" rx="1" fill="rgba(0,0,0,0.18)" />
      <rect x="0" y="26" width="13" height="3" rx="1" fill="rgba(0,0,0,0.18)" />
      <rect x="43" y="26" width="13" height="3" rx="1" fill="rgba(0,0,0,0.18)" />
      <rect x="19" y="0" width="3" height="13" rx="1" fill="rgba(0,0,0,0.18)" />
      <rect x="34" y="0" width="3" height="13" rx="1" fill="rgba(0,0,0,0.18)" />
      <rect x="19" y="29" width="3" height="13" rx="1" fill="rgba(0,0,0,0.18)" />
      <rect x="34" y="29" width="3" height="13" rx="1" fill="rgba(0,0,0,0.18)" />
      <rect x="13" y="13" width="30" height="16" rx="3" fill="#d4a83a" />
      <rect x="15" y="15" width="26" height="12" rx="2" fill="rgba(0,0,0,0.12)" />
      <line x1="28" y1="13" x2="28" y2="29" stroke="rgba(0,0,0,0.15)" strokeWidth="1" />
      <line x1="13" y1="21" x2="43" y2="21" stroke="rgba(0,0,0,0.15)" strokeWidth="1" />
    </svg>
  );
}

function NFCWaves() {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M7,13 Q7,7.5 13,7.5" stroke="rgba(255,255,255,0.45)" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M4,13 Q4,4.5 13,4.5" stroke="rgba(255,255,255,0.3)" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M1,13 Q1,1.5 13,1.5" stroke="rgba(255,255,255,0.16)" strokeWidth="2" fill="none" strokeLinecap="round" />
      <circle cx="13" cy="13" r="2.2" fill="rgba(255,255,255,0.5)" />
    </svg>
  );
}

function MCLogo() {
  return (
    <svg width="54" height="34" viewBox="0 0 54 34" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="18" cy="17" r="13" fill="#EB001B" opacity="0.9" />
      <circle cx="36" cy="17" r="13" fill="#F79E1B" opacity="0.9" />
      <path d="M27,6.2 Q33,11 33,17 Q33,23 27,27.8 Q21,23 21,17 Q21,11 27,6.2Z" fill="#FF5F00" opacity="0.88" />
    </svg>
  );
}
