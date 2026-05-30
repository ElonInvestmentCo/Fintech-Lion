export function PayvoraCard() {
  return (
    <div className="min-h-screen flex items-center justify-center p-8" style={{ background: "#0a0a0f" }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "2rem" }}>
        <CardComponent />
        <p style={{ color: "#64748b", fontSize: "0.75rem", letterSpacing: "0.15em", textTransform: "uppercase" }}>
          PayVora Elite · Premium Credit Card
        </p>
      </div>
    </div>
  );
}

function CardComponent() {
  return (
    <div style={{
      width: "700px",
      height: "440px",
      borderRadius: "24px",
      position: "relative",
      overflow: "hidden",
      boxShadow: "0 32px 80px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.08), inset 0 1px 0 rgba(255,255,255,0.12)",
      fontFamily: "'Segoe UI', system-ui, sans-serif",
      cursor: "default",
    }}>
      {/* Base dark gradient */}
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 40%, #0d0d18 100%)",
      }} />

      {/* Polygon background — right side dark facets */}
      <svg
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
        viewBox="0 0 700 440"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Dark polygon facets — right panel */}
        <polygon points="320,0 700,0 700,80 480,120" fill="#1c1c2e" opacity="0.9" />
        <polygon points="480,120 700,80 700,200 560,180" fill="#141428" opacity="0.95" />
        <polygon points="560,180 700,200 700,300 600,260" fill="#1a1a30" opacity="0.9" />
        <polygon points="600,260 700,300 700,440 620,380" fill="#111122" opacity="0.95" />
        <polygon points="620,380 700,440 560,440 520,400" fill="#1c1c32" opacity="0.85" />
        <polygon points="480,120 560,180 520,200 440,160" fill="#16162a" opacity="0.9" />
        <polygon points="440,160 520,200 500,260 400,240" fill="#0e0e20" opacity="0.88" />
        <polygon points="400,240 500,260 480,320 380,310" fill="#181830" opacity="0.9" />
        <polygon points="380,310 480,320 460,400 360,400" fill="#121224" opacity="0.85" />
        <polygon points="320,0 480,120 440,160 360,100" fill="#1e1e38" opacity="0.7" />
        <polygon points="360,100 440,160 400,240 320,200" fill="#16162e" opacity="0.75" />
        <polygon points="320,200 400,240 380,310 300,320" fill="#0f0f22" opacity="0.8" />
        <polygon points="300,320 380,310 360,400 280,420" fill="#1a1a30" opacity="0.75" />
        <polygon points="560,180 600,260 540,280 500,200" fill="#131326" opacity="0.9" />
        <polygon points="540,280 600,260 620,380 540,360" fill="#0d0d1e" opacity="0.9" />
        <polygon points="540,360 620,380 560,440 480,420" fill="#181830" opacity="0.85" />
        <polygon points="480,420 560,440 440,440 420,400" fill="#141428" opacity="0.9" />
        <polygon points="420,400 440,440 340,440 320,400" fill="#0f0f20" opacity="0.85" />
        <polygon points="320,400 340,440 220,440 260,380" fill="#1a1a2e" opacity="0.7" />

        {/* Subtle highlight edges */}
        <polyline points="320,0 480,120 440,160 320,200 300,320 280,420" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
        <polyline points="480,120 560,180 500,260 480,320 460,400" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
      </svg>

      {/* Geometric Lion — left dominant artwork */}
      <GeometricLion />

      {/* Subtle radial glow behind lion */}
      <div style={{
        position: "absolute",
        left: "-60px", top: "0",
        width: "420px", height: "440px",
        background: "radial-gradient(ellipse at 40% 50%, rgba(160,20,20,0.18) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      {/* Card content layer */}
      <div style={{ position: "absolute", inset: 0, padding: "32px 40px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>

        {/* Top row: NFC + Branding */}
        <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "flex-start", gap: "16px" }}>
          <div style={{ textAlign: "right" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: "10px", marginBottom: "6px" }}>
              {/* PayVora wordmark */}
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <PayvoraLogoMark size={28} />
                <span style={{
                  fontSize: "22px",
                  fontWeight: "700",
                  letterSpacing: "0.12em",
                  color: "#ffffff",
                  textTransform: "uppercase",
                  lineHeight: 1,
                }}>PAYVORA</span>
              </div>
            </div>
            <div style={{
              fontSize: "11px",
              letterSpacing: "0.22em",
              color: "rgba(255,255,255,0.5)",
              textTransform: "uppercase",
              textAlign: "right",
            }}>ELITE RESERVE</div>
          </div>
        </div>

        {/* Middle: Chip + NFC */}
        <div style={{ display: "flex", alignItems: "center", gap: "20px", paddingLeft: "4px" }}>
          <ChipSVG />
          <NFCIcon />
        </div>

        {/* Bottom: Card details */}
        <div>
          {/* Card number */}
          <div style={{
            fontSize: "19px",
            letterSpacing: "0.22em",
            color: "rgba(255,255,255,0.88)",
            fontFamily: "'Courier New', monospace",
            fontWeight: "500",
            marginBottom: "18px",
          }}>
            4892 •••• •••• 7741
          </div>

          {/* Bottom row */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
            <div>
              <div style={{ fontSize: "9px", letterSpacing: "0.18em", color: "rgba(255,255,255,0.35)", textTransform: "uppercase", marginBottom: "4px" }}>
                Card Holder
              </div>
              <div style={{ fontSize: "13px", letterSpacing: "0.1em", color: "rgba(255,255,255,0.85)", fontWeight: "500", textTransform: "uppercase" }}>
                ALEXANDER CHEN
              </div>
            </div>

            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: "9px", letterSpacing: "0.18em", color: "rgba(255,255,255,0.35)", textTransform: "uppercase", marginBottom: "4px" }}>
                Valid Thru
              </div>
              <div style={{ fontSize: "13px", letterSpacing: "0.12em", color: "rgba(255,255,255,0.85)", fontWeight: "500" }}>
                09/29
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center" }}>
              <MastercardLogo />
            </div>
          </div>
        </div>
      </div>

      {/* Top edge gloss */}
      <div style={{
        position: "absolute",
        top: 0, left: 0, right: 0, height: "1px",
        background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.15) 40%, rgba(255,255,255,0.06) 100%)",
      }} />
    </div>
  );
}

