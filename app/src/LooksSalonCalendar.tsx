import { useState } from "react";

const BRAND_COLORS = {
  gold: "#C9A96E",
  deepGold: "#A07840",
  blush: "#F2D6CC",
  rose: "#D4837A",
  charcoal: "#1C1C1E",
  offwhite: "#FAF7F4",
  cream: "#F5EFE6",
  darkBg: "#111010",
  muted: "#8A8078",
};

const tabs = ["📅 Calendar", "🎬 Reel Ideas", "🔲 Grid Structure"];

const postingDays = [
  // June 2026
  { date: "Mon, Jun 1", theme: "Brand Intro", type: "Brand", caption: "Who are we? Let the glow speak 💛 | Introducing Looks Salon — where beauty meets expertise.", reel: false, color: "#C9A96E" },
  { date: "Wed, Jun 3", theme: "Hair Transformation Reel", type: "Reel", caption: "From dull to stunning 😍 | Watch this jaw-dropping colour correction unfold. Book now 🔗", reel: true, color: "#D4837A" },
  { date: "Sat, Jun 6", theme: "Skincare Tip", type: "Educational", caption: "Double cleansing is the secret your skin has been waiting for 🧖‍♀️ | Save this tip!", reel: false, color: "#8A8078" },
  { date: "Mon, Jun 8", theme: "Client Glam Reveal", type: "UGC/Testimonial", caption: "She walked in nervous, walked out unstoppable 💪✨ | Tag a friend who needs this!", reel: false, color: "#C9A96E" },
  { date: "Wed, Jun 10", theme: "Trending Hair Trend Reel", type: "Reel", caption: "Butter blonde is having a MAJOR moment 🧈✨ | Are you ready to try it?", reel: true, color: "#D4837A" },
  { date: "Sat, Jun 13", theme: "Product Spotlight", type: "Marketing", caption: "Not all hair masks are created equal 👀 | This one changes everything. Shop the link.", reel: false, color: "#A07840" },
  { date: "Mon, Jun 15", theme: "Staff Feature", type: "Behind the Scenes", caption: "Meet the hands behind your glow ✋💛 | Our stylists don't just do hair — they craft confidence.", reel: false, color: "#C9A96E" },
  { date: "Wed, Jun 17", theme: "ASMR Skincare Routine Reel", type: "Reel", caption: "POV: Your skin is being TREATED 🫧✨ | This satisfying routine is everything.", reel: true, color: "#D4837A" },
  { date: "Sat, Jun 20", theme: "Summer Look Campaign", type: "Marketing", caption: "Summer is here — is your hair ready? ☀️ | Book your seasonal glow-up today.", reel: false, color: "#A07840" },
  { date: "Mon, Jun 22", theme: "Hair Care Myth Bust", type: "Educational", caption: "Washing your hair every day is RUINING it 😱 | Here's what to do instead.", reel: false, color: "#8A8078" },
  { date: "Wed, Jun 24", theme: "Before & After Reel", type: "Reel", caption: "The most satisfying 15 seconds on the internet 🤩 | Swipe or stay — you won't regret it.", reel: true, color: "#D4837A" },
  { date: "Sat, Jun 27", theme: "Promotion / Offer", type: "Marketing", caption: "Last spots for June ⚡ | Book this week and get a complimentary hair treatment. Limited offer.", reel: false, color: "#A07840" },
  { date: "Mon, Jun 29", theme: "Motivational Glam Quote", type: "Brand", caption: "Beauty isn't a standard. It's a feeling. 💛 | And we're here to give you that feeling every single time.", reel: false, color: "#C9A96E" },
];

