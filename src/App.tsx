import { useState } from "react";

const VILLA_CATEGORIES = [
  { id: "bv", label: "Beach Villa", detail: "175 sqm · Ocean views · Sundeck" },
  { id: "bvp", label: "Beach Villa with Private Pool", detail: "220 sqm · Sunrise views · Plunge pool" },
  { id: "bvps", label: "Beach Villa with Private Pool & Sunset View", detail: "220 sqm · SW facing · Plunge pool" },
  { id: "2bvp", label: "Two-Bedroom Beach Pool Retreat", detail: "400 sqm · 2 bedrooms · Private pool" },
  { id: "wv", label: "Water Villa", detail: "Overwater · Lagoon access" },
  { id: "wvp", label: "Water Villa with Private Pool", detail: "190 sqm · Overwater · Infinity pool" },
  { id: "wvps", label: "Water Villa with Private Pool & Sunset View", detail: "190 sqm · Overwater · Sunset infinity pool" },
];

const ACTIVITIES = {
  morning: [
    { id: "float_bkf", time: "07:30 – 10:30", label: "Floating Breakfast", location: "Private Pool" },
    { id: "jamu", time: "11:00", label: "Jamu Wellness Masterclass", location: "Noku Spa", tag: "Wellness" },
    { id: "coral", time: "10:00", label: "Coral Restoration Experience", location: "Marine Centre" },
    { id: "snorkel", time: "10:00", label: "Guided Snorkelling Safari", location: "House Reef" },
    { id: "yoga_kids", time: "11:00", label: "Mini Yoga – Little Island Explorers", location: "Noku Spa", tag: "Kids" },
    { id: "crafts_kids", time: "11:00", label: "Crafts Club – Little Island Explorers", location: "Resort Center", tag: "Kids" },
    { id: "coconut_art", time: "10:00", label: "Coconut Leaf Art – Little Island Explorers", location: "Resort Center", tag: "Kids" },
    { id: "mini_games", time: "11:00", label: "Mini Games – Little Island Explorers", location: "Palms Beach", tag: "Kids" },
    { id: "diy_tshirt", time: "11:00", label: "DIY T-Shirt Painting – Little Island Explorers", location: "Resort Center", tag: "Kids" },
  ],
  afternoon: [
    { id: "origami", time: "14:00 – 15:00", label: "Maldivian Origami", location: "Resort Center" },
    { id: "beach_games", time: "16:00", label: "Beach Games", location: "Palms Beach", tag: "Wellness" },
    { id: "volleyball", time: "16:00 – 17:00", label: "Beach Volleyball", location: "Service Jetty Beach", tag: "Wellness" },
    { id: "futsal", time: "17:00 – 18:00", label: "Beach Futsal", location: "Palms Beach", tag: "Wellness" },
    { id: "high_tea", time: "17:00", label: "Afternoon High Tea", location: "Maldivian House" },
    { id: "sunset_yoga", time: "17:00", label: "Sunset Yoga", location: "Noku Spa", tag: "Wellness" },
    { id: "zumba", time: "17:00", label: "Energia Zumba", location: "Noku Spa", tag: "Wellness" },
    { id: "fisherman", time: "16:00", label: "Local Fisherman Arrival", location: "Arrival Jetty" },
    { id: "massage_ws", time: "16:00", label: "Neck & Shoulder Massage Workshop", location: "Noku Spa", tag: "Wellness" },
    { id: "sunset_cocktails", time: "17:00 – 18:00", label: "Sunset Cocktails & Live Tunes", location: "Thari" },
    { id: "find_crab", time: "16:00", label: "Find a Crab", location: "Resort Center", tag: "Kids" },
    { id: "kayak", time: "15:00", label: "Kayaking", location: "Water Sports Centre" },
    { id: "dolphin", time: "17:00", label: "Dolphin Watching Cruise", location: "Jetty" },
  ],
  evening: [
    { id: "island_echoes", time: "18:30 – 19:00", label: "Island Echoes", location: "Maldivian House" },
    { id: "live_music", time: "19:00 – 21:45", label: "Live Music at Palms", location: "Palms Restaurant" },
    { id: "cinema", time: "20:00", label: "Cinema Under the Stars", location: "Arrival Jetty Beach" },
    { id: "flairing", time: "20:00", label: "Flairing", location: "Palms Beach" },
    { id: "ocean_night", time: "19:45", label: "Ocean Night Snorkelling", location: "Palms Bar — Dive Club" },
    { id: "crab_race", time: "20:00", label: "Crab Race", location: "Palms Bar" },
    { id: "boduberu", time: "19:30", label: "Boduberu Rhythms + Maldivian Night", location: "Palms Restaurant" },
    { id: "stargazing", time: "21:00", label: "Stargazing", location: "Beach" },
  ],
};