function GeometricLion() {
  return (
    <svg
      style={{ position: "absolute", left: "-20px", top: "-10px", width: "380px", height: "460px", opacity: 0.95 }}
      viewBox="0 0 380 460"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="lionGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8b0000" />
          <stop offset="40%" stopColor="#c0392b" />
          <stop offset="100%" stopColor="#6b0000" />
        </linearGradient>
        <linearGradient id="lionGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#a00000" />
          <stop offset="100%" stopColor="#5a0000" />
        </linearGradient>
        <linearGradient id="lionGrad3" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#700000" />
          <stop offset="100%" stopColor="#c0392b" />
        </linearGradient>
        <linearGradient id="maneGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3d0000" />
          <stop offset="60%" stopColor="#8b0000" />
          <stop offset="100%" stopColor="#5a0000" />
        </linearGradient>
        <clipPath id="lionClip">
          <rect x="0" y="0" width="380" height="460" />
        </clipPath>
      </defs>

      <g clipPath="url(#lionClip)">
        {/* === MANE — outer ring of dark polygon spikes === */}
        <polygon points="140,380 80,460 20,420" fill="#3d0000" opacity="0.9" />
        <polygon points="80,460 160,440 140,380" fill="#4a0000" opacity="0.85" />
        <polygon points="60,360 0,400 20,300" fill="#3a0000" opacity="0.8" />
        <polygon points="20,300 0,400 -20,320" fill="#2d0000" opacity="0.75" />
        <polygon points="40,250 -20,280 20,200" fill="#450000" opacity="0.8" />
        <polygon points="-20,280 -40,200 20,200" fill="#380000" opacity="0.75" />
        <polygon points="60,180 10,150 40,100" fill="#5a0000" opacity="0.85" />
        <polygon points="10,150 -10,80 60,100" fill="#4d0000" opacity="0.8" />
        <polygon points="80,120 40,60 100,80" fill="#6b0000" opacity="0.9" />
        <polygon points="40,60 80,20 130,70" fill="#550000" opacity="0.8" />
        <polygon points="130,70 100,20 180,40" fill="#7a0000" opacity="0.85" />
        <polygon points="180,40 160,0 240,30" fill="#8b0000" opacity="0.9" />
        <polygon points="240,30 220,-10 300,30" fill="#6b0000" opacity="0.8" />
        <polygon points="300,30 280,-10 350,20" fill="#550000" opacity="0.75" />
        <polygon points="320,80 350,20 380,60" fill="#4a0000" opacity="0.8" />
        <polygon points="340,150 380,60 400,140" fill="#3d0000" opacity="0.75" />
        <polygon points="350,220 400,140 420,220" fill="#3a0000" opacity="0.7" />
        <polygon points="340,300 420,220 420,320" fill="#350000" opacity="0.75" />
        <polygon points="300,380 420,320 400,420" fill="#400000" opacity="0.8" />
        <polygon points="280,430 400,420 360,460" fill="#4a0000" opacity="0.85" />
        <polygon points="200,450 360,460 280,460" fill="#3d0000" opacity="0.8" />

        {/* === BODY — lion torso base === */}
        <polygon points="100,340 200,380 160,460" fill="#6b0000" opacity="0.85" />
        <polygon points="160,460 200,380 260,440" fill="#7a0000" opacity="0.8" />
        <polygon points="200,380 280,360 260,440" fill="#8b0000" opacity="0.85" />
        <polygon points="100,340 140,290 200,330" fill="#750000" opacity="0.9" />
        <polygon points="200,330 240,290 280,360" fill="#6b0000" opacity="0.85" />
        <polygon points="280,360 260,440 320,400" fill="#7a0000" opacity="0.8" />
        <polygon points="140,290 100,340 80,280" fill="#8b0000" opacity="0.9" />
        <polygon points="80,280 100,340 60,360" fill="#6b0000" opacity="0.85" />

        {/* === HEAD — main lion face polygon mesh === */}
        {/* Jaw / chin */}
        <polygon points="140,290 180,320 160,350" fill="#9a0000" opacity="0.88" />
        <polygon points="180,320 220,310 200,350" fill="#8b0000" opacity="0.85" />
        <polygon points="200,350 220,310 240,340" fill="#9a1111" opacity="0.82" />
        <polygon points="160,350 180,320 200,350" fill="#a52020" opacity="0.8" />
        <polygon points="140,290 160,350 120,330" fill="#7a0000" opacity="0.9" />
        <polygon points="240,340 260,310 280,340" fill="#700000" opacity="0.85" />
        <polygon points="240,340 280,340 260,370" fill="#8b0000" opacity="0.8" />

        {/* Cheeks */}
        <polygon points="100,260 140,290 120,330" fill="#a00000" opacity="0.9" />
        <polygon points="120,330 60,360 80,280" fill="#8b0000" opacity="0.85" />
        <polygon points="260,270 280,300 300,270" fill="#a00000" opacity="0.85" />
        <polygon points="280,300 260,310 300,330" fill="#9a0000" opacity="0.88" />
        <polygon points="300,330 300,270 330,300" fill="#8b0000" opacity="0.82" />

        {/* Nose & muzzle */}
        <polygon points="160,260 180,280 160,300" fill="#c0392b" opacity="0.88" />
        <polygon points="160,300 180,280 200,300" fill="#d44000" opacity="0.8" />
        <polygon points="200,300 180,280 200,270" fill="#c0392b" opacity="0.85" />
        <polygon points="160,260 200,270 180,250" fill="#a52020" opacity="0.9" />
        <polygon points="160,300 200,300 190,320" fill="#8b0000" opacity="0.82" />
        <polygon points="190,320 200,300 220,310" fill="#9a0000" opacity="0.8" />

        {/* Mid-face — cheekbones */}
        <polygon points="100,220 140,240 120,270" fill="#b00000" opacity="0.9" />
        <polygon points="120,270 140,240 160,260" fill="#c0392b" opacity="0.88" />
        <polygon points="140,240 160,220 160,260" fill="#a52020" opacity="0.85" />
        <polygon points="160,220 180,240 160,260" fill="#b82020" opacity="0.88" />
        <polygon points="180,240 200,220 200,270" fill="#c03030" opacity="0.85" />
        <polygon points="200,220 220,240 200,270" fill="#b03030" opacity="0.9" />
        <polygon points="220,240 240,220 240,270" fill="#a82020" opacity="0.85" />
        <polygon points="240,220 260,240 240,270" fill="#bc2020" opacity="0.88" />
        <polygon points="260,240 280,220 280,260" fill="#c03028" opacity="0.85" />
        <polygon points="280,260 280,220 310,240" fill="#a01818" opacity="0.9" />
        <polygon points="310,240 300,270 280,260" fill="#b01818" opacity="0.85" />

        {/* Forehead — upper face */}
        <polygon points="100,180 140,200 120,230" fill="#c0392b" opacity="0.88" />
        <polygon points="100,180 120,230 80,220" fill="#a52020" opacity="0.85" />
        <polygon points="120,230 140,200 140,240" fill="#b82828" opacity="0.9" />
        <polygon points="140,200 160,180 160,220" fill="#c83030" opacity="0.88" />
        <polygon points="160,180 180,200 160,220" fill="#d44040" opacity="0.85" />
        <polygon points="180,200 200,180 200,220" fill="#c83838" opacity="0.9" />
        <polygon points="200,180 220,200 200,220" fill="#d44040" opacity="0.85" />
        <polygon points="220,200 240,180 240,220" fill="#c04040" opacity="0.88" />
        <polygon points="240,180 260,200 240,220" fill="#b83030" opacity="0.85" />
        <polygon points="260,200 280,180 280,220" fill="#c83030" opacity="0.9" />
        <polygon points="280,180 300,200 280,220" fill="#a82828" opacity="0.85" />
        <polygon points="300,200 320,180 310,220" fill="#983030" opacity="0.88" />

        {/* Crown / top of head */}
        <polygon points="100,140 140,160 120,200" fill="#8b1010" opacity="0.9" />
        <polygon points="100,140 80,180 80,120" fill="#7a0c0c" opacity="0.85" />
        <polygon points="140,160 160,140 160,180" fill="#9a1818" opacity="0.9" />
        <polygon points="160,140 180,160 160,180" fill="#a82020" opacity="0.88" />
        <polygon points="180,160 200,140 200,180" fill="#b82828" opacity="0.9" />
        <polygon points="200,140 220,160 200,180" fill="#c03030" opacity="0.85" />
        <polygon points="220,160 240,140 240,180" fill="#b03030" opacity="0.88" />
        <polygon points="240,140 260,160 240,180" fill="#a02828" opacity="0.9" />
        <polygon points="260,160 280,140 280,180" fill="#901818" opacity="0.88" />
        <polygon points="280,140 300,160 300,180" fill="#801010" opacity="0.85" />
        <polygon points="300,160 320,140 320,180" fill="#700c0c" opacity="0.82" />
        <polygon points="320,140 340,160 320,180" fill="#600808" opacity="0.8" />

        {/* === EYES === */}
        {/* Left eye */}
        <polygon points="128,218 148,208 152,228" fill="#ff4444" opacity="0.95" />
        <polygon points="128,218 152,228 136,238" fill="#cc0000" opacity="0.9" />
        <polygon points="148,208 168,214 152,228" fill="#ff6666" opacity="0.85" />
        {/* Eye highlight */}
        <circle cx="148" cy="220" r="5" fill="#ff2222" opacity="0.8" />
        <circle cx="144" cy="216" r="2" fill="rgba(255,200,200,0.7)" />

        {/* Right eye */}
        <polygon points="232,214 252,208 256,224" fill="#ff4444" opacity="0.95" />
        <polygon points="232,214 256,224 240,234" fill="#cc0000" opacity="0.9" />
        <polygon points="252,208 272,214 256,224" fill="#ff6666" opacity="0.85" />
        {/* Eye highlight */}
        <circle cx="252" cy="218" r="5" fill="#ff2222" opacity="0.8" />
        <circle cx="248" cy="214" r="2" fill="rgba(255,200,200,0.7)" />

        {/* === SUBTLE EDGE LINES for facet depth === */}
        <g stroke="rgba(0,0,0,0.25)" strokeWidth="0.8" fill="none">
          <polyline points="140,160 180,200 200,180 240,220 260,200 300,180" />
          <polyline points="120,230 160,260 200,270 240,270 280,260 300,270" />
          <polyline points="100,260 140,290 200,330 260,310 300,270" />
          <line x1="160" y1="220" x2="140" y2="290" />
          <line x1="200" y1="220" x2="200" y2="350" />
          <line x1="240" y1="220" x2="260" y2="310" />
        </g>
        <g stroke="rgba(255,80,80,0.12)" strokeWidth="0.6" fill="none">
          <polyline points="160,140 200,180 220,160 260,200 280,180" />
          <polyline points="128,218 152,228 160,260" />
          <polyline points="252,208 256,224 260,270" />
        </g>
      </g>
    </svg>
  );
}