const reelIdeas = [
  {
    id: 1,
    title: "The 60-Second Hair Transformation",
    category: "Transformation",
    hook: "POV: You gave us your damaged hair and trusted the process…",
    description: "Time-lapse reel from wet, damaged hair → blowout + style. Trending 'glow-up' audio. Show each step: colour, wash, dry, style.",
    audio: "Trending 'Levii's Jeans' remix or viral lo-fi glow-up beat",
    cta: "Book your transformation via link in bio 🔗",
    badge: "🔥 Trending",
    color: "#D4837A"
  },
  {
    id: 2,
    title: "ASMR Hair & Scalp Treatment",
    category: "ASMR / Relaxing",
    hook: "No talking. Just the most satisfying scalp massage you've ever seen.",
    description: "Close-up shots of scalp massage, product application, steaming treatment. Pure ASMR — no voiceover. Let the sounds do the work.",
    audio: "No music — raw ASMR sounds",
    cta: "Treat yourself. DM us to book. 💆‍♀️",
    badge: "✨ Viral Format",
    color: "#8A8078"
  },
  {
    id: 3,
    title: "Butter Blonde Colour Reveal",
    category: "Hair Colour Trend",
    hook: "This is the colour everyone is asking for in 2026…",
    description: "Trending 'Butter Blonde' colour — show the foil process, reveal, and final look. Use dramatic pause before the big reveal. Split-screen before/after at the end.",
    audio: "Dramatic reveal sound or 'Cinema' Benson Boone trend",
    cta: "Slide into our DMs for your colour consult 🧈✨",
    badge: "🌟 Trending Colour",
    color: "#C9A96E"
  },
  {
    id: 4,
    title: "Glass Skin Facial Routine",
    category: "Skincare",
    hook: "The reason your skin isn't glowing yet…",
    description: "Step-by-step facial reel: cleanse, exfoliate, mask, serum, moisturize. Show visible skin transformation. Use product labels. Satisfying layering shots.",
    audio: "Calm aesthetic trending audio",
    cta: "Book a glass skin facial today 🫧",
    badge: "💎 Skincare",
    color: "#F2D6CC"
  },
  {
    id: 5,
    title: "Day in the Life of a Stylist",
    category: "Behind the Scenes",
    hook: "5am to 8pm — what actually happens inside a luxury salon.",
    description: "Follows one stylist through their full day: morning prep, first client, techniques, lunch, evening client. Authentic, unfiltered. People LOVE this format.",
    audio: "Trending 'day in my life' vlog audio",
    cta: "Meet our team → link in bio 🧡",
    badge: "🎥 BTS Format",
    color: "#A07840"
  },
  {
    id: 6,
    title: "Hair Type vs. Hair Goal",
    category: "Educational",
    hook: "Your hair type is NOT your hair goal — here's the difference.",
    description: "Side-by-side comparisons: 3 clients with different hair types, same goal (e.g. beach waves). Show different techniques used. Educate while showing range.",
    audio: "Upbeat educational trending audio",
    cta: "Tell us your hair goal in the comments 👇",
    badge: "📚 Educational",
    color: "#8A8078"
  },
  {
    id: 7,
    title: "5 Things Your Hairdresser Wishes You Knew",
    category: "Educational / Relatable",
    hook: "We love you, but please stop doing this to your hair 😭",
    description: "Talking-head style (stylist on camera) with text overlays. 5 quick tips — no box dye, heat protectant, brush from ends, etc. Relatable and shareable.",
    audio: "Comedic trending sound",
    cta: "Save this before your next appointment!",
    badge: "😂 Relatable",
    color: "#D4837A"
  },
  {
    id: 8,
    title: "The Invisible Keratin Treatment",
    category: "Service Showcase",
    hook: "We did a treatment and NO ONE will know she had it done. That's the point.",
    description: "Before: frizzy, undefined hair. After: smooth, shiny, natural-looking. Emphasise that it looks natural — not flat. Great for Monsoon/Summer frizz messaging.",
    audio: "Trending 'quiet luxury' sound",
    cta: "Frizz-free summer starts here. Book now 📲",
    badge: "💫 Service",
    color: "#C9A96E"
  },
  {
    id: 9,
    title: "Brow & Lash Transformation",
    category: "Beauty Services",
    hook: "I let the experts do my brows… and I'll never go back.",
    description: "POV brow lamination + lash lift. Extreme close-ups. Reveal at the end — no makeup, just lifted lashes and shaped brows. Clean beauty content.",
    audio: "Trending soft aesthetic audio",
    cta: "The brow era starts now 🤎 Book via link",
    badge: "👁️ Beauty",
    color: "#F2D6CC"
  },
  {
    id: 10,
    title: "Trending Cut: The Octopus Haircut 2026",
    category: "Hair Trend",
    hook: "The internet is obsessed with this cut — and we finally did it.",
    description: "Show the full cut process for the trending Octopus/Wolf cut hybrid. Fast-paced edit. Use text to explain layers and technique. Very shareable for trend-chasers.",
    audio: "Trending Gen Z sound or upbeat indie pop",
    cta: "Ready for your 2026 cut? DM us 💇‍♀️",
    badge: "✂️ Trending Cut",
    color: "#A07840"
  },
  {
    id: 11,
    title: "MARKETING REEL: Why Looks Salon?",
    category: "💼 MARKETING",
    hook: "There are a hundred salons near you. Here's why our clients never leave.",
    description: "Brand story reel. Mix of: client testimonials (talking to camera), B-roll of salon interior, product shelves, stylist techniques, happy client reveal. End with logo + tagline + offer.",
    audio: "Cinematic brand music — emotional, aspirational",
    cta: "Your first visit. Our lifetime mission. Book now 👇",
    badge: "💼 Marketing",
    color: "#1C1C1E",
    isMarketing: true
  },
  {
    id: 12,
    title: "Get Ready With Me: Bridal Hair",
    category: "Special Occasion",
    hook: "She's getting married in 3 hours. We have 90 minutes. Let's go.",
    description: "Real-time GRWM for a bridal client. Updo, accessories, final look. Emotional. Great for reach — brides and their families share this content widely.",
    audio: "Emotional, beautiful trending wedding audio",
    cta: "Book your bridal hair & beauty consultation 💍",
    badge: "👰 Occasion",
    color: "#D4837A"
  },
];

