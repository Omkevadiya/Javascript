import { useState, useEffect, useRef, useCallback } from "react";

// ─── REAL DATA FROM Sequence_01.json ────────────────────────────────────────
const WORDS = [{"text":"I","start":0,"dur":0.141,"eos":false},{"text":"made","start":0.141,"dur":0.2,"eos":false},{"text":"over","start":0.341,"dur":0.2,"eos":false},{"text":"$30,000","start":0.541,"dur":1,"eos":false},{"text":"in","start":1.541,"dur":0.16,"eos":false},{"text":"less","start":1.701,"dur":0.16,"eos":false},{"text":"than","start":1.861,"dur":0.16,"eos":false},{"text":"24","start":2.061,"dur":0.34,"eos":false},{"text":"hours,","start":2.401,"dur":0.34,"eos":false},{"text":"trading","start":2.741,"dur":0.48,"eos":false},{"text":"silver","start":3.221,"dur":0.44,"eos":false},{"text":"and","start":3.661,"dur":0.28,"eos":false},{"text":"gold","start":3.941,"dur":0.36,"eos":false},{"text":"this","start":4.301,"dur":0.16,"eos":false},{"text":"year.","start":4.461,"dur":0.343,"eos":true},{"text":"if","start":4.986,"dur":0.16,"eos":false},{"text":"I'm","start":5.146,"dur":0.16,"eos":false},{"text":"being","start":5.306,"dur":0.24,"eos":false},{"text":"honest","start":5.586,"dur":0.24,"eos":false},{"text":"with","start":5.826,"dur":0.16,"eos":false},{"text":"you,","start":5.986,"dur":0.2,"eos":false},{"text":"I","start":6.186,"dur":0.12,"eos":false},{"text":"kind","start":6.346,"dur":0.16,"eos":false},{"text":"of","start":6.506,"dur":0.08,"eos":false},{"text":"hate","start":6.626,"dur":0.2,"eos":false},{"text":"myself","start":6.826,"dur":0.4,"eos":false},{"text":"for","start":7.226,"dur":0.16,"eos":false},{"text":"using","start":7.386,"dur":0.28,"eos":false},{"text":"PNL","start":7.706,"dur":0.48,"eos":false},{"text":"as","start":8.186,"dur":0.16,"eos":false},{"text":"a","start":8.346,"dur":0.08,"eos":false},{"text":"hook","start":8.426,"dur":0.2,"eos":false},{"text":"for","start":8.626,"dur":0.16,"eos":false},{"text":"the","start":8.786,"dur":0.12,"eos":false},{"text":"video,","start":8.906,"dur":0.28,"eos":false},{"text":"but","start":9.186,"dur":0.16,"eos":false},{"text":"I","start":9.346,"dur":0.2,"eos":false},{"text":"just","start":9.546,"dur":0.2,"eos":false},{"text":"knew","start":9.746,"dur":0.4,"eos":false},{"text":"that","start":10.186,"dur":0.2,"eos":false},{"text":"would","start":10.386,"dur":0.16,"eos":false},{"text":"make","start":10.546,"dur":0.2,"eos":false},{"text":"people","start":10.746,"dur":0.32,"eos":false},{"text":"don't","start":11.422,"dur":0.2,"eos":false},{"text":"make","start":11.622,"dur":0.16,"eos":false},{"text":"the","start":11.782,"dur":0.08,"eos":false},{"text":"most","start":11.862,"dur":0.2,"eos":false},{"text":"amount","start":12.062,"dur":0.24,"eos":false},{"text":"of","start":12.302,"dur":0.08,"eos":false},{"text":"money","start":12.382,"dur":0.2,"eos":false},{"text":"trading.","start":12.582,"dur":0.32,"eos":true},{"text":"There's","start":12.902,"dur":0.2,"eos":false},{"text":"people","start":13.102,"dur":0.24,"eos":false},{"text":"that","start":13.342,"dur":0.12,"eos":false},{"text":"make","start":13.462,"dur":0.24,"eos":false},{"text":"a","start":13.702,"dur":0.08,"eos":false},{"text":"lot","start":13.782,"dur":0.16,"eos":false},{"text":"more","start":13.942,"dur":0.16,"eos":false},{"text":"than","start":14.102,"dur":0.16,"eos":false},{"text":"I","start":14.262,"dur":0.2,"eos":false},{"text":"do,","start":14.462,"dur":0.12,"eos":false},{"text":"and","start":14.582,"dur":0.16,"eos":false},{"text":"people","start":14.742,"dur":0.2,"eos":false},{"text":"that","start":14.942,"dur":0.16,"eos":false},{"text":"made","start":15.102,"dur":0.24,"eos":false},{"text":"more","start":15.342,"dur":0.2,"eos":false},{"text":"on","start":15.542,"dur":0.12,"eos":false},{"text":"this","start":15.662,"dur":0.16,"eos":false},{"text":"trade","start":15.822,"dur":0.28,"eos":false},{"text":"than","start":16.102,"dur":0.2,"eos":false},{"text":"I","start":16.302,"dur":0.16,"eos":false},{"text":"But","start":16.617,"dur":0.248,"eos":false},{"text":"darn","start":16.864,"dur":0.24,"eos":false},{"text":"it,","start":17.104,"dur":0.12,"eos":false},{"text":"that's","start":17.264,"dur":0.2,"eos":false},{"text":"not","start":17.464,"dur":0.16,"eos":false},{"text":"going","start":17.624,"dur":0.16,"eos":false},{"text":"to","start":17.784,"dur":0.12,"eos":false},{"text":"stop","start":17.904,"dur":0.2,"eos":false},{"text":"me","start":18.104,"dur":0.12,"eos":false},{"text":"from","start":18.224,"dur":0.28,"eos":false},{"text":"talking","start":18.504,"dur":0.28,"eos":false},{"text":"about","start":18.784,"dur":0.24,"eos":false},{"text":"it.","start":19.024,"dur":0.2,"eos":true},{"text":"That's","start":19.224,"dur":0.24,"eos":false},{"text":"a","start":19.464,"dur":0.12,"eos":false},{"text":"pacifier","start":19.584,"dur":0.48,"eos":false},{"text":"in","start":20.064,"dur":0.12,"eos":false},{"text":"my","start":20.184,"dur":0.12,"eos":false},{"text":"pocket.","start":20.304,"dur":0.617,"eos":true},{"text":"you're","start":20.985,"dur":0.16,"eos":false},{"text":"new","start":21.145,"dur":0.12,"eos":false},{"text":"to","start":21.265,"dur":0.12,"eos":false},{"text":"the","start":21.385,"dur":0.08,"eos":false},{"text":"channel,","start":21.465,"dur":0.24,"eos":false},{"text":"my","start":21.705,"dur":0.12,"eos":false},{"text":"name","start":21.825,"dur":0.16,"eos":false},{"text":"is","start":21.985,"dur":0.08,"eos":false},{"text":"Will","start":22.065,"dur":0.2,"eos":false},{"text":"Johnson.","start":22.265,"dur":0.35,"eos":true},{"text":"I'm","start":22.625,"dur":0.2,"eos":false},{"text":"a","start":22.825,"dur":0.12,"eos":false},{"text":"former","start":22.945,"dur":0.28,"eos":false},{"text":"professional","start":23.225,"dur":0.52,"eos":false},{"text":"Call","start":23.745,"dur":0.24,"eos":false},{"text":"of","start":23.985,"dur":0.12,"eos":false},{"text":"Duty","start":24.105,"dur":0.24,"eos":false},{"text":"player","start":24.345,"dur":0.2,"eos":false},{"text":"who's","start":24.545,"dur":0.24,"eos":false},{"text":"been","start":24.785,"dur":0.16,"eos":false},{"text":"actively","start":24.985,"dur":0.4,"eos":false},{"text":"trading","start":25.385,"dur":0.36,"eos":false},{"text":"markets","start":25.745,"dur":0.4,"eos":false},{"text":"for","start":26.145,"dur":0.2,"eos":false},{"text":"13","start":26.345,"dur":0.48,"eos":false},{"text":"years.","start":26.825,"dur":0.536,"eos":true}];

