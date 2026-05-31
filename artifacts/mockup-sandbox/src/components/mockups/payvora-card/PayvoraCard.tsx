/*
 * PayVora Elite — Ruby Crystal Lion  (final)
 *
 * Key design insight applied here:
 *  - Mane uses a RADIAL GRADIENT (warm at inner ring → dark at edges)
 *    This makes it automatically look like a circular halo/mane, not a flat dark bg
 *  - Polygon texture facets overlaid on gradient for the crystal effect
 *  - Face scaled wider (cheekbones at x:40→340 = 300px, height=225px → 1.33:1)
 *  - Mane center shifted down (cy=235) so more mane shows above face
 *  - Bright ear cups (read clearly as lion ears against dark mane)
 *  - Amber eyes with round pupils (noble, not sinister)
 *  - Giant muzzle pads (rx=60) — most distinctive lion feature
 *  - Lower jaw FLAT and wide, no dog-chin protrusion
 *
 * Face polygon (scaled 1.15× from v10):
 *   190,117  104,138  40,219  63,311  146,338  234,338  317,311  340,219  276,138
 *   Width: 300px, Height: 221px → ratio 1.36:1
 */

export function PayvoraCard() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem", background: "#07080f" }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1.5rem" }}>
        <CardFront />
        <p style={{ color: "#374055", fontSize: "0.67rem", letterSpacing: "0.24em", textTransform: "uppercase" }}>
          PayVora Elite &middot; Premium Wealth Card
        </p>
      </div>
    </div>
  );
}

function CardFront() {
  return (
    <div style={{ width: "680px", height: "428px", borderRadius: "22px", position: "relative", overflow: "hidden", boxShadow: "0 50px 130px rgba(0,0,0,0.98), 0 0 0 1px rgba(255,255,255,0.06), 0 2px 0 rgba(255,255,255,0.09)", fontFamily: "'Segoe UI', system-ui, sans-serif", userSelect: "none" }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(130deg, #0b0b1c 0%, #131330 50%, #090915 100%)" }} />
      <PolygonPanel />
      <LionArtwork />
      <div style={{ position: "absolute", left: 0, top: 0, width: "430px", height: "428px", background: "radial-gradient(ellipse at 46% 54%, rgba(70,3,3,0.12) 0%, transparent 55%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(155deg, rgba(255,255,255,0.04) 0%, transparent 30%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", inset: 0, padding: "28px 36px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <div style={{ textAlign: "right" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "9px", justifyContent: "flex-end", marginBottom: "6px" }}>
              <GemLogo size={26} />
              <span style={{ fontSize: "20px", fontWeight: "800", letterSpacing: "0.15em", color: "#fff", lineHeight: 1 }}>PAYVORA</span>
            </div>
            <div style={{ fontSize: "9px", letterSpacing: "0.28em", color: "rgba(255,255,255,0.35)", textTransform: "uppercase" }}>ELITE RESERVE</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "16px", marginLeft: "4px" }}><Chip /><NFCIcon /></div>
        <div>
          <div style={{ fontSize: "17px", letterSpacing: "0.22em", color: "rgba(255,255,255,0.82)", fontFamily: "'Courier New', monospace", fontWeight: "500", marginBottom: "18px" }}>4892 •••• •••• 7741</div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
            <div>
              <div style={{ fontSize: "7px", letterSpacing: "0.22em", color: "rgba(255,255,255,0.25)", textTransform: "uppercase", marginBottom: "3px" }}>Card Holder</div>
              <div style={{ fontSize: "12px", letterSpacing: "0.1em", color: "rgba(255,255,255,0.82)", fontWeight: "600", textTransform: "uppercase" }}>ALEXANDER CHEN</div>
            </div>
            <div>
              <div style={{ fontSize: "7px", letterSpacing: "0.22em", color: "rgba(255,255,255,0.25)", textTransform: "uppercase", marginBottom: "3px" }}>Valid Thru</div>
              <div style={{ fontSize: "12px", letterSpacing: "0.12em", color: "rgba(255,255,255,0.82)", fontWeight: "600" }}>09 / 29</div>
            </div>
            <MCDuo />
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "1px", background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.13) 28%, rgba(255,255,255,0.04) 100%)" }} />
    </div>
  );
}