const gridStructure = [
  { pos: 1, type: "Reel", label: "Transformation Reel", color: "#D4837A", icon: "🎬" },
  { pos: 2, type: "Brand", label: "Quote / Mood", color: "#C9A96E", icon: "💛" },
  { pos: 3, type: "Educational", label: "Tip / Tutorial", color: "#8A8078", icon: "📚" },
  { pos: 4, type: "Marketing", label: "Offer / Promo", color: "#A07840", icon: "📣" },
  { pos: 5, type: "Reel", label: "BTS / ASMR Reel", color: "#D4837A", icon: "🎬" },
  { pos: 6, type: "Testimonial", label: "Client Feature", color: "#F2D6CC", icon: "🌸" },
  { pos: 7, type: "Reel", label: "Trend Reel", color: "#D4837A", icon: "🎬" },
  { pos: 8, type: "Brand", label: "Aesthetic / Mood", color: "#C9A96E", icon: "💛" },
  { pos: 9, type: "Educational", label: "Myth Bust / Tip", color: "#8A8078", icon: "📚" },
];

export default function LooksSalonCalendar() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div style={{
      fontFamily: "'Georgia', 'Times New Roman', serif",
      background: "#0E0D0C",
      minHeight: "100vh",
      color: "#FAF7F4",
      overflowX: "hidden",
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #1C1A17 0%, #0E0D0C 50%, #1A1208 100%)",
        borderBottom: "1px solid #C9A96E33",
        padding: "40px 24px 28px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
          background: "radial-gradient(ellipse at 50% 0%, #C9A96E18 0%, transparent 70%)",
          pointerEvents: "none"
        }} />
        <div style={{ fontSize: 11, letterSpacing: "0.3em", color: "#C9A96E", textTransform: "uppercase", marginBottom: 10, fontFamily: "Georgia, serif" }}>
          Social Media Strategy
        </div>
        <h1 style={{
          fontSize: "clamp(28px, 6vw, 44px)",
          fontWeight: "400",
          letterSpacing: "0.06em",
          margin: "0 0 6px",
          color: "#FAF7F4",
          fontFamily: "Georgia, serif",
        }}>
          LOOKS <span style={{ color: "#C9A96E" }}>SALON</span>
        </h1>
        <p style={{ color: "#8A8078", fontSize: 13, letterSpacing: "0.15em", margin: 0, textTransform: "uppercase" }}>
          June 2026 · Content Calendar
        </p>

        {/* Posting Schedule Badges */}
        <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 20, flexWrap: "wrap" }}>
          {["Monday", "Wednesday", "Saturday"].map(day => (
            <span key={day} style={{
              background: "#C9A96E20",
              border: "1px solid #C9A96E66",
              color: "#C9A96E",
              borderRadius: 20,
              padding: "5px 16px",
              fontSize: 11,
              letterSpacing: "0.12em",
              textTransform: "uppercase"
            }}>{day}</span>
          ))}
        </div>
      </div>

      {/* Tab Navigation */}
      <div style={{
        display: "flex",
        borderBottom: "1px solid #2A2520",
        background: "#141210",
        overflowX: "auto",
      }}>
        {tabs.map((tab, i) => (
          <button key={i} onClick={() => setActiveTab(i)} style={{
            flex: 1,
            minWidth: 110,
            padding: "16px 12px",
            background: "none",
            border: "none",
            borderBottom: activeTab === i ? "2px solid #C9A96E" : "2px solid transparent",
            color: activeTab === i ? "#C9A96E" : "#6B6058",
            fontSize: 12,
            letterSpacing: "0.06em",
            cursor: "pointer",
            fontFamily: "Georgia, serif",
            transition: "all 0.2s",
            whiteSpace: "nowrap",
          }}>{tab}</button>
        ))}
      </div>

      <div style={{ padding: "24px 16px", maxWidth: 900, margin: "0 auto" }}>

        {/* TAB 1 — CALENDAR */}
        {activeTab === 0 && (
          <div>
            <div style={{ marginBottom: 24 }}>
              <h2 style={{ fontSize: 13, letterSpacing: "0.2em", textTransform: "uppercase", color: "#C9A96E", marginBottom: 6, fontWeight: "400" }}>
                June 2026 — Posting Schedule
              </h2>
              <p style={{ color: "#6B6058", fontSize: 13, margin: 0, lineHeight: 1.6 }}>
                13 posts across Mon · Wed · Sat — themed for maximum engagement and brand consistency.
              </p>
            </div>

            {/* Legend */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 24 }}>
              {[
                { label: "Reel", color: "#D4837A" },
                { label: "Marketing", color: "#A07840" },
                { label: "Educational", color: "#8A8078" },
                { label: "Brand", color: "#C9A96E" },
                { label: "UGC / Client", color: "#F2D6CC", dark: true },
                { label: "BTS", color: "#6B6058" },
              ].map(item => (
                <span key={item.label} style={{
                  display: "flex", alignItems: "center", gap: 6,
                  fontSize: 11, color: item.dark ? "#1C1C1E" : "#FAF7F4",
                  background: item.color,
                  borderRadius: 4, padding: "3px 10px",
                  letterSpacing: "0.08em"
                }}>
                  {item.label}
                </span>
              ))}
            </div>

            {/* Calendar posts */}
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {postingDays.map((post, i) => (
                <div key={i} style={{
                  background: "#1A1714",
                  border: `1px solid ${post.color}40`,
                  borderLeft: `3px solid ${post.color}`,
                  borderRadius: 10,
                  padding: "16px 18px",
                  display: "flex",
                  gap: 14,
                  alignItems: "flex-start",
                }}>
                  <div style={{ minWidth: 100 }}>
                    <div style={{ fontSize: 10, color: post.color, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>{post.date}</div>
                    <span style={{
                      fontSize: 9,
                      letterSpacing: "0.08em",
                      background: `${post.color}25`,
                      color: post.color,
                      borderRadius: 3,
                      padding: "2px 7px",
                      textTransform: "uppercase"
                    }}>{post.type}</span>
                    {post.reel && (
                      <div style={{ marginTop: 5, fontSize: 9, color: "#D4837A", letterSpacing: "0.06em" }}>🎬 REEL</div>
                    )}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: "600", fontSize: 14, color: "#FAF7F4", marginBottom: 6, letterSpacing: "0.02em" }}>
                      {post.theme}
                    </div>
                    <div style={{ fontSize: 12, color: "#8A8078", lineHeight: 1.6, fontStyle: "italic" }}>
                      "{post.caption}"
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary stats */}
            <div style={{
              marginTop: 24, background: "#1A1714", borderRadius: 12,
              border: "1px solid #C9A96E33", padding: "20px",
              display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(100px, 1fr))", gap: 16
            }}>
              {[
                { stat: "13", label: "Total Posts" },
                { stat: "5", label: "Reels" },
                { stat: "3", label: "Marketing Posts" },
                { stat: "3", label: "Educational" },
                { stat: "Mon·Wed·Sat", label: "Posting Days" },
              ].map(item => (
                <div key={item.label} style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 22, color: "#C9A96E", fontFamily: "Georgia, serif" }}>{item.stat}</div>
                  <div style={{ fontSize: 10, color: "#6B6058", letterSpacing: "0.1em", textTransform: "uppercase", marginTop: 3 }}>{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2 — REEL IDEAS */}
        {activeTab === 1 && (
          <div>
            <div style={{ marginBottom: 24 }}>
              <h2 style={{ fontSize: 13, letterSpacing: "0.2em", textTransform: "uppercase", color: "#C9A96E", marginBottom: 6, fontWeight: "400" }}>
                12 Reel Ideas — Fresh for 2026
              </h2>
              <p style={{ color: "#6B6058", fontSize: 13, margin: 0, lineHeight: 1.6 }}>
                Each reel includes hook, format, audio suggestion, and CTA. The last card is your dedicated Marketing Reel.
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {reelIdeas.map((reel) => (
                <div key={reel.id} style={{
                  background: reel.isMarketing ? "linear-gradient(135deg, #1C1A17, #2A1F0E)" : "#1A1714",
                  border: `1px solid ${reel.color}50`,
                  borderRadius: 12,
                  overflow: "hidden",
                }}>
                  {/* Card header */}
                  <div style={{
                    background: `${reel.color}18`,
                    borderBottom: `1px solid ${reel.color}30`,
                    padding: "12px 18px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: 8,
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <span style={{
                        fontSize: 11, fontWeight: "700", letterSpacing: "0.06em",
                        color: "#1C1C1E", background: reel.color,
                        borderRadius: 4, padding: "2px 10px"
                      }}>#{reel.id}</span>
                      <span style={{ fontSize: 14, color: "#FAF7F4", fontWeight: "500" }}>{reel.title}</span>
                    </div>
                    <span style={{
                      fontSize: 9, letterSpacing: "0.08em",
                      color: reel.color, background: `${reel.color}20`,
                      border: `1px solid ${reel.color}50`,
                      borderRadius: 20, padding: "3px 10px"
                    }}>{reel.badge}</span>
                  </div>

                  {/* Card body */}
                  <div style={{ padding: "16px 18px" }}>
                    {/* Hook */}
                    <div style={{ marginBottom: 12 }}>
                      <div style={{ fontSize: 9, color: reel.color, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 5 }}>Opening Hook</div>
                      <div style={{
                        fontSize: 13, color: "#FAF7F4",
                        fontStyle: "italic", lineHeight: 1.5,
                        borderLeft: `2px solid ${reel.color}`,
                        paddingLeft: 12,
                      }}>"{reel.hook}"</div>
                    </div>

                    {/* Description */}
                    <div style={{ marginBottom: 12 }}>
                      <div style={{ fontSize: 9, color: "#6B6058", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 5 }}>Content Direction</div>
                      <div style={{ fontSize: 12, color: "#8A8078", lineHeight: 1.7 }}>{reel.description}</div>
                    </div>

                    {/* Audio + CTA */}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                      <div style={{ background: "#0E0D0C", borderRadius: 8, padding: "10px 12px" }}>
                        <div style={{ fontSize: 9, color: "#6B6058", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 4 }}>🎵 Audio</div>
                        <div style={{ fontSize: 11, color: "#8A8078", lineHeight: 1.5 }}>{reel.audio}</div>
                      </div>
                      <div style={{ background: `${reel.color}12`, borderRadius: 8, padding: "10px 12px", border: `1px solid ${reel.color}25` }}>
                        <div style={{ fontSize: 9, color: reel.color, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 4 }}>📲 CTA</div>
                        <div style={{ fontSize: 11, color: "#FAF7F4", lineHeight: 1.5 }}>{reel.cta}</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3 — GRID STRUCTURE */}
        {activeTab === 2 && (
          <div>
            <div style={{ marginBottom: 24 }}>
              <h2 style={{ fontSize: 13, letterSpacing: "0.2em", textTransform: "uppercase", color: "#C9A96E", marginBottom: 6, fontWeight: "400" }}>
                Instagram Grid Layout
              </h2>
              <p style={{ color: "#6B6058", fontSize: 13, margin: 0, lineHeight: 1.6 }}>
                Your grid reads in rows of 3. This pattern repeats every 9 posts — balancing Reels, Brand, Education, and Marketing visually.
              </p>
            </div>

            {/* Grid preview */}
            <div style={{
              background: "#1A1714", borderRadius: 14, padding: 20,
              border: "1px solid #2A2520", marginBottom: 24,
            }}>
              <div style={{ fontSize: 11, color: "#6B6058", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 14 }}>
                Grid Preview — Repeating Every 9 Posts
              </div>
              <div style={{
                display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 3,
                maxWidth: 320, margin: "0 auto",
              }}>
                {gridStructure.map((cell) => (
                  <div key={cell.pos} style={{
                    background: `${cell.color}30`,
                    border: `1px solid ${cell.color}60`,
                    borderRadius: 6,
                    aspectRatio: "1",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: 6,
                    cursor: "default",
                    transition: "transform 0.15s",
                  }}>
                    <div style={{ fontSize: 18, marginBottom: 4 }}>{cell.icon}</div>
                    <div style={{ fontSize: 8, color: cell.color, textAlign: "center", letterSpacing: "0.05em", lineHeight: 1.3, fontWeight: "600", textTransform: "uppercase" }}>
                      {cell.type}
                    </div>
                  </div>
                ))}
              </div>

              {/* Row labels */}
              <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 8 }}>
                {[
                  { row: "Row 1", desc: "Reel · Brand Quote · Educational Tip", note: "Hook attention → inspire → educate" },
                  { row: "Row 2", desc: "Marketing/Offer · Reel · Client Feature", note: "Convert → entertain → social proof" },
                  { row: "Row 3", desc: "Reel · Aesthetic Brand · Myth/Tip", note: "Trend reach → identity → value" },
                ].map(row => (
                  <div key={row.row} style={{
                    background: "#0E0D0C", borderRadius: 8, padding: "10px 14px",
                    display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 6
                  }}>
                    <div>
                      <span style={{ fontSize: 10, color: "#C9A96E", letterSpacing: "0.08em", textTransform: "uppercase" }}>{row.row} — </span>
                      <span style={{ fontSize: 12, color: "#FAF7F4" }}>{row.desc}</span>
                    </div>
                    <span style={{ fontSize: 10, color: "#6B6058", fontStyle: "italic" }}>{row.note}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Content mix breakdown */}
            <div style={{
              background: "#1A1714", borderRadius: 14, padding: 20,
              border: "1px solid #2A2520", marginBottom: 24
            }}>
              <div style={{ fontSize: 11, color: "#6B6058", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 16 }}>
                Content Mix — Per 9 Posts
              </div>
              {[
                { type: "Reels", count: 3, pct: 33, color: "#D4837A", desc: "Transformation · ASMR · Trend" },
                { type: "Educational", count: 2, pct: 22, color: "#8A8078", desc: "Tips · Myth busting · How-to" },
                { type: "Brand / Aesthetic", count: 2, pct: 22, color: "#C9A96E", desc: "Quotes · Mood · Identity" },
                { type: "Marketing", count: 1, pct: 11, color: "#A07840", desc: "Offers · Promotions · CTAs" },
                { type: "Client Feature", count: 1, pct: 11, color: "#F2D6CC", desc: "UGC · Testimonials · Results" },
              ].map(item => (
                <div key={item.type} style={{ marginBottom: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{
                        width: 8, height: 8, borderRadius: "50%", background: item.color,
                        display: "inline-block", flexShrink: 0
                      }} />
                      <span style={{ fontSize: 13, color: "#FAF7F4" }}>{item.type}</span>
                      <span style={{ fontSize: 11, color: "#6B6058" }}>— {item.desc}</span>
                    </div>
                    <span style={{ fontSize: 11, color: item.color }}>{item.pct}%</span>
                  </div>
                  <div style={{ background: "#0E0D0C", borderRadius: 4, height: 4, overflow: "hidden" }}>
                    <div style={{
                      width: `${item.pct}%`, height: "100%",
                      background: item.color, borderRadius: 4,
                    }} />
                  </div>
                </div>
              ))}
            </div>

            {/* Grid tips */}
            <div style={{
              background: "#C9A96E10", borderRadius: 14, padding: 20,
              border: "1px solid #C9A96E30",
            }}>
              <div style={{ fontSize: 11, color: "#C9A96E", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 14 }}>
                ✦ Grid Design Rules for Looks Salon
              </div>
              {[
                "Use a consistent warm filter — golden tones, soft beige backgrounds to match brand palette.",
                "Every Reel thumbnail must show a face or dramatic transformation to maximise click-through.",
                "Alternate between dark studio shots and bright natural-light shots for visual rhythm.",
                "Brand quote posts should always use minimal text on a rich textured background.",
                "Never post two Reels or two Marketing posts side by side — always separate them.",
                "Use your logo watermark in the same corner position on every post — bottom right.",
              ].map((tip, i) => (
                <div key={i} style={{
                  display: "flex", gap: 10, alignItems: "flex-start",
                  marginBottom: i < 5 ? 10 : 0
                }}>
                  <span style={{ color: "#C9A96E", fontSize: 12, marginTop: 1, flexShrink: 0 }}>→</span>
                  <span style={{ fontSize: 12, color: "#8A8078", lineHeight: 1.6 }}>{tip}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{
        textAlign: "center", padding: "24px",
        borderTop: "1px solid #1E1C18",
        color: "#3D3830", fontSize: 10, letterSpacing: "0.1em"
      }}>
        LOOKS SALON · JUNE 2026 · SOCIAL MEDIA STRATEGY · PREPARED BY AI SOCIAL MANAGER
      </div>
    </div>
  );
}