function PayvoraLogoMark({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="pvGrad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#c0392b" />
          <stop offset="100%" stopColor="#8b0000" />
        </linearGradient>
      </defs>
      <polygon points="16,2 30,10 30,26 16,30 2,22 2,10" fill="url(#pvGrad)" />
      <polygon points="16,7 25,12 25,22 16,25 7,20 7,12" fill="rgba(0,0,0,0.3)" />
      <text x="16" y="21" textAnchor="middle" fill="white" fontSize="11" fontWeight="700" fontFamily="system-ui">P</text>
    </svg>
  );
}

function ChipSVG() {
  return (
    <svg width="58" height="44" viewBox="0 0 58 44" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="chipGold" x1="0" y1="0" x2="58" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#d4a843" />
          <stop offset="30%" stopColor="#f0c960" />
          <stop offset="60%" stopColor="#c89830" />
          <stop offset="100%" stopColor="#a07820" />
        </linearGradient>
        <linearGradient id="chipFace" x1="0" y1="0" x2="58" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e8bc50" />
          <stop offset="100%" stopColor="#b88828" />
        </linearGradient>
      </defs>
      <rect width="58" height="44" rx="7" fill="url(#chipGold)" />
      <rect x="2" y="2" width="54" height="40" rx="5" fill="url(#chipFace)" opacity="0.6" />
      {/* Chip lines */}
      <line x1="20" y1="0" x2="20" y2="14" stroke="#c0972a" strokeWidth="1.5" />
      <line x1="38" y1="0" x2="38" y2="14" stroke="#c0972a" strokeWidth="1.5" />
      <line x1="20" y1="30" x2="20" y2="44" stroke="#c0972a" strokeWidth="1.5" />
      <line x1="38" y1="30" x2="38" y2="44" stroke="#c0972a" strokeWidth="1.5" />
      <line x1="0" y1="15" x2="14" y2="15" stroke="#c0972a" strokeWidth="1.5" />
      <line x1="0" y1="29" x2="14" y2="29" stroke="#c0972a" strokeWidth="1.5" />
      <line x1="44" y1="15" x2="58" y2="15" stroke="#c0972a" strokeWidth="1.5" />
      <line x1="44" y1="29" x2="58" y2="29" stroke="#c0972a" strokeWidth="1.5" />
      {/* Center contact */}
      <rect x="14" y="14" width="30" height="16" rx="3" fill="#d4a843" />
      <rect x="16" y="16" width="26" height="12" rx="2" fill="#b88828" opacity="0.5" />
      <line x1="29" y1="14" x2="29" y2="30" stroke="#c0922a" strokeWidth="1" opacity="0.7" />
      <line x1="14" y1="22" x2="44" y2="22" stroke="#c0922a" strokeWidth="1" opacity="0.7" />
    </svg>
  );
}

function NFCIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 14 Q8 8 14 8" stroke="rgba(255,255,255,0.4)" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M5 14 Q5 5 14 5" stroke="rgba(255,255,255,0.28)" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M2 14 Q2 2 14 2" stroke="rgba(255,255,255,0.16)" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <circle cx="14" cy="14" r="2.5" fill="rgba(255,255,255,0.5)" />
    </svg>
  );
}

function MastercardLogo() {
  return (
    <svg width="56" height="36" viewBox="0 0 56 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="20" cy="18" r="14" fill="#EB001B" opacity="0.92" />
      <circle cx="36" cy="18" r="14" fill="#F79E1B" opacity="0.92" />
      <path d="M28 7.2 Q34 12 34 18 Q34 24 28 28.8 Q22 24 22 18 Q22 12 28 7.2Z" fill="#FF5F00" opacity="0.9" />
    </svg>
  );
}