const DINNER_OPTIONS = [
  { id: "maharani", label: "The Maharani Dinner at Thari", desc: "Regional flavours from Sri Lanka, India and the Maldives." },
  { id: "maldivian_night", label: "Maldivian Night at Palms", desc: "Special dinner with live Boduberu drums." },
  { id: "beach_dinner", label: "Special Beach Dinner", desc: "Island-inspired dishes served beneath the stars at Palms Beach." },
  { id: "sunset_cocktails_dinner", label: "Sunset Cocktails & Dinner at Thari", desc: "Cocktails at sunset followed by a Thari dining experience." },
  { id: "sandbank", label: "Private Sandbank Dinner", desc: "Exclusive dining on a nearby sandbank." },
  { id: "in_villa", label: "In-Villa Private Dining", desc: "Intimate dinner served privately in your villa." },
  { id: "leisure_palms", label: "Dinner at Leisure – Palms", desc: "International à la carte and buffet at Palms Restaurant." },
  { id: "leisure_thari", label: "Dinner at Leisure – Thari", desc: "Maldivian-Thai-Japanese-Singaporean fusion." },
];

const SPA_TREATMENTS = [
  { id: "massage_60", label: "60-Minute Bespoke Massage", duration: "60 min" },
  { id: "massage_90", label: "90-Minute Signature Massage", duration: "90 min" },
  { id: "couples_massage", label: "Couples Massage", duration: "60 min" },
  { id: "facial", label: "Noku Facial", duration: "60 min" },
  { id: "body_wrap", label: "Body Wrap & Scrub", duration: "75 min" },
  { id: "tropic_moringa", label: "Tropic Moringa Ritual", duration: "90 min" },
];

const SPA_TIMES = ["09:00","10:00","11:00","14:00","15:00","16:00","17:00"];

const INCLUSIONS = [
  "Complimentary stay in a ",
  "Full Board Dining — daily breakfast, lunch & dinner with soft beverages",
  "Return seaplane transfers (shared) from Velana International Airport",
  "One 60-minute massage per guest",
  "All curated experiences in your personalised itinerary",
  "Complimentary mini bar, replenished once daily",
  "50% savings on additional F&B, spa & water sports",
];

const CHARGEABLE = [
  "Alcoholic beverages (unless during a hosted experience)",
  "Room service — as per in-villa dining menu pricing",
  "Additional experiences beyond the curated itinerary",
  "Green Tax — USD 12 per guest, per night",
];

interface Activity { id: string; time: string; label: string; location: string; tag?: string; }
interface DayPlan {
  morning: string[];
  afternoon: string[];
  evening: string[];
  dinner: string | null;
  spa: { treatment: string; time: string } | null;
}

const P = "#065980";
const PD = "#04405e";
const PL = "#e6f2f7";
const AC = "#C4956A";
const BG = "#F8F6F1";
const BD = "#E8E4DC";
const MU = "#6b6b6b";

function formatDate(dateStr: string): string {
  if (!dateStr) return "";
  return new Date(dateStr + "T12:00:00").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}
function addDays(dateStr: string, n: number): string {
  const d = new Date(dateStr + "T12:00:00");
  d.setDate(d.getDate() + n);
  return d.toISOString().split("T")[0];
}
function getActivity(id: string): Activity | undefined {
  for (const slot of Object.values(ACTIVITIES)) {
    const found = slot.find((a) => a.id === id);
    if (found) return found;
  }
}
function getDinner(id: string) { return DINNER_OPTIONS.find((d) => d.id === id); }
function getSpa(id: string) { return SPA_TREATMENTS.find((s) => s.id === id); }