function PolygonPanel() {
  return (
    <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} viewBox="0 0 680 428" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="rg" cx="74%" cy="40%" r="50%">
          <stop offset="0%" stopColor="#181835" /><stop offset="100%" stopColor="#050510" />
        </radialGradient>
      </defs>
      <rect x="305" y="0" width="375" height="428" fill="url(#rg)" />
      <polygon points="305,0 500,0 458,66 358,48" fill="#16162e" />
      <polygon points="500,0 680,0 680,76 520,56" fill="#101020" />
      <polygon points="458,66 520,56 538,144 428,126" fill="#14142a" />
      <polygon points="358,48 458,66 428,126 325,112" fill="#1a1a32" />
      <polygon points="520,56 680,76 648,164 538,144" fill="#0e0e1e" />
      <polygon points="428,126 538,144 510,228 386,210" fill="#121226" />
      <polygon points="325,112 428,126 386,210 302,202" fill="#18182e" />
      <polygon points="538,144 648,164 620,252 510,232" fill="#0c0c1c" />
      <polygon points="386,210 510,232 482,315 364,308" fill="#141426" />
      <polygon points="302,202 386,210 364,308 288,312" fill="#1a1a2e" />
      <polygon points="510,232 620,252 592,340 482,330" fill="#090914" />
      <polygon points="592,340 620,252 680,280 680,372" fill="#0b0b1a" />
      <polygon points="364,308 482,330 460,428 348,428" fill="#121224" />
      <polygon points="288,312 364,308 348,428 272,428" fill="#16162e" />
      <polygon points="482,330 592,340 570,428 460,428" fill="#090916" />
      <polygon points="592,340 680,372 680,428 570,428" fill="#0d0d1c" />
    </svg>
  );
}