// KEY OVERLAY MOMENTS — from real segment timestamps
const OVERLAYS = [
  // HOOK / INTRO
  { start: 0,     end: 4.8,   type: "HOOK_STAT",    data: { num: "$30,000", sub: "in under 24 hours", context: "Trading Silver & Gold" } },
  { start: 4.98,  end: 11.4,  type: "HONEST_ADMIT", data: { text: "I kind of hate myself for using PNL as a hook..." } },
  { start: 20.98, end: 27.4,  type: "LOWER_THIRD",  data: { name: "Will Johnson", role: "Trader · 13 Years · Ex-Pro COD Player" } },
  // CONCEPT CARDS
  { start: 45.3,  end: 60.5,  type: "CHAPTER",      data: { num: "01", title: "THE SETUP", sub: "Physical supply shortage in metals markets" } },
  { start: 76.68, end: 80.0,  type: "PUNCH_WORD",   data: { text: "WRONG.", color: "#FF3D00" } },
  { start: 81.28, end: 97.4,  type: "SUPER",        data: { label: "THE STRATEGY", text: "I was shorting the whole time — betting it would go back down." } },
  { start: 113.98,end: 134.0, type: "CHAPTER",      data: { num: "02", title: "PARABOLIC TOPS", sub: "The only reliable setup in all of markets" } },
  { start: 172.97,end: 181.0, type: "RULE_CARD",    data: { text: "Something goes up too much, too fast — it comes back down real fast.", label: "THE CORE THESIS" } },
  { start: 191.39,end: 195.4, type: "CONCEPT_SPLIT",data: { left: "NORMAL LIQUIDITY", right: "FORCED LIQUIDITY", leftSub: "Rational decisions", rightSub: "Margin calls. Gamma squeezes. Max loss." } },
  { start: 325.06,end: 358.0, type: "CHAPTER",      data: { num: "03", title: "THE SCIENCE", sub: "Price acceleration + volume acceleration + deviation" } },
  { start: 568.4, end: 598.9, type: "CHAPTER",      data: { num: "04", title: "THE TRADE", sub: "SLV December 26–27 · Original short at $70" } },
  { start: 635.84,end: 647.0, type: "LOSS_CARD",    data: { amount: "-$15,000", context: "Cut at $85–86. Front-side paper cut.", label: "THE LOSS" } },
  { start: 793.13,end: 800.0, type: "PUNCH_WORD",   data: { text: "The end of the world is the BEAR CASE.", color: "#FF3D00" } },
  { start: 888.37,end: 898.0, type: "RULE_CARD",    data: { text: "When you have pocket aces — you shove.", label: "THE MINDSET" } },
  { start: 964.2, end: 975.0, type: "QUOTE_CARD",   data: { text: "People trade their cash for experience. The people with experience take the cash.", attr: "Will Johnson" } },
  { start: 975.0, end: 986.0, type: "LOWER_THIRD",  data: { name: "Will Johnson", role: "greenWallStreet · Active Trader · 13 Years" } },
];

// Group words into caption lines (max 5 words, split on eos)
function buildCaptionLines(words) {
  const lines = [];
  let line = [];
  for (const w of words) {
    line.push(w);
    if (w.eos || line.length >= 6) {
      lines.push({
        words: line,
        start: line[0].start,
        end: line[line.length - 1].start + line[line.length - 1].dur,
      });
      line = [];
    }
  }
  if (line.length) {
    lines.push({ words: line, start: line[0].start, end: line[line.length-1].start + line[line.length-1].dur });
  }
  return lines;
}
const CAPTION_LINES = buildCaptionLines(WORDS);