const css = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Nunito+Sans:wght@300;400;600&display=swap');
*{box-sizing:border-box;margin:0;padding:0}
body{background:${BG};font-family:'Nunito Sans',sans-serif;color:#1a1a1a}
.serif{font-family:'Cormorant Garamond',Georgia,serif}
.sans{font-family:'Nunito Sans',sans-serif}
input,select{font-family:'Nunito Sans',sans-serif;font-size:13px;background:#fff;border:1px solid ${BD};border-radius:6px;padding:11px 14px;color:#1a1a1a;outline:none;transition:border-color .2s;width:100%}
input:focus,select:focus{border-color:${P}}
.btn{font-family:'Nunito Sans',sans-serif;font-size:11px;letter-spacing:2px;text-transform:uppercase;cursor:pointer;border-radius:4px;transition:all .2s;border:none;padding:12px 26px;font-weight:600}
.btn-p{background:${P};color:white}.btn-p:hover{background:${PD}}.btn-p:disabled{opacity:.4;cursor:not-allowed}
.btn-g{background:transparent;color:${MU};border:1px solid ${BD}}.btn-g:hover{border-color:${P};color:${P}}
.card{background:#fff;border-radius:12px;box-shadow:0 1px 4px rgba(0,0,0,.06);border:1px solid ${BD}}
.sl{font-family:'Nunito Sans',sans-serif;font-size:10px;letter-spacing:2.5px;text-transform:uppercase;color:${P};margin-bottom:14px;padding-bottom:10px;border-bottom:1px solid ${BD};font-weight:600}
.ai{display:flex;align-items:flex-start;gap:10px;padding:10px 12px;border-radius:6px;cursor:pointer;border:1.5px solid ${BD};transition:all .15s;margin-bottom:7px}
.ai:hover,.ai.sel{border-color:${P};background:${PL}}
.di{display:flex;align-items:flex-start;gap:12px;padding:13px 14px;border-radius:6px;cursor:pointer;border:1.5px solid ${BD};transition:all .15s;margin-bottom:7px}
.di:hover,.di.sel{border-color:${P};background:${PL}}
.si{padding:10px 12px;border-radius:6px;cursor:pointer;border:1.5px solid ${BD};transition:all .15s;margin-bottom:7px}
.si:hover,.si.sel{border-color:${P};background:${PL}}
.vi{padding:14px 16px;border-radius:6px;cursor:pointer;border:1.5px solid ${BD};transition:all .15s;margin-bottom:8px;display:flex;justify-content:space-between;align-items:center}
.vi:hover,.vi.sel{border-color:${P};background:${PL}}
.dt{padding:8px 16px;border-radius:20px;cursor:pointer;font-family:'Nunito Sans',sans-serif;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;border:1.5px solid ${BD};background:#fff;color:${MU};transition:all .15s;white-space:nowrap;font-weight:600}
.dt.act{background:${P};color:white;border-color:${P}}
.cb{width:18px;height:18px;border-radius:4px;border:2px solid ${BD};background:#fff;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:all .15s;font-size:10px}
.cb.chk{background:${P};border-color:${P};color:white}
.rb{width:18px;height:18px;border-radius:50%;border:2px solid ${BD};background:#fff;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:all .15s}
.rb.chk{border-color:${P}}.rb.chk::after{content:'';width:8px;height:8px;border-radius:50%;background:${P}}
.stp{display:flex;gap:0;margin-bottom:28px;border-radius:8px;overflow:hidden;border:1px solid ${BD}}
.st{flex:1;padding:12px 8px;text-align:center;font-family:'Nunito Sans',sans-serif;font-size:10px;letter-spacing:1.5px;text-transform:uppercase;background:#fff;color:#aaa;border-right:1px solid ${BD};transition:all .2s;font-weight:600}
.st:last-child{border-right:none}.st.act{background:${P};color:white}.st.dn{background:${PL};color:${P}}
.er{display:grid;grid-template-columns:130px 1fr;gap:16px;padding:18px 24px;border-bottom:1px solid ${BD};align-items:start}
.er:last-child{border-bottom:none}
.tp{display:inline-block;font-family:'Nunito Sans',sans-serif;font-size:9px;letter-spacing:1.5px;text-transform:uppercase;padding:2px 7px;border-radius:20px;margin-left:6px;font-weight:600}
.tw{background:${PL};color:${P}}.tk{background:#fef3e2;color:#b07d2e}
.fi{animation:fi .4s ease}
@keyframes fi{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
.hero{position:relative;overflow:hidden;min-height:280px;display:flex;flex-direction:column;justify-content:flex-end}
.hi{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 30%}
.ho{position:absolute;inset:0;background:linear-gradient(to top,rgba(4,64,94,0.88) 0%,rgba(4,64,94,0.35) 55%,transparent 100%)}
.hc{position:relative;z-index:2;padding:36px 40px 32px;text-align:center}
.lw{display:flex;justify-content:center;margin-bottom:18px}
.lw img{width:160px;mix-blend-mode:screen;filter:brightness(1.15)}
`;

const Hero = ({ subtitle }: { subtitle?: string }) => (
  <div className="hero" style={{ borderRadius: 14, marginBottom: 24 }}>
    <img className="hi" src="/adasf.jpg" alt="Noku Maldives" />
    <div className="ho" />
    <div className="hc" style={{ textAlign: "left", padding: "24px 28px" }}>
      <img src="/Full_Logo_White.png" alt="Noku Maldives" style={{ width: 100, mixBlendMode: "screen", filter: "brightness(1.15)", display: "block" }} />
      {subtitle && <div className="sans" style={{ color: "rgba(255,255,255,0.65)", fontSize: 10, letterSpacing: 3, textTransform: "uppercase", fontWeight: 600, marginTop: 8 }}>{subtitle}</div>}
    </div>
  </div>
);

const Stepper = ({ step }: { step: number }) => (
  <div className="stp">
    {["Guests & Dates","Villa","Day Planner"].map((s, i) => (
      <div key={i} className={`st ${step === i+1 ? "act" : step > i+1 ? "dn" : ""}`}>{step > i+1 ? `✓ ${s}` : s}</div>
    ))}
  </div>
);

export default function App() {
  const [step, setStep] = useState(1);
  const [guest1, setGuest1] = useState("");
  const [guest2, setGuest2] = useState("");
  const [arrival, setArrival] = useState("");
  const [nights, setNights] = useState(3);
  const [villaId, setVillaId] = useState("");
  const [dayPlans, setDayPlans] = useState<Record<number, DayPlan>>({});
  const [activeDay, setActiveDay] = useState(0);
  const [copied, setCopied] = useState(false);

  const days = Array.from({ length: nights + 1 }, (_, i) => ({
    i, date: arrival ? formatDate(addDays(arrival, i)) : `Day ${i+1}`,
    isArrival: i === 0, isDeparture: i === nights,
  }));
  const villa = VILLA_CATEGORIES.find((v) => v.id === villaId);
  const sal = [guest1 && `Ms ${guest1}`, guest2 && `Ms ${guest2}`].filter(Boolean).join(" & ");

  function getPlan(di: number): DayPlan {
    return dayPlans[di] || { morning:[], afternoon:[], evening:[], dinner:null, spa:null };
  }
  function setPlan(di: number, u: Partial<DayPlan>) {
    setDayPlans((p) => ({ ...p, [di]: { ...getPlan(di), ...u } }));
  }
  function toggleAct(di: number, slot: string, id: string) {
    const arr: string[] = (getPlan(di) as Record<string, string[]>)[slot] || [];
    setPlan(di, { [slot]: arr.includes(id) ? arr.filter((x:string)=>x!==id) : [...arr,id] } as Partial<DayPlan>);
  }
  function setDin(di: number, id: string) {
    setPlan(di, { dinner: getPlan(di).dinner === id ? null : id });
  }
  function setSpa(di: number, tr: string, t: string|null) {
    const p = getPlan(di);
    if (p.spa?.treatment === tr && !t) { setPlan(di, { spa:null }); return; }
    setPlan(di, { spa:{ treatment:tr, time: t||(p.spa?.treatment===tr ? p.spa.time : SPA_TIMES[0]) } });
  }

  function copyNotion() {
    const L: string[] = [];
    L.push("YOUR ISLAND ESCAPE AWAITS", sal, "");
    L.push(`Dear ${sal},`, "Welcome to Noku Maldives, Vignette Collection.", "");
    L.push("━━━ STAY DETAILS ━━━");
    L.push(`Villa: ${villa?.label||""}`, `Arrival: ${days[0].date}`, `Departure: ${days[nights].date}`, `Duration: ${nights} nights`, "");
    L.push("━━━ INCLUSIONS ━━━");
    INCLUSIONS.forEach((inc,i) => L.push(`• ${i===0?inc+(villa?.label||""):inc}`));
    L.push("");
    days.forEach(({ i:di, date, isArrival, isDeparture }) => {
      L.push(`━━━ ${date.toUpperCase()} ━━━`);
      if (isArrival) { L.push("On arrival · Arrival","Seaplane from Malé, welcomed with fresh coconuts.",""); }
      const p = getPlan(di);
      [...p.morning,...p.afternoon,...p.evening].forEach((id) => {
        const a = getActivity(id); if(a){ L.push(`${a.time} · ${a.label}`, a.location,""); }
      });
      if (p.spa) { const s=getSpa(p.spa.treatment); if(s){ L.push(`${p.spa.time} · ${s.label} at Noku Spa`,s.duration,""); } }
      if (p.dinner) { const d=getDinner(p.dinner); if(d){ L.push(`19:30 · ${d.label}`,d.desc,""); } }
      if (isDeparture) L.push("Departure","With hearts full and spirits light, we bid you farewell.");
    });
    navigator.clipboard.writeText(L.join("\n"));
    setCopied(true); setTimeout(()=>setCopied(false), 2500);
  }

  const wrap = (children: React.ReactNode) => (
    <div style={{ minHeight:"100vh", background:BG, padding:"24px 16px" }}>
      <style>{css}</style>
      <div style={{ maxWidth:820, margin:"0 auto" }}>{children}</div>
    </div>
  );

  const label = (text: string) => (
    <label className="sans" style={{ fontSize:11, color:MU, display:"block", marginBottom:6, letterSpacing:1, fontWeight:600, textTransform:"uppercase" }}>{text}</label>
  );

  // ── STEP 1 ──────────────────────────────────────────────────────────────
  if (step === 1) return wrap(<>
    <Hero subtitle="FAM Trip Itinerary Builder" />
    <Stepper step={1} />
    <div className="card" style={{ padding:"28px 28px 24px" }}>
      <div className="sl">Guest Information</div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:24 }}>
        <div>{label("Guest 1 Name *")}<input value={guest1} onChange={(e)=>setGuest1(e.target.value)} placeholder="e.g. Marine Szwaja" /></div>
        <div>{label("Guest 2 Name")}<input value={guest2} onChange={(e)=>setGuest2(e.target.value)} placeholder="Optional" /></div>
      </div>
      <div className="sl">Stay Details</div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
        <div>{label("Arrival Date *")}<input type="date" value={arrival} onChange={(e)=>setArrival(e.target.value)} /></div>
        <div>{label("Number of Nights")}<select value={nights} onChange={(e)=>setNights(Number(e.target.value))}>{[2,3,4,5,6,7].map((n)=><option key={n} value={n}>{n} nights</option>)}</select></div>
      </div>
      {arrival && <div className="sans" style={{ marginTop:16, padding:"10px 14px", background:PL, borderRadius:6, fontSize:12, color:P, fontWeight:600 }}>{formatDate(arrival)} → {formatDate(addDays(arrival,nights))} · {nights} nights</div>}
    </div>
    <div style={{ textAlign:"right", marginTop:20 }}>
      <button className="btn btn-p" disabled={!guest1||!arrival} onClick={()=>setStep(2)}>Next: Choose Villa →</button>
    </div>
  </>);

  // ── STEP 2 ──────────────────────────────────────────────────────────────
  if (step === 2) return wrap(<>
    <Hero subtitle="FAM Trip Itinerary Builder" />
    <Stepper step={2} />
    <div className="card" style={{ padding:28 }}>
      <div className="sl">Select Villa Category</div>
      {VILLA_CATEGORIES.map((v)=>(
        <div key={v.id} className={`vi ${villaId===v.id?"sel":""}`} onClick={()=>setVillaId(v.id)}>
          <div>
            <div className="serif" style={{ fontSize:18, marginBottom:2 }}>{v.label}</div>
            <div className="sans" style={{ fontSize:11, color:MU }}>{v.detail}</div>
          </div>
          <div className={`rb ${villaId===v.id?"chk":""}`} />
        </div>
      ))}
    </div>
    <div style={{ display:"flex", justifyContent:"space-between", marginTop:20 }}>
      <button className="btn btn-g" onClick={()=>setStep(1)}>← Back</button>
      <button className="btn btn-p" disabled={!villaId} onClick={()=>setStep(3)}>Next: Plan Each Day →</button>
    </div>
  </>);

  // ── STEP 3 ──────────────────────────────────────────────────────────────
  if (step === 3) return wrap(<>
    <Hero subtitle="FAM Trip Itinerary Builder" />
    <Stepper step={3} />
    <div style={{ display:"flex", gap:8, overflowX:"auto", paddingBottom:12, marginBottom:20 }}>
      {days.map(({ i, date, isArrival, isDeparture })=>(
        <button key={i} className={`dt ${activeDay===i?"act":""}`} onClick={()=>setActiveDay(i)}>
          {isArrival?"Arrival":isDeparture?"Departure":`Day ${i+1}`}
          <div style={{ fontSize:9, opacity:.7, marginTop:2 }}>
            {arrival ? new Date(addDays(arrival,i)+"T12:00").toLocaleDateString("en-GB",{day:"numeric",month:"short"}) : ""}
          </div>
        </button>
      ))}
    </div>

    {days.map(({ i:di, date, isArrival, isDeparture }) => di !== activeDay ? null : (
      <div key={di} className="fi">
        <div style={{ background:P, borderRadius:"12px 12px 0 0", padding:"18px 24px" }}>
          <div className="sans" style={{ color:"rgba(255,255,255,0.6)", fontSize:9, letterSpacing:3, textTransform:"uppercase", marginBottom:4, fontWeight:600 }}>
            {isArrival?"Arrival Day":isDeparture?"Departure Day":`Day ${di+1}`}
          </div>
          <div className="serif" style={{ color:"white", fontSize:24, fontWeight:300 }}>{date}</div>
        </div>
        <div className="card" style={{ borderRadius:"0 0 12px 12px", padding:24, borderTop:"none" }}>

          <div className="sl">Morning Activities</div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:20 }}>
            {ACTIVITIES.morning.map((a)=>{
              const sel=(getPlan(di).morning||[]).includes(a.id);
              return <div key={a.id} className={`ai ${sel?"sel":""}`} onClick={()=>toggleAct(di,"morning",a.id)}>
                <div className={`cb ${sel?"chk":""}`}>{sel?"✓":""}</div>
                <div>
                  <div className="sans" style={{ fontSize:12.5, fontWeight:600 }}>{a.label}{a.tag&&<span className={`tp ${a.tag==="Kids"?"tk":"tw"}`}>{a.tag}</span>}</div>
                  <div className="sans" style={{ fontSize:10.5, color:MU, marginTop:2 }}>{a.time} · {a.location}</div>
                </div>
              </div>;
            })}
          </div>

          <div className="sl">Afternoon Activities</div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:20 }}>
            {ACTIVITIES.afternoon.map((a)=>{
              const sel=(getPlan(di).afternoon||[]).includes(a.id);
              return <div key={a.id} className={`ai ${sel?"sel":""}`} onClick={()=>toggleAct(di,"afternoon",a.id)}>
                <div className={`cb ${sel?"chk":""}`}>{sel?"✓":""}</div>
                <div>
                  <div className="sans" style={{ fontSize:12.5, fontWeight:600 }}>{a.label}{a.tag&&<span className={`tp ${a.tag==="Kids"?"tk":"tw"}`}>{a.tag}</span>}</div>
                  <div className="sans" style={{ fontSize:10.5, color:MU, marginTop:2 }}>{a.time} · {a.location}</div>
                </div>
              </div>;
            })}
          </div>

          <div className="sl">Spa Treatment</div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:8 }}>
            {SPA_TREATMENTS.map((s)=>{
              const sel=getPlan(di).spa?.treatment===s.id;
              return <div key={s.id} className={`si ${sel?"sel":""}`} onClick={()=>setSpa(di,s.id,null)}>
                <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                  <div className={`rb ${sel?"chk":""}`} />
                  <div>
                    <div className="sans" style={{ fontSize:12.5, fontWeight:600 }}>{s.label}</div>
                    <div className="sans" style={{ fontSize:10.5, color:MU }}>{s.duration}</div>
                  </div>
                </div>
              </div>;
            })}
          </div>
          {getPlan(di).spa && (
            <div style={{ marginBottom:20, display:"flex", alignItems:"center", gap:12, flexWrap:"wrap" }}>
              <div className="sans" style={{ fontSize:11, color:MU, fontWeight:600 }}>Preferred time:</div>
              <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
                {SPA_TIMES.map((t)=>{
                  const p=getPlan(di); const sel=p.spa?.time===t;
                  return <button key={t} onClick={()=>setSpa(di,p.spa!.treatment,t)} style={{ padding:"5px 12px", borderRadius:20, border:`1.5px solid ${sel?P:BD}`, background:sel?PL:"white", color:sel?P:MU, fontSize:11, fontFamily:"'Nunito Sans',sans-serif", cursor:"pointer", fontWeight:600 }}>{t}</button>;
                })}
              </div>
            </div>
          )}

          <div className="sl">Evening Activities</div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:20 }}>
            {ACTIVITIES.evening.map((a)=>{
              const sel=(getPlan(di).evening||[]).includes(a.id);
              return <div key={a.id} className={`ai ${sel?"sel":""}`} onClick={()=>toggleAct(di,"evening",a.id)}>
                <div className={`cb ${sel?"chk":""}`}>{sel?"✓":""}</div>
                <div>
                  <div className="sans" style={{ fontSize:12.5, fontWeight:600 }}>{a.label}</div>
                  <div className="sans" style={{ fontSize:10.5, color:MU, marginTop:2 }}>{a.time} · {a.location}</div>
                </div>
              </div>;
            })}
          </div>

          <div className="sl">Dinner Experience</div>
          {DINNER_OPTIONS.map((d)=>{
            const sel=getPlan(di).dinner===d.id;
            return <div key={d.id} className={`di ${sel?"sel":""}`} onClick={()=>setDin(di,d.id)}>
              <div className={`rb ${sel?"chk":""}`} />
              <div>
                <div className="serif" style={{ fontSize:17 }}>{d.label}</div>
                <div className="sans" style={{ fontSize:11.5, color:MU, marginTop:2 }}>{d.desc}</div>
              </div>
            </div>;
          })}
        </div>

        <div style={{ display:"flex", justifyContent:"space-between", marginTop:16 }}>
          {di>0 ? <button className="btn btn-g" onClick={()=>setActiveDay(di-1)}>← {di===1?"Arrival":`Day ${di}`}</button> : <div />}
          {di<nights && <button className="btn btn-p" onClick={()=>setActiveDay(di+1)}>{di===nights-1?"Departure Day →":`Day ${di+2} →`}</button>}
        </div>
      </div>
    ))}

    <div style={{ display:"flex", justifyContent:"space-between", marginTop:24 }}>
      <button className="btn btn-g" onClick={()=>setStep(2)}>← Back to Villa</button>
      <button className="btn btn-p" onClick={()=>setStep(4)}>Generate Itinerary →</button>
    </div>
  </>);

  // ── STEP 4: OUTPUT ───────────────────────────────────────────────────────
  return wrap(<>
    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
      <button className="btn btn-g" onClick={()=>setStep(3)}>← Edit</button>
      <button className="btn btn-p" onClick={copyNotion}>{copied?"✓ Copied!":"Copy for Notion"}</button>
    </div>

    <div className="hero" style={{ borderRadius:14, marginBottom:20 }}>
      <img className="hi" src="/adasf.jpg" alt="Noku Maldives" />
      <div className="ho" />
      <div className="hc">
        <div className="lw"><img src="/Full_Logo_White.png" alt="Noku Maldives" /></div>
        <div className="sans" style={{ color:"rgba(255,255,255,0.6)", fontSize:10, letterSpacing:4, textTransform:"uppercase", marginBottom:10, fontWeight:600 }}>Your Island Escape Awaits</div>
        <h1 className="serif" style={{ color:"white", fontSize:40, fontWeight:300, marginBottom:10 }}>{sal}</h1>
        <div className="sans" style={{ color:"rgba(255,255,255,0.75)", fontSize:12, letterSpacing:1.5 }}>{days[0].date} → {days[nights].date} · {nights} Nights · {villa?.label}</div>
      </div>
    </div>

    <div className="card" style={{ padding:"24px 28px", marginBottom:16 }}>
      <p className="sans" style={{ fontSize:13.5, lineHeight:1.9, color:"#444" }}>
        Dear {sal},<br /><br />
        Welcome to Noku Maldives, Vignette Collection. We're delighted to have you join us for a serene escape in the heart of Noonu Atoll — where turquoise waters meet quiet moments, and each experience unfolds at the gentle rhythm of the island.<br /><br />
        <span style={{ color:MU, fontSize:12 }}>Warm regards,<br /><strong style={{ color:"#1a1a1a" }}>Aaidha Majdhy</strong> · Director of Sales and Marketing</span>
      </p>
    </div>

    <div className="card" style={{ padding:"22px 28px", marginBottom:16 }}>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:24 }}>
        <div>
          <div className="sl">Inclusions</div>
          {INCLUSIONS.map((inc,i)=>(
            <div key={i} style={{ display:"flex", gap:8, marginBottom:8 }}>
              <span style={{ color:P, fontWeight:600 }}>✓</span>
              <span className="sans" style={{ fontSize:12.5, color:"#444", lineHeight:1.5 }}>{i===0?`${inc}${villa?.label||""}`:inc}</span>
            </div>
          ))}
        </div>
        <div>
          <div className="sl" style={{ color:AC }}>Chargeable Items</div>
          {CHARGEABLE.map((c,i)=>(
            <div key={i} style={{ display:"flex", gap:8, marginBottom:8 }}>
              <span style={{ color:AC }}>·</span>
              <span className="sans" style={{ fontSize:12.5, color:MU, lineHeight:1.5 }}>{c}</span>
            </div>
          ))}
        </div>
      </div>
    </div>

    {days.map(({ i:di, date, isArrival, isDeparture })=>{
      const p=getPlan(di);
      const mActs=(p.morning||[]).map((id:string)=>getActivity(id)).filter(Boolean) as Activity[];
      const aActs=(p.afternoon||[]).map((id:string)=>getActivity(id)).filter(Boolean) as Activity[];
      const eActs=(p.evening||[]).map((id:string)=>getActivity(id)).filter(Boolean) as Activity[];
      const din=p.dinner?getDinner(p.dinner):null;
      const spa=p.spa?getSpa(p.spa.treatment):null;
      return (
        <div key={di} className="card" style={{ marginBottom:16, overflow:"hidden" }}>
          <div style={{ background:P, padding:"16px 24px" }}>
            <div className="sans" style={{ fontSize:9, letterSpacing:3, color:"rgba(255,255,255,0.6)", marginBottom:3, textTransform:"uppercase", fontWeight:600 }}>
              {isArrival?"Arrival Day":isDeparture?"Departure Day":`Day ${di+1}`}
            </div>
            <div className="serif" style={{ color:"white", fontSize:22, fontWeight:300 }}>{date}</div>
          </div>
          {isArrival && <div className="er"><div className="sans" style={{ fontSize:11, color:P, fontWeight:600 }}>On arrival</div><div><div className="serif" style={{ fontSize:17, marginBottom:4 }}>Arrival</div><div className="sans" style={{ fontSize:12.5, color:MU, lineHeight:1.6 }}>Arrive in Malé and continue to Noku Maldives by shared seaplane, welcomed with fresh coconuts.</div></div></div>}
          {[...mActs,...aActs].map((a,i)=>(
            <div key={i} className="er">
              <div className="sans" style={{ fontSize:11, color:P, fontWeight:600 }}>{a.time}</div>
              <div><div className="serif" style={{ fontSize:17, marginBottom:3 }}>{a.label}</div><div className="sans" style={{ fontSize:12, color:MU }}>{a.location}</div></div>
            </div>
          ))}
          {spa && <div className="er"><div className="sans" style={{ fontSize:11, color:P, fontWeight:600 }}>{p.spa!.time}</div><div><div className="serif" style={{ fontSize:17, marginBottom:3 }}>{spa.label} at Noku Spa</div><div className="sans" style={{ fontSize:12, color:MU }}>{spa.duration}</div></div></div>}
          {eActs.map((a,i)=>(
            <div key={i} className="er">
              <div className="sans" style={{ fontSize:11, color:P, fontWeight:600 }}>{a.time}</div>
              <div><div className="serif" style={{ fontSize:17, marginBottom:3 }}>{a.label}</div><div className="sans" style={{ fontSize:12, color:MU }}>{a.location}</div></div>
            </div>
          ))}
          {din && <div className="er"><div className="sans" style={{ fontSize:11, color:P, fontWeight:600 }}>19:30</div><div><div className="serif" style={{ fontSize:17, marginBottom:3 }}>{din.label}</div><div className="sans" style={{ fontSize:12.5, color:MU, lineHeight:1.6 }}>{din.desc}</div></div></div>}
          {!isArrival&&!isDeparture&&!mActs.length&&!aActs.length&&!eActs.length&&!din&&!spa&&<div style={{ padding:"16px 24px" }}><div className="sans" style={{ fontSize:12, color:"#ccc", fontStyle:"italic" }}>No activities selected.</div></div>}
          {isDeparture && <div className="er"><div className="sans" style={{ fontSize:11, color:P, fontWeight:600 }}>—</div><div><div className="serif" style={{ fontSize:17, marginBottom:3 }}>Departure</div><div className="sans" style={{ fontSize:12.5, color:MU, lineHeight:1.6 }}>With hearts full and spirits light, we bid you farewell from Noku Maldives — until your next island escape.</div></div></div>}
        </div>
      );
    })}

    <div style={{ textAlign:"center", padding:"24px 0 16px" }}>
      <div className="serif" style={{ fontSize:14, color:"#bbb", fontStyle:"italic" }}>Noku Maldives, Vignette Collection · Noonu Atoll</div>
    </div>
  </>);
}