function LionArtwork() {
  /* Scaled face polygon: cheekbones 300px wide, 221px tall → 1.36:1 lion ratio */
  const FP = "190,117 104,138 40,219 63,311 146,338 234,338 317,311 340,219 276,138";

  return (
    <svg
      style={{ position: "absolute", left: "-8px", top: "0", width: "418px", height: "428px" }}
      viewBox="0 0 410 428"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <clipPath id="cb"><rect x="-8" y="0" width="420" height="428" /></clipPath>
        <clipPath id="fcp"><polygon points={FP} /></clipPath>

        {/* ══ MANE: radial gradient — warm inner ring, dark outer ══
         * The key change: a radial gradient centered below the face's
         * geometric center (cy=240) creates a warm HALO at the face boundary
         * that immediately reads as "mane ring" rather than flat dark bg.
         */}
        <radialGradient id="maneRG" cx="46%" cy="56%" r="52%">
          <stop offset="0%" stopColor="#660000" />
          <stop offset="22%" stopColor="#4c0000" />
          <stop offset="50%" stopColor="#2e0000" />
          <stop offset="80%" stopColor="#1a0000" />
          <stop offset="100%" stopColor="#0e0000" />
        </radialGradient>

        {/* Face: warm directional gradient, upper-right lit */}
        <linearGradient id="fg" x1="85%" y1="0%" x2="15%" y2="100%">
          <stop offset="0%" stopColor="#de3c32" />
          <stop offset="35%" stopColor="#c82828" />
          <stop offset="75%" stopColor="#a81e1e" />
          <stop offset="100%" stopColor="#8c1414" />
        </linearGradient>

        {/* Muzzle pad: upper-center lit */}
        <radialGradient id="mpg" cx="38%" cy="28%" r="60%">
          <stop offset="0%" stopColor="#d83030" />
          <stop offset="100%" stopColor="#a41e1e" />
        </radialGradient>

        {/* Iris: amber/gold radial */}
        <radialGradient id="irisG" cx="40%" cy="36%" r="60%">
          <stop offset="0%" stopColor="#f2a812" />
          <stop offset="48%" stopColor="#d68012" />
          <stop offset="100%" stopColor="#9a5a08" />
        </radialGradient>
      </defs>

      <g clipPath="url(#cb)">

        {/* ═══════════════════════════════════
         *  MANE — radial gradient base
         * ═══════════════════════════════════ */}
        <ellipse cx="192" cy="240" rx="215" ry="220" fill="url(#maneRG)" />

        {/* Dark outer edge corners (to ensure real darkness at extremes) */}
        <polygon points="-8,0 90,0 56,88 -8,68" fill="#0c0000" opacity="0.7" />
        <polygon points="290,0 418,0 418,68 344,88" fill="#0a0000" opacity="0.7" />
        <polygon points="-8,360 44,330 68,428 -8,428" fill="#0e0000" opacity="0.7" />
        <polygon points="336,330 418,360 418,428 322,428" fill="#0c0000" opacity="0.7" />

        {/* Polygon crystal texture over mane — semi-transparent facets */}
        <g opacity="0.55">
          <polygon points="-8,0 90,0 56,88 -8,68" fill="#1a0000" />
          <polygon points="90,0 190,0 190,48 118,72 56,88" fill="#280000" />
          <polygon points="190,0 290,0 344,88 262,72 190,48" fill="#260000" />
          <polygon points="290,0 418,0 418,68 344,88" fill="#160000" />
          <polygon points="-8,68 56,88 32,215 -8,198" fill="#200000" />
          <polygon points="344,88 418,68 418,198 368,215" fill="#1c0000" />
          <polygon points="-8,198 32,215 32,328 -8,312" fill="#220000" />
          <polygon points="368,215 418,198 418,312 378,328" fill="#1e0000" />
          <polygon points="-8,312 32,328 58,410 -8,428" fill="#1c0000" />
          <polygon points="378,328 418,312 418,428 342,428" fill="#180000" />
          <polygon points="-8,428 58,410 128,428" fill="#200000" />
          <polygon points="342,428 252,428 200,395 342,395" fill="#1c0000" />
          <polygon points="58,410 128,428 200,395 190,415" fill="#240000" />
        </g>

        {/* ══ MANE FUR RAYS — brighter triangles radiating from face ══ */}
        {/* These create the "thick fur" look of the inner mane ring */}
        <g fill="#580000" opacity="0.85">
          {/* Top center */}
          <polygon points="190,117 165,132 168,0 212,0 215,132" />
          {/* Top-left */}
          <polygon points="165,132 104,138 80,0 168,0 172,85" />
          {/* Top-right */}
          <polygon points="215,132 276,138 228,85 242,0 320,0" />
          {/* Upper-left */}
          <polygon points="104,138 40,219 -8,145 -8,88 58,140" />
          {/* Left */}
          <polygon points="40,219 63,311 -8,318 -8,175 28,219" />
          {/* Lower-left */}
          <polygon points="63,311 146,338 58,428 -8,428 -8,325" />
          {/* Bottom-left */}
          <polygon points="146,338 190,348 168,428 108,428 120,352" />
          {/* Bottom center */}
          <polygon points="190,348 234,338 252,428 168,428 190,388" />
          {/* Bottom-right */}
          <polygon points="234,338 317,311 352,428 252,428 258,352" />
          {/* Lower-right */}
          <polygon points="317,311 340,219 382,325 418,428 352,428" />
          {/* Right */}
          <polygon points="340,219 376,215 418,175 418,318 372,325" />
          {/* Upper-right */}
          <polygon points="340,219 276,138 342,140 418,88 418,195" />
          {/* Top-far-right */}
          <polygon points="276,138 320,0 418,0 418,92 342,140" />
        </g>

        {/* ══ INNER MANE RING — lighter warm zone at mane/face boundary ══ */}
        {/* This is the critical piece: a warm ring just inside the mane edge
         * creates the visual impression of the dense inner mane ring.
         * A dark outer ring + lighter inner ring = clearly-readable mane halo. */}
        <ellipse cx="192" cy="235" rx="168" ry="156" fill="#620000" opacity="0.28" />

        {/* ═══ EARS ═══ */}
        {/* Round dome ears at 10-o'clock / 2-o'clock.
         * Bright warm inner cup so they read as distinct ear shapes
         * against the dark mane.
         * L ear center: (108,82), arc from x=74 to x=142, dome to y=26
         * R ear center: (272,82), arc from x=238 to x=306, dome to y=26
         */}

        {/* LEFT EAR */}
        <path d="M 72,125 A 36,58 0 0 0 144,125 Z" fill="#2e0000" />
        <path d="M 79,124 A 29,50 0 0 0 137,124 Z" fill="#440000" />
        <path d="M 88,122 A 21,42 0 0 0 128,122 Z" fill="#6a0808" />
        <path d="M 95,121 A 14,34 0 0 0 121,121 Z" fill="#b81818" />
        <path d="M 101,120 A 8,26 0 0 0 115,120 Z" fill="#dc3232" />

        {/* RIGHT EAR */}
        <path d="M 236,125 A 36,58 0 0 0 308,125 Z" fill="#2c0000" />
        <path d="M 243,124 A 29,50 0 0 0 301,124 Z" fill="#420000" />
        <path d="M 252,122 A 21,42 0 0 0 292,122 Z" fill="#680808" />
        <path d="M 259,121 A 14,34 0 0 0 285,121 Z" fill="#b61818" />
        <path d="M 265,120 A 8,26 0 0 0 279,120 Z" fill="#da3232" />

        {/* ═══ FACE POLYGON ═══ */}
        <polygon points={FP} fill="url(#fg)" />

        {/* Face shading planes (clipped) */}
        <g clipPath="url(#fcp)">
          {/* Crown — lit from upper-right */}
          <polygon points="190,117 104,138 40,219 82,165 148,140 190,128 232,140 298,165 340,219 276,138" fill="#df4038" opacity="0.32" />
          {/* Right cheek subtle brightness */}
          <polygon points="340,219 298,165 260,205 265,258 310,248" fill="#d03030" opacity="0.18" />
          {/* Lower jaw shadow */}
          <polygon points="63,311 146,338 190,344 234,338 317,311 285,295 190,308 105,295" fill="#6c0c0c" opacity="0.3" />
        </g>

        {/* Crystal facet lines on face */}
        <g clipPath="url(#fcp)" stroke="rgba(0,0,0,0.18)" strokeWidth="0.85" fill="none">
          <line x1="40" y1="140" x2="340" y2="140" />
          <line x1="40" y1="170" x2="340" y2="170" />
          <line x1="40" y1="202" x2="340" y2="202" />
          <line x1="40" y1="240" x2="340" y2="240" />
          <line x1="44" y1="275" x2="336" y2="275" />
          <line x1="55" y1="308" x2="325" y2="308" />
          <line x1="104" y1="117" x2="72" y2="338" />
          <line x1="148" y1="117" x2="132" y2="338" />
          <line x1="190" y1="117" x2="190" y2="338" />
          <line x1="232" y1="117" x2="248" y2="338" />
          <line x1="276" y1="117" x2="308" y2="338" />
          <line x1="104" y1="138" x2="40" y2="175" />
          <line x1="148" y1="138" x2="40" y2="252" />
          <line x1="190" y1="128" x2="44" y2="285" />
          <line x1="232" y1="138" x2="70" y2="318" />
          <line x1="276" y1="138" x2="118" y2="330" />
          <line x1="308" y1="155" x2="162" y2="330" />
          <line x1="340" y1="180" x2="210" y2="332" />
          <line x1="276" y1="138" x2="340" y2="180" />
          <line x1="232" y1="138" x2="340" y2="252" />
          <line x1="190" y1="128" x2="336" y2="285" />
          <line x1="148" y1="138" x2="316" y2="320" />
          <line x1="104" y1="138" x2="270" y2="328" />
          <line x1="72" y1="155" x2="220" y2="330" />
          <line x1="40" y1="180" x2="168" y2="328" />
        </g>

        {/* ═══ EYES — amber/gold (noble lion) ═══ */}
        {/* L(142,184)  R(238,184) — 96px apart */}

        {/* LEFT EYE */}
        <ellipse cx="142" cy="184" rx="37" ry="21" fill="#150000" />
        <ellipse cx="142" cy="183" rx="31" ry="17" fill="#3c0000" />
        <ellipse cx="142" cy="183" rx="22" ry="14" fill="url(#irisG)" />
        <ellipse cx="142" cy="183" rx="14.5" ry="10" fill="#f2aa18" />
        <ellipse cx="142" cy="183" rx="7.5" ry="10.5" fill="#030000" />
        <ellipse cx="142" cy="183" rx="19" ry="12" fill="none" stroke="rgba(242,168,24,0.28)" strokeWidth="1.2" />
        <ellipse cx="130" cy="175" rx="6" ry="3.8" fill="rgba(255,198,80,0.7)" />
        <ellipse cx="126" cy="172" rx="3" ry="2" fill="rgba(255,248,215,0.97)" />
        <path d="M 103,171 Q 142,160 181,171" fill="none" stroke="rgba(0,0,0,0.3)" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M 105,197 Q 142,206 179,197" fill="none" stroke="rgba(0,0,0,0.18)" strokeWidth="1.8" strokeLinecap="round" />

        {/* RIGHT EYE */}
        <ellipse cx="238" cy="184" rx="37" ry="21" fill="#150000" />
        <ellipse cx="238" cy="183" rx="31" ry="17" fill="#3c0000" />
        <ellipse cx="238" cy="183" rx="22" ry="14" fill="url(#irisG)" />
        <ellipse cx="238" cy="183" rx="14.5" ry="10" fill="#f2aa18" />
        <ellipse cx="238" cy="183" rx="7.5" ry="10.5" fill="#030000" />
        <ellipse cx="238" cy="183" rx="19" ry="12" fill="none" stroke="rgba(242,168,24,0.28)" strokeWidth="1.2" />
        <ellipse cx="226" cy="175" rx="6" ry="3.8" fill="rgba(255,198,80,0.7)" />
        <ellipse cx="222" cy="172" rx="3" ry="2" fill="rgba(255,248,215,0.97)" />
        <path d="M 199,171 Q 238,160 277,171" fill="none" stroke="rgba(0,0,0,0.3)" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M 201,197 Q 238,206 275,197" fill="none" stroke="rgba(0,0,0,0.18)" strokeWidth="1.8" strokeLinecap="round" />

        {/* ═══ NOSE ═══ */}
        {/* Wide flat rhinarium — center(190,224) */}
        <path d="M 155,214 C 168,208 178,206 190,206 C 202,206 212,208 225,214 L 228,232 C 215,240 203,242 190,242 C 177,242 165,240 152,232 Z" fill="#480808" />
        <path d="M 168,212 C 178,207 202,207 212,212 C 202,216 178,216 168,212 Z" fill="#b82828" />
        <ellipse cx="166" cy="231" rx="8" ry="5" fill="#080000" />
        <ellipse cx="214" cy="231" rx="8" ry="5" fill="#080000" />
        <line x1="190" y1="242" x2="190" y2="254" stroke="#2c0000" strokeWidth="2.5" />

        {/* ═══ MUZZLE PADS — giant (rx=60) two clearly separated circles ═══ */}
        {/*
         * L center(125,258), R center(255,258), rx=60,ry=48
         * Inner edge L: 125+60=185. Inner edge R: 255-60=195. Gap=10px.
         * The pads nearly span the entire face width at this level.
         * This is the most lion-specific feature and needs to be dominant.
         */}

        {/* LEFT muzzle pad */}
        <ellipse cx="125" cy="258" rx="60" ry="48" fill="url(#mpg)" />
        <ellipse cx="112" cy="242" rx="38" ry="26" fill="#e03838" opacity="0.48" />
        <ellipse cx="125" cy="275" rx="52" ry="32" fill="#8e1414" opacity="0.36" />
        {/* Whisker pores */}
        <circle cx="75" cy="250" r="3.2" fill="#030000" opacity="0.55" />
        <circle cx="64" cy="262" r="2.8" fill="#030000" opacity="0.5" />
        <circle cx="73" cy="274" r="2.5" fill="#030000" opacity="0.44" />
        <circle cx="97" cy="245" r="2.8" fill="#030000" opacity="0.46" />
        <circle cx="90" cy="256" r="2.5" fill="#030000" opacity="0.4" />
        <circle cx="95" cy="267" r="2.3" fill="#030000" opacity="0.36" />

        {/* RIGHT muzzle pad */}
        <ellipse cx="255" cy="258" rx="60" ry="48" fill="url(#mpg)" />
        <ellipse cx="268" cy="242" rx="38" ry="26" fill="#e03838" opacity="0.48" />
        <ellipse cx="255" cy="275" rx="52" ry="32" fill="#8e1414" opacity="0.36" />
        <circle cx="305" cy="250" r="3.2" fill="#030000" opacity="0.55" />
        <circle cx="316" cy="262" r="2.8" fill="#030000" opacity="0.5" />
        <circle cx="307" cy="274" r="2.5" fill="#030000" opacity="0.44" />
        <circle cx="283" cy="245" r="2.8" fill="#030000" opacity="0.46" />
        <circle cx="290" cy="256" r="2.5" fill="#030000" opacity="0.4" />
        <circle cx="285" cy="267" r="2.3" fill="#030000" opacity="0.36" />

        {/* ═══ MOUTH ═══ */}
        <path d="M 156,268 C 168,258 182,256 190,258 C 198,256 212,258 224,268" fill="none" stroke="#240000" strokeWidth="3" strokeLinecap="round" />
        <path d="M 185,258 C 188,252 192,252 195,258" fill="none" stroke="#280000" strokeWidth="1.8" strokeLinecap="round" />
        {/* Lower lip — subtle, narrow */}
        <path d="M 168,275 C 178,268 184,266 190,268 C 196,266 202,268 212,275 C 207,290 199,296 190,297 C 181,296 173,290 168,275 Z" fill="#4a0808" />

        {/* ═══ JAW / CHIN ═══ */}
        {/* Wide flat chin — NOT pointy (avoids the "dog chin" read) */}
        <polygon points="63,311 142,296 190,306 238,296 317,311 292,328 234,340 146,340 108,328" fill="#8a1212" clipPath="url(#fcp)" />

      </g>
    </svg>
  );
}