// ─── STYLES ──────────────────────────────────────────────────────────────────
const injectCSS = () => {
  if (document.getElementById("wj-styles")) return;
  const s = document.createElement("style");
  s.id = "wj-styles";
  s.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;600;700;900&family=Barlow:wght@300;400;500;600&family=Courier+Prime:wght@400;700&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin:0; padding:0; }

    :root {
      --gold: #D4A017;
      --silver: #B8C5CC;
      --red: #FF3D00;
      --green: #00C853;
      --dark: #0C0D0F;
      --panel: #13151A;
      --border: #1E2128;
      --text: #EEF0F2;
      --muted: #4A5060;
      --display: 'Barlow Condensed', sans-serif;
      --body: 'Barlow', sans-serif;
      --mono: 'Courier Prime', monospace;
    }

    @keyframes fadeUp {
      from { opacity:0; transform:translateY(12px); }
      to   { opacity:1; transform:translateY(0); }
    }
    @keyframes fadeDown {
      from { opacity:0; transform:translateY(-12px); }
      to   { opacity:1; transform:translateY(0); }
    }
    @keyframes slideRight {
      from { opacity:0; transform:translateX(-20px); }
      to   { opacity:1; transform:translateX(0); }
    }
    @keyframes slideLeft {
      from { opacity:0; transform:translateX(20px); }
      to   { opacity:1; transform:translateX(0); }
    }
    @keyframes scaleUp {
      from { opacity:0; transform:scale(0.82); }
      to   { opacity:1; transform:scale(1); }
    }
    @keyframes lineSweep {
      from { width:0; }
      to   { width:100%; }
    }
    @keyframes pulseDot {
      0%,100% { opacity:1; transform:scale(1); }
      50% { opacity:0.5; transform:scale(0.7); }
    }
    @keyframes wordPop {
      0%   { opacity:0; transform:translateY(6px) scale(0.95); }
      60%  { transform:translateY(-1px) scale(1.02); }
      100% { opacity:1; transform:translateY(0) scale(1); }
    }
    @keyframes highlightFlash {
      0%   { background-color: transparent; }
      30%  { background-color: rgba(212,160,23,0.3); }
      100% { background-color: transparent; }
    }
    @keyframes ticker {
      from { transform:translateX(0); }
      to   { transform:translateX(-50%); }
    }
    @keyframes chartDraw {
      from { stroke-dashoffset:600; }
      to   { stroke-dashoffset:0; }
    }
    @keyframes numberCount {
      from { opacity:0; transform:translateY(100%) scale(0.8); }
      to   { opacity:1; transform:translateY(0) scale(1); }
    }
  `;
  document.head.appendChild(s);
};

// ─── HELPER: format time ─────────────────────────────────────────────────────
const fmt = (s) => {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  const ms = Math.floor((s % 1) * 10);
  return `${String(m).padStart(2,"0")}:${String(sec).padStart(2,"0")}.${ms}`;
};

// ─── OVERLAY RENDERERS ───────────────────────────────────────────────────────

function HookStat({ data }) {
  return (
    <div style={{
      position:"absolute", top:"50%", left:"50%",
      transform:"translate(-50%,-50%)",
      textAlign:"center", animation:"scaleUp 0.5s cubic-bezier(.16,1,.3,1) both",
    }}>
      <div style={{
        fontFamily:"var(--mono)", fontSize:11, letterSpacing:"0.2em",
        color:"var(--gold)", marginBottom:8, textTransform:"uppercase",
      }}>{data.context}</div>
      <div style={{
        fontFamily:"var(--display)", fontSize:"clamp(72px,14vw,120px)",
        fontWeight:900, color:"#fff", lineHeight:0.9,
        textShadow:"0 0 60px rgba(212,160,23,0.4)",
        animation:"numberCount 0.6s cubic-bezier(.16,1,.3,1) 0.1s both",
      }}>{data.num}</div>
      <div style={{
        fontFamily:"var(--display)", fontSize:28, fontWeight:700,
        color:"var(--gold)", letterSpacing:"0.1em",
        animation:"fadeUp 0.4s ease 0.4s both",
      }}>{data.sub.toUpperCase()}</div>
    </div>
  );
}

function LowerThird({ data }) {
  return (
    <div style={{
      position:"absolute", bottom:48, left:36,
      animation:"slideRight 0.4s cubic-bezier(.16,1,.3,1) both",
    }}>
      <div style={{
        display:"flex", alignItems:"stretch", gap:0,
        filter:"drop-shadow(0 4px 20px rgba(0,0,0,0.8))",
      }}>
        <div style={{ width:4, background:"var(--gold)" }} />
        <div style={{ background:"rgba(12,13,15,0.92)", padding:"10px 18px 10px 14px" }}>
          <div style={{
            fontFamily:"var(--display)", fontSize:22, fontWeight:900,
            color:"#fff", letterSpacing:"0.05em", lineHeight:1,
          }}>{data.name.toUpperCase()}</div>
          <div style={{
            fontFamily:"var(--body)", fontSize:11, color:"var(--gold)",
            letterSpacing:"0.15em", marginTop:3, textTransform:"uppercase",
          }}>{data.role}</div>
        </div>
      </div>
    </div>
  );
}

function ChapterCard({ data }) {
  return (
    <div style={{
      position:"absolute", top:"50%", left:"50%",
      transform:"translate(-50%,-50%)",
      width:"min(560px, 90%)", animation:"fadeUp 0.5s cubic-bezier(.16,1,.3,1) both",
    }}>
      <div style={{
        fontFamily:"var(--mono)", fontSize:10, color:"var(--muted)",
        letterSpacing:"0.2em", marginBottom:16,
      }}>CHAPTER {data.num}</div>
      <div style={{
        height:2, background:"var(--gold)",
        animation:"lineSweep 0.6s ease 0.1s both", marginBottom:20,
      }} />
      <div style={{
        fontFamily:"var(--display)", fontSize:"clamp(40px,8vw,72px)",
        fontWeight:900, color:"#fff", lineHeight:0.95, letterSpacing:"0.03em",
      }}>{data.title}</div>
      <div style={{
        fontFamily:"var(--body)", fontSize:15, color:"var(--silver)",
        marginTop:14, lineHeight:1.5,
        animation:"fadeUp 0.4s ease 0.3s both",
      }}>{data.sub}</div>
    </div>
  );
}

function PunchWord({ data }) {
  return (
    <div style={{
      position:"absolute", top:"50%", left:"50%",
      transform:"translate(-50%,-50%)",
      textAlign:"center",
    }}>
      <div style={{
        fontFamily:"var(--display)", fontSize:"clamp(48px,10vw,96px)",
        fontWeight:900, color:data.color || "#fff",
        letterSpacing:"0.04em", lineHeight:1,
        textShadow:`0 0 80px ${data.color || "#fff"}60`,
        animation:"scaleUp 0.35s cubic-bezier(.16,1,.3,1) both",
      }}>{data.text}</div>
    </div>
  );
}

function RuleCard({ data }) {
  return (
    <div style={{
      position:"absolute", bottom:72, left:"50%",
      transform:"translateX(-50%)",
      width:"min(600px,92%)",
      animation:"fadeUp 0.5s cubic-bezier(.16,1,.3,1) both",
    }}>
      <div style={{
        background:"rgba(12,13,15,0.94)",
        borderLeft:"4px solid var(--gold)",
        padding:"18px 22px",
      }}>
        <div style={{
          fontFamily:"var(--mono)", fontSize:9, color:"var(--gold)",
          letterSpacing:"0.2em", marginBottom:8, textTransform:"uppercase",
        }}>{data.label}</div>
        <div style={{
          fontFamily:"var(--display)", fontSize:22, fontWeight:700,
          color:"#fff", lineHeight:1.3,
        }}>{data.text}</div>
      </div>
    </div>
  );
}

function ConceptSplit({ data }) {
  return (
    <div style={{
      position:"absolute", top:"50%", left:"50%",
      transform:"translate(-50%,-50%)",
      display:"flex", gap:2, width:"min(700px,94%)",
    }}>
      {[
        { label: data.left, sub: data.leftSub, color:"var(--silver)", delay:"0s" },
        { label: data.right, sub: data.rightSub, color:"var(--red)", delay:"0.12s" },
      ].map((side, i) => (
        <div key={i} style={{
          flex:1, background:"rgba(12,13,15,0.93)",
          padding:"24px 20px", textAlign:"center",
          borderTop:`3px solid ${side.color}`,
          animation:`fadeUp 0.45s cubic-bezier(.16,1,.3,1) ${side.delay} both`,
        }}>
          <div style={{
            fontFamily:"var(--display)", fontSize:"clamp(18px,3vw,28px)",
            fontWeight:900, color:side.color, letterSpacing:"0.05em", lineHeight:1,
          }}>{side.label}</div>
          <div style={{
            fontFamily:"var(--body)", fontSize:12, color:"var(--muted)",
            marginTop:8, lineHeight:1.4,
          }}>{side.sub}</div>
        </div>
      ))}
    </div>
  );
}

function LossCard({ data }) {
  return (
    <div style={{
      position:"absolute", top:"50%", left:"50%",
      transform:"translate(-50%,-50%)",
      textAlign:"center", animation:"scaleUp 0.5s cubic-bezier(.16,1,.3,1) both",
    }}>
      <div style={{
        fontFamily:"var(--mono)", fontSize:10, color:"var(--red)",
        letterSpacing:"0.2em", marginBottom:10, textTransform:"uppercase",
      }}>{data.label}</div>
      <div style={{
        fontFamily:"var(--display)", fontSize:"clamp(64px,13vw,110px)",
        fontWeight:900, color:"var(--red)", lineHeight:0.9,
        textShadow:"0 0 60px rgba(255,61,0,0.35)",
      }}>{data.amount}</div>
      <div style={{
        fontFamily:"var(--body)", fontSize:14, color:"var(--muted)",
        marginTop:12, lineHeight:1.5,
        animation:"fadeUp 0.4s ease 0.35s both",
      }}>{data.context}</div>
    </div>
  );
}

function QuoteCard({ data }) {
  return (
    <div style={{
      position:"absolute", bottom:64, left:"50%",
      transform:"translateX(-50%)",
      width:"min(640px,92%)",
      animation:"fadeUp 0.5s cubic-bezier(.16,1,.3,1) both",
    }}>
      <div style={{
        background:"rgba(12,13,15,0.95)",
        padding:"20px 24px",
        borderBottom:"2px solid var(--gold)",
      }}>
        <div style={{
          fontFamily:"var(--display)", fontSize:20, fontWeight:600,
          color:"#fff", lineHeight:1.4, fontStyle:"italic",
        }}>"{data.text}"</div>
        <div style={{
          fontFamily:"var(--mono)", fontSize:10, color:"var(--gold)",
          letterSpacing:"0.15em", marginTop:12,
          textTransform:"uppercase",
        }}>— {data.attr}</div>
      </div>
    </div>
  );
}

function HonestAdmit({ data }) {
  return (
    <div style={{
      position:"absolute", bottom:72, left:36, right:36,
      animation:"slideRight 0.45s cubic-bezier(.16,1,.3,1) both",
    }}>
      <div style={{
        background:"rgba(19,21,26,0.92)",
        border:"1px solid var(--border)", padding:"14px 18px",
        maxWidth:460,
      }}>
        <div style={{
          fontFamily:"var(--mono)", fontSize:9, color:"var(--muted)",
          letterSpacing:"0.15em", marginBottom:6,
        }}>WILL JOHNSON — DIRECT ADDRESS</div>
        <div style={{
          fontFamily:"var(--body)", fontSize:14, color:"var(--silver)",
          lineHeight:1.5, fontStyle:"italic",
        }}>{data.text}</div>
      </div>
    </div>
  );
}

function SuperCard({ data }) {
  return (
    <div style={{
      position:"absolute", bottom:72, left:"50%",
      transform:"translateX(-50%)",
      width:"min(580px,92%)",
      animation:"fadeUp 0.4s cubic-bezier(.16,1,.3,1) both",
    }}>
      <div style={{
        background:"var(--gold)", padding:"12px 20px",
      }}>
        <div style={{
          fontFamily:"var(--mono)", fontSize:9, letterSpacing:"0.2em",
          color:"rgba(0,0,0,0.5)", marginBottom:4, textTransform:"uppercase",
        }}>{data.label}</div>
        <div style={{
          fontFamily:"var(--display)", fontSize:20, fontWeight:900,
          color:"#000", lineHeight:1.25,
        }}>{data.text}</div>
      </div>
    </div>
  );
}

// ─── KINETIC WORD CAPTIONS ───────────────────────────────────────────────────
function KineticCaptions({ currentTime, words }) {
  // Find current line
  const lineIdx = CAPTION_LINES.findIndex(
    l => currentTime >= l.start && currentTime < l.end
  );
  if (lineIdx < 0) return null;

  const line = CAPTION_LINES[lineIdx];
  const prevLine = lineIdx > 0 ? CAPTION_LINES[lineIdx - 1] : null;

  // Decide word style — some words get special treatment
  const HIGHLIGHT_WORDS = new Set([
    "$30,000","silver","gold","PNL","hook","13","wrong","Wrong",
    "parabolic","forced","liquidity","timing","pocket","aces","shove",
    "dead","experience","cash","paper","cut","short","short."
  ]);

  return (
    <div style={{
      position:"absolute", bottom:36, left:0, right:0,
      display:"flex", flexDirection:"column", alignItems:"center",
      gap:2, pointerEvents:"none",
    }}>
      {/* Previous line — faded */}
      {prevLine && (
        <div style={{
          display:"flex", flexWrap:"wrap", justifyContent:"center",
          gap:"0 6px", opacity:0.25,
        }}>
          {prevLine.words.map((w,i) => (
            <span key={i} style={{
              fontFamily:"var(--display)", fontSize:20, fontWeight:700,
              color:"#fff", letterSpacing:"0.03em",
              textShadow:"0 2px 8px rgba(0,0,0,0.9)",
            }}>{w.text}</span>
          ))}
        </div>
      )}

      {/* Current line — word-by-word highlight */}
      <div style={{
        display:"flex", flexWrap:"wrap", justifyContent:"center",
        gap:"0 8px",
      }}>
        {line.words.map((w, i) => {
          const isActive = currentTime >= w.start && currentTime < w.start + w.dur + 0.05;
          const isPast   = currentTime >= w.start + w.dur + 0.05;
          const isHighlight = HIGHLIGHT_WORDS.has(w.text.replace(/[.,!?]/g,""));

          return (
            <span key={i} style={{
              fontFamily:"var(--display)",
              fontSize: isHighlight ? 30 : 26,
              fontWeight: isHighlight ? 900 : 700,
              color: isActive
                ? (isHighlight ? "var(--gold)" : "#fff")
                : isPast
                  ? "rgba(255,255,255,0.5)"
                  : "rgba(255,255,255,0.2)",
              letterSpacing:"0.02em",
              textShadow: isActive
                ? "0 0 20px rgba(212,160,23,0.5), 0 2px 12px rgba(0,0,0,1)"
                : "0 2px 8px rgba(0,0,0,0.9)",
              transition:"color 0.06s ease, font-size 0.1s ease",
              display:"inline-block",
              transform: isActive ? "translateY(-1px)" : "none",
            }}>{w.text}</span>
          );
        })}
      </div>
    </div>
  );
}

// ─── PARABOLIC CHART ─────────────────────────────────────────────────────────
function ParabolicChart({ visible }) {
  const width = 320, height = 160;
  const points = Array.from({length:60}, (_,i) => {
    const x = (i / 59) * width;
    const y = height - (Math.exp(i * 0.08) / Math.exp(59 * 0.08)) * (height - 20) - 10;
    return `${x},${y}`;
  }).join(" ");

  // Crash after peak
  const crash = Array.from({length:20}, (_,i) => {
    const x = width + (i / 19) * (width * 0.3);
    const y = 10 + (i / 19) * (height - 20);
    return `${x},${y}`;
  }).join(" ");

  return visible ? (
    <div style={{
      position:"absolute", bottom:90, right:36,
      background:"rgba(12,13,15,0.95)", border:"1px solid var(--border)",
      padding:"14px 16px",
      animation:"slideLeft 0.5s cubic-bezier(.16,1,.3,1) both",
    }}>
      <div style={{
        fontFamily:"var(--mono)", fontSize:9, color:"var(--gold)",
        letterSpacing:"0.15em", marginBottom:10,
      }}>SLV — PARABOLIC MOVE</div>
      <svg width={width} height={height} style={{display:"block"}}>
        {/* Grid */}
        {[0.25,0.5,0.75,1].map(v => (
          <line key={v} x1={0} y1={height*v} x2={width} y2={height*v}
            stroke="#1E2128" strokeWidth={1} />
        ))}
        {/* Price line */}
        <polyline points={points} fill="none" stroke="var(--silver)" strokeWidth={2}
          strokeDasharray="600" strokeDashoffset="600"
          style={{ animation: visible ? "chartDraw 1.2s ease 0.2s both" : "none" }} />
        {/* Crash */}
        <polyline points={crash} fill="none" stroke="var(--red)" strokeWidth={2}
          strokeDasharray="300" strokeDashoffset="300"
          style={{ animation: visible ? "chartDraw 0.8s ease 1.2s both" : "none" }} />
        {/* Peak label */}
        <circle cx={width} cy={10} r={4} fill="var(--gold)"
          style={{ animation: visible ? "fadeUp 0.3s ease 1.0s both" : "none" }} />
        <text x={width-4} y={8} textAnchor="end" fill="var(--gold)"
          fontFamily="var(--mono)" fontSize={9}>PEAK</text>
        {/* Short entry marker */}
        <circle cx={width*0.82} cy={height*0.15} r={3} fill="var(--red)" />
        <text x={width*0.82+5} y={height*0.15+4} fill="var(--red)"
          fontFamily="var(--mono)" fontSize={8}>SHORT @70</text>
      </svg>
      <div style={{
        display:"flex", gap:12, marginTop:8,
      }}>
        {[["var(--silver)","Trend"],["var(--gold)","Peak"],["var(--red)","Crash"]].map(([c,l]) => (
          <div key={l} style={{ display:"flex", alignItems:"center", gap:4 }}>
            <div style={{ width:12, height:2, background:c }} />
            <span style={{ fontFamily:"var(--mono)", fontSize:8, color:"var(--muted)" }}>{l}</span>
          </div>
        ))}
      </div>
    </div>
  ) : null;
}

// ─── TICKER TAPE ─────────────────────────────────────────────────────────────
function Ticker() {
  const items = ["SLV +$30K IN 24 HRS","SILVER: PARABOLIC TOP CONFIRMED","GOLD FORCED LIQUIDATION EVENT","SHORT SIDE: TIMING IS EVERYTHING","NORMAL LIQ vs FORCED LIQ","PARABOLA = PREDICTABLE OUTCOME","PAPER CUT → CATCH THE MEAT"];
  const text = [...items,...items].map(i => `◆ ${i}`).join("   ");
  return (
    <div style={{
      position:"absolute", bottom:0, left:0, right:0,
      background:"rgba(12,13,15,0.95)", borderTop:"1px solid var(--border)",
      overflow:"hidden", height:28,
    }}>
      <div style={{
        display:"inline-block", whiteSpace:"nowrap",
        animation:"ticker 28s linear infinite",
        fontFamily:"var(--mono)", fontSize:10, letterSpacing:"0.12em",
        color:"var(--gold)", lineHeight:"28px", paddingLeft:"50%",
      }}>{text}&nbsp;&nbsp;&nbsp;{text}</div>
    </div>
  );
}

// ─── TIMELINE TRACK ──────────────────────────────────────────────────────────
function Timeline({ currentTime, duration, overlays, onSeek }) {
  const ref = useRef(null);
  const pct = (currentTime / duration) * 100;

  const handleClick = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const t = ((e.clientX - rect.left) / rect.width) * duration;
    onSeek(Math.max(0, Math.min(duration, t)));
  };

  return (
    <div ref={ref} onClick={handleClick} style={{
      position:"relative", height:40, background:"var(--panel)",
      borderTop:"1px solid var(--border)", cursor:"pointer",
      flexShrink:0,
    }}>
      {/* Overlay markers */}
      {overlays.map((o, i) => (
        <div key={i} style={{
          position:"absolute", top:4,
          left:`${(o.start / duration) * 100}%`,
          width:`${((o.end - o.start) / duration) * 100}%`,
          height:8,
          background: o.type === "CHAPTER" ? "var(--gold)"
            : o.type === "PUNCH_WORD" ? "var(--red)"
            : o.type === "LOSS_CARD" ? "rgba(255,61,0,0.5)"
            : o.type === "LOWER_THIRD" ? "var(--silver)"
            : "rgba(212,160,23,0.35)",
          borderRadius:2, opacity:0.8,
        }} title={o.type} />
      ))}
      {/* Caption word marks */}
      <div style={{
        position:"absolute", bottom:4, left:0, right:0, height:6,
        background:"linear-gradient(90deg, var(--muted) 0%, transparent 100%)",
        opacity:0.15,
      }} />
      {/* Playhead */}
      <div style={{
        position:"absolute", top:0, bottom:0, left:`${pct}%`,
        width:2, background:"#fff", zIndex:2,
        transform:"translateX(-1px)",
      }}>
        <div style={{
          width:10, height:10, background:"#fff", borderRadius:"50%",
          position:"absolute", top:0, left:-4,
        }} />
      </div>
      {/* Legend */}
      <div style={{
        position:"absolute", top:16, left:8,
        display:"flex", gap:10,
      }}>
        {[["var(--gold)","Chapter"],["var(--red)","Punch"],["var(--silver)","Lower Third"]].map(([c,l]) => (
          <div key={l} style={{ display:"flex", alignItems:"center", gap:4 }}>
            <div style={{ width:8, height:4, background:c, borderRadius:1 }} />
            <span style={{ fontFamily:"var(--mono)", fontSize:7, color:"var(--muted)" }}>{l}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── SIDE PANEL ──────────────────────────────────────────────────────────────
function SidePanel({ currentTime, overlays }) {
  const DURATION = 973.7;
  const activeOverlay = overlays.find(o => currentTime >= o.start && currentTime < o.end);

  const jumpPoints = [
    { t:0,      label:"Hook — $30K Stat" },
    { t:20.98,  label:"Lower Third — Will Johnson" },
    { t:45.3,   label:"Ch.01 — The Setup" },
    { t:76.68,  label:"\"WRONG.\" Punch" },
    { t:113.98, label:"Ch.02 — Parabolic Tops" },
    { t:172.97, label:"Rule Card — Core Thesis" },
    { t:191.39, label:"Concept Split — Liquidity" },
    { t:325.06, label:"Ch.03 — The Science" },
    { t:568.4,  label:"Ch.04 — The Trade" },
    { t:635.84, label:"-$15K Loss Card" },
    { t:793.13, label:"End of World = Bear Case" },
    { t:888.37, label:"Pocket Aces Rule Card" },
    { t:964.2,  label:"Quote — Experience" },
  ];

  return (
    <div style={{
      width:240, background:"var(--panel)", borderLeft:"1px solid var(--border)",
      display:"flex", flexDirection:"column", flexShrink:0, overflow:"hidden",
    }}>
      {/* Active overlay info */}
      <div style={{
        padding:"12px 14px", borderBottom:"1px solid var(--border)",
        minHeight:80,
      }}>
        <div style={{
          fontFamily:"var(--mono)", fontSize:9, color:"var(--muted)",
          letterSpacing:"0.15em", marginBottom:6,
        }}>ACTIVE OVERLAY</div>
        {activeOverlay ? (
          <>
            <div style={{
              fontFamily:"var(--display)", fontSize:14, fontWeight:700,
              color:"var(--gold)",
            }}>{activeOverlay.type}</div>
            <div style={{
              fontFamily:"var(--body)", fontSize:11, color:"var(--muted)",
              marginTop:4, lineHeight:1.4,
            }}>
              {Object.entries(activeOverlay.data).slice(0,2).map(([k,v]) => (
                <div key={k}><span style={{color:"var(--silver)"}}>{k}:</span> {String(v).slice(0,30)}</div>
              ))}
            </div>
          </>
        ) : (
          <div style={{ fontFamily:"var(--mono)", fontSize:10, color:"var(--border)" }}>—</div>
        )}
      </div>

      {/* Jump points */}
      <div style={{ overflowY:"auto", flex:1, padding:"8px 0" }}>
        <div style={{
          fontFamily:"var(--mono)", fontSize:9, color:"var(--muted)",
          letterSpacing:"0.15em", padding:"6px 14px",
        }}>JUMP TO OVERLAY</div>
        {jumpPoints.map((jp, i) => {
          const isNear = Math.abs(currentTime - jp.t) < 2;
          return (
            <button key={i} onClick={() => {}}
              data-seek={jp.t}
              style={{
                display:"flex", alignItems:"center", gap:10,
                width:"100%", padding:"7px 14px",
                background: isNear ? "rgba(212,160,23,0.08)" : "transparent",
                border:"none", cursor:"pointer",
                borderLeft: isNear ? "2px solid var(--gold)" : "2px solid transparent",
              }}>
              <span style={{
                fontFamily:"var(--mono)", fontSize:9, color:"var(--muted)",
                flexShrink:0, width:36,
              }}>{fmt(jp.t).slice(0,5)}</span>
              <span style={{
                fontFamily:"var(--body)", fontSize:11,
                color: isNear ? "var(--gold)" : "var(--muted)",
                textAlign:"left", lineHeight:1.3,
              }}>{jp.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  injectCSS();

  const DURATION = 973.7; // 16:13 — real video duration
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const rafRef = useRef(null);
  const lastRef = useRef(null);
  const sidePanelRef = useRef(null);

  const tick = useCallback((ts) => {
    if (lastRef.current != null) {
      const delta = (ts - lastRef.current) / 1000 * speed;
      setTime(t => {
        const next = t + delta;
        if (next >= DURATION) { setPlaying(false); return DURATION; }
        return next;
      });
    }
    lastRef.current = ts;
    rafRef.current = requestAnimationFrame(tick);
  }, [speed]);

  useEffect(() => {
    if (playing) {
      lastRef.current = null;
      rafRef.current = requestAnimationFrame(tick);
    } else {
      cancelAnimationFrame(rafRef.current);
      lastRef.current = null;
    }
    return () => cancelAnimationFrame(rafRef.current);
  }, [playing, tick]);

  const seek = useCallback((t) => setTime(t), []);

  // Handle side panel jump clicks
  useEffect(() => {
    const handler = (e) => {
      const btn = e.target.closest("[data-seek]");
      if (btn) { seek(parseFloat(btn.dataset.seek)); setPlaying(false); }
    };
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, [seek]);

  // Current overlays
  const activeOverlays = OVERLAYS.filter(o => time >= o.start && time < o.end);
  const showChart = time >= 113.98 && time < 200;

  const pct = (time / DURATION) * 100;

  return (
    <div style={{
      width:"100%", height:"100vh", background:"var(--dark)",
      display:"flex", flexDirection:"column",
      fontFamily:"var(--body)",
    }}>
      {/* TOP BAR */}
      <div style={{
        display:"flex", alignItems:"center", justifyContent:"space-between",
        padding:"0 16px", height:44,
        background:"var(--panel)", borderBottom:"1px solid var(--border)",
        flexShrink:0,
      }}>
        <div style={{
          fontFamily:"var(--display)", fontSize:16, fontWeight:900,
          color:"var(--gold)", letterSpacing:"0.08em",
        }}>POST-PRODUCTION OVERLAY PLAYER</div>
        <div style={{
          fontFamily:"var(--mono)", fontSize:10, color:"var(--muted)",
          letterSpacing:"0.1em",
        }}>Sequence_01 · Will Johnson · {fmt(time)} / {fmt(DURATION)} · 2527 WORDS</div>
        <div style={{ display:"flex", gap:6 }}>
          {[0.5,1,2,5].map(s => (
            <button key={s} onClick={() => setSpeed(s)} style={{
              background: speed === s ? "var(--gold)" : "var(--border)",
              color: speed === s ? "#000" : "var(--muted)",
              border:"none", padding:"3px 9px", borderRadius:3,
              fontFamily:"var(--mono)", fontSize:9, cursor:"pointer",
            }}>{s}×</button>
          ))}
        </div>
      </div>

      {/* MAIN AREA */}
      <div style={{ display:"flex", flex:1, overflow:"hidden" }}>

        {/* VIDEO CANVAS */}
        <div style={{
          flex:1, position:"relative", overflow:"hidden",
          background:"#000",
          backgroundImage:"linear-gradient(135deg, #0c0d0f 0%, #161820 40%, #0c0d0f 100%)",
        }}>
          {/* Fake A-roll placeholder */}
          <div style={{
            position:"absolute", inset:0,
            display:"flex", alignItems:"center", justifyContent:"center",
          }}>
            <div style={{
              width:160, height:160, borderRadius:"50%",
              background:"radial-gradient(circle, #1a1c22, #0c0d0f)",
              border:"1px solid var(--border)",
              display:"flex", alignItems:"center", justifyContent:"center",
            }}>
              <div style={{
                fontFamily:"var(--display)", fontSize:18, fontWeight:900,
                color:"var(--border)", letterSpacing:"0.1em", textAlign:"center",
              }}>A-ROLL<br/>
                <span style={{ fontSize:11, fontWeight:400 }}>YOUR FOOTAGE HERE</span>
              </div>
            </div>
          </div>

          {/* OVERLAYS — rendered on top of A-roll */}
          {activeOverlays.map((o, i) => {
            const props = { data: o.data, key: `${o.type}-${o.start}-${i}` };
            switch(o.type) {
              case "HOOK_STAT":    return <HookStat    {...props} />;
              case "LOWER_THIRD": return <LowerThird  {...props} />;
              case "CHAPTER":     return <ChapterCard {...props} />;
              case "PUNCH_WORD":  return <PunchWord   {...props} />;
              case "RULE_CARD":   return <RuleCard    {...props} />;
              case "CONCEPT_SPLIT": return <ConceptSplit {...props} />;
              case "LOSS_CARD":   return <LossCard    {...props} />;
              case "QUOTE_CARD":  return <QuoteCard   {...props} />;
              case "HONEST_ADMIT": return <HonestAdmit {...props} />;
              case "SUPER":       return <SuperCard   {...props} />;
              default: return null;
            }
          })}

          {/* Parabolic chart — B-roll style graphic */}
          <ParabolicChart visible={showChart} />

          {/* Kinetic word captions */}
          <KineticCaptions currentTime={time} words={WORDS} />

          {/* Timecode burn */}
          <div style={{
            position:"absolute", top:12, left:14,
            fontFamily:"var(--mono)", fontSize:11, color:"rgba(255,255,255,0.35)",
            letterSpacing:"0.08em",
          }}>{fmt(time)}</div>

          {/* REC indicator when playing */}
          {playing && (
            <div style={{
              position:"absolute", top:12, right:14,
              display:"flex", alignItems:"center", gap:5,
              fontFamily:"var(--mono)", fontSize:10, color:"var(--red)",
              letterSpacing:"0.1em",
            }}>
              <div style={{
                width:7, height:7, borderRadius:"50%",
                background:"var(--red)",
                animation:"pulseDot 1s ease infinite",
              }} />
              PLAY
            </div>
          )}

          <Ticker />
        </div>

        {/* SIDE PANEL */}
        <SidePanel currentTime={time} overlays={OVERLAYS} />
      </div>

      {/* TIMELINE */}
      <Timeline
        currentTime={time}
        duration={DURATION}
        overlays={OVERLAYS}
        onSeek={seek}
      />

      {/* TRANSPORT BAR */}
      <div style={{
        display:"flex", alignItems:"center", gap:16, padding:"0 20px",
        height:52, background:"var(--panel)", borderTop:"1px solid var(--border)",
        flexShrink:0,
      }}>
        {/* Rewind 5s */}
        <button onClick={() => setTime(t => Math.max(0, t-5))} style={{
          background:"none", border:"1px solid var(--border)",
          color:"var(--muted)", padding:"6px 12px", cursor:"pointer",
          fontFamily:"var(--mono)", fontSize:10, borderRadius:3,
        }}>⟨ 5s</button>

        {/* Play/Pause */}
        <button onClick={() => setPlaying(p => !p)} style={{
          background:"var(--gold)", border:"none", color:"#000",
          padding:"8px 22px", cursor:"pointer", borderRadius:3,
          fontFamily:"var(--display)", fontSize:14, fontWeight:900,
          letterSpacing:"0.08em", minWidth:90,
        }}>{playing ? "⏸ PAUSE" : "▶ PLAY"}</button>

        {/* Forward 5s */}
        <button onClick={() => setTime(t => Math.min(DURATION, t+5))} style={{
          background:"none", border:"1px solid var(--border)",
          color:"var(--muted)", padding:"6px 12px", cursor:"pointer",
          fontFamily:"var(--mono)", fontSize:10, borderRadius:3,
        }}>5s ⟩</button>

        {/* Scrubber */}
        <div style={{ flex:1, position:"relative", height:4 }}>
          <input type="range" min={0} max={DURATION} step={0.1}
            value={time} onChange={e => { setTime(parseFloat(e.target.value)); setPlaying(false); }}
            style={{ width:"100%", accentColor:"var(--gold)", cursor:"pointer" }} />
        </div>

        {/* Jump to key moments */}
        <div style={{ display:"flex", gap:4, flexShrink:0 }}>
          {[
            { t:0,     label:"HOOK" },
            { t:76.68, label:"WRONG" },
            { t:172.97,label:"RULE" },
            { t:191.39,label:"LIQ" },
            { t:635.84,label:"-15K" },
            { t:793.13,label:"EOW" },
            { t:888.37,label:"ACES" },
          ].map(jp => (
            <button key={jp.t} onClick={() => { seek(jp.t); setPlaying(false); }} style={{
              background: Math.abs(time - jp.t) < 3 ? "var(--gold)" : "var(--border)",
              color: Math.abs(time - jp.t) < 3 ? "#000" : "var(--muted)",
              border:"none", padding:"4px 8px", cursor:"pointer", borderRadius:3,
              fontFamily:"var(--mono)", fontSize:8, letterSpacing:"0.08em",
              transition:"all 0.15s",
            }}>{jp.label}</button>
          ))}
        </div>

        <div style={{
          fontFamily:"var(--mono)", fontSize:10, color:"var(--muted)",
          letterSpacing:"0.05em", flexShrink:0,
        }}>{fmt(time)}</div>
      </div>
    </div>
  );
}