function GemLogo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="gl" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse"><stop offset="0%" stopColor="#e83022" /><stop offset="100%" stopColor="#8b0000" /></linearGradient></defs>
      <polygon points="14,1 26,8 26,22 14,27 2,20 2,8" fill="url(#gl)" />
      <polygon points="14,5 22,10 22,20 14,23 6,18 6,10" fill="rgba(0,0,0,0.3)" />
      <polygon points="14,5 22,10 14,14" fill="rgba(255,255,255,0.12)" />
      <text x="14" y="19.5" textAnchor="middle" fill="white" fontSize="10.5" fontWeight="800" fontFamily="system-ui">P</text>
    </svg>
  );
}

function Chip() {
  return (
    <svg width="56" height="42" viewBox="0 0 56 42" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="cg" x1="0" y1="0" x2="56" y2="42" gradientUnits="userSpaceOnUse"><stop offset="0%" stopColor="#ead058" /><stop offset="30%" stopColor="#f8e070" /><stop offset="65%" stopColor="#caa020" /><stop offset="100%" stopColor="#a88020" /></linearGradient></defs>
      <rect width="56" height="42" rx="6" fill="url(#cg)" />
      <rect x="0" y="13" width="12" height="3.5" rx="1" fill="rgba(0,0,0,0.2)" />
      <rect x="44" y="13" width="12" height="3.5" rx="1" fill="rgba(0,0,0,0.2)" />
      <rect x="0" y="25" width="12" height="3.5" rx="1" fill="rgba(0,0,0,0.2)" />
      <rect x="44" y="25" width="12" height="3.5" rx="1" fill="rgba(0,0,0,0.2)" />
      <rect x="19" y="0" width="3.5" height="12" rx="1" fill="rgba(0,0,0,0.2)" />
      <rect x="33" y="0" width="3.5" height="12" rx="1" fill="rgba(0,0,0,0.2)" />
      <rect x="19" y="30" width="3.5" height="12" rx="1" fill="rgba(0,0,0,0.2)" />
      <rect x="33" y="30" width="3.5" height="12" rx="1" fill="rgba(0,0,0,0.2)" />
      <rect x="12" y="12" width="32" height="18" rx="3.5" fill="#d0a830" />
      <rect x="14" y="14" width="28" height="14" rx="2.5" fill="rgba(0,0,0,0.1)" />
      <line x1="28" y1="12" x2="28" y2="30" stroke="rgba(0,0,0,0.14)" strokeWidth="1" />
      <line x1="12" y1="21" x2="44" y2="21" stroke="rgba(0,0,0,0.14)" strokeWidth="1" />
      <path d="M 12,12 L 44,12 L 40,16 L 16,16 Z" fill="rgba(255,255,255,0.16)" />
    </svg>
  );
}

function NFCIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M 7,13 Q 7,7 13,7" stroke="rgba(255,255,255,0.46)" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M 4,13 Q 4,4 13,4" stroke="rgba(255,255,255,0.28)" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M 1,13 Q 1,1 13,1" stroke="rgba(255,255,255,0.14)" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <circle cx="13" cy="13" r="2.4" fill="rgba(255,255,255,0.5)" />
    </svg>
  );
}

function MCDuo() {
  return (
    <svg width="55" height="35" viewBox="0 0 55 35" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="18.5" cy="17.5" r="13.5" fill="#EB001B" opacity="0.9" />
      <circle cx="36.5" cy="17.5" r="13.5" fill="#F79E1B" opacity="0.9" />
      <path d="M 27.5,6.5 Q 34,11.5 34,17.5 Q 34,23.5 27.5,28.5 Q 21,23.5 21,17.5 Q 21,11.5 27.5,6.5 Z" fill="#FF5F00" opacity="0.88" />
    </svg>
  );
}
