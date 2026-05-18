import { useState, useRef } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────

const PRODUCTS = [
  { id: 1, name: "Walnut Plank", category: "Wood Styles", swatch: "https://www.valordek.com/lp/vinyl-decking/images/swatch-walnut-plank.jpg", color: "#6b4423", description: "Rich walnut grain with deep brown tones. Brings warmth and natural character to any balcony or deck.", thickness: "Fuzzy-Back 68mil", warranty: "10-Year Waterproofing", tags: ["Best Seller", "Wood Grain"] },
  { id: 2, name: "Ash Plank", category: "Wood Styles", swatch: "https://www.valordek.com/lp/vinyl-decking/images/swatch-ash-plank.jpg", color: "#b09070", description: "Weathered ash tones with natural grain texture. A lighter wood look for modern and traditional architecture.", thickness: "Fuzzy-Back 68mil", warranty: "10-Year Waterproofing", tags: ["Wood Grain"] },
  { id: 3, name: "Smoke Grey", category: "Wood Styles", swatch: "https://www.valordek.com/lp/vinyl-decking/images/swatch-smoke-grey.jpg", color: "#7a7a72", description: "Driftwood-inspired grey with subtle wood grain. Cool and contemporary for coastal or urban spaces.", thickness: "Fuzzy-Back 68mil", warranty: "10-Year Waterproofing", tags: ["Wood Grain", "Popular"] },
  { id: 4, name: "Marble Grey", category: "Stone Styles", swatch: "https://www.valordek.com/lp/vinyl-decking/images/swatch-marble-grey.jpg", color: "#9a9a9a", description: "Elegant grey marble finish with natural veining. A luxury look for rooftop patios and high-end balconies.", thickness: "Fuzzy-Back 68mil", warranty: "10-Year Waterproofing", tags: ["Stone Look", "Luxury"] },
  { id: 5, name: "Marble Beige", category: "Stone Styles", swatch: "https://www.valordek.com/lp/vinyl-decking/images/swatch-marble-beige.jpg", color: "#c8b89a", description: "Warm beige marble with subtle tone variation. Pairs beautifully with natural wood accents and neutral exteriors.", thickness: "Fuzzy-Back 68mil", warranty: "10-Year Waterproofing", tags: ["Stone Look"] },
  { id: 6, name: "River Rock", category: "Stone Styles", swatch: "https://www.valordek.com/lp/vinyl-decking/images/swatch-marble-grey.jpg", color: "#8a8070", description: "Natural river rock texture with earthy, muted tones. Ideal for outdoor spaces that blend into nature.", thickness: "Fuzzy-Back 68mil", warranty: "10-Year Waterproofing", tags: ["Stone Look"] },
  { id: 7, name: "Flint Taupe", category: "Classic Styles", swatch: "https://www.valordek.com/lp/vinyl-decking/images/swatch-flint-taupe.jpg", color: "#9a8e7e", description: "A clean, versatile taupe. Works with almost any home exterior and never goes out of style.", thickness: "Fuzzy-Back 68mil or Smooth-Back 60mil", warranty: "10–15 Year Waterproofing", tags: ["Classic", "Versatile"] },
  { id: 8, name: "Grey Stone", category: "Classic Styles", swatch: "https://www.valordek.com/lp/vinyl-decking/images/swatch-grey-stone.jpg", color: "#8a8a8a", description: "Mid-tone grey with a solid, clean finish. A timeless choice for contemporary homes and condos.", thickness: "Fuzzy-Back 68mil or Smooth-Back 60mil", warranty: "10–15 Year Waterproofing", tags: ["Classic"] },
  { id: 9, name: "Madison Grey", category: "Classic Styles", swatch: "https://www.valordek.com/lp/vinyl-decking/images/swatch-madison-grey.jpg", color: "#6e7070", description: "Deeper, cooler grey with a sophisticated edge. Pairs well with modern black or white trim.", thickness: "Fuzzy-Back 68mil or Smooth-Back 60mil", warranty: "10–15 Year Waterproofing", tags: ["Classic", "Popular"] },
  { id: 10, name: "Madison Taupe", category: "Classic Styles", swatch: "https://www.valordek.com/lp/vinyl-decking/images/swatch-madison-taupe.jpg", color: "#7e7060", description: "Warm taupe with depth. A refined neutral that complements brick, wood, and stucco exteriors.", thickness: "Fuzzy-Back 68mil or Smooth-Back 60mil", warranty: "10–15 Year Waterproofing", tags: ["Classic"] },
  { id: 11, name: "Beige Stone", category: "Classic Styles", swatch: "https://www.valordek.com/lp/vinyl-decking/images/swatch-beige-stone.jpg", color: "#c8b898", description: "Light, airy beige for a sun-drenched, open-air feel. A favourite for coastal homes and bright outdoor spaces.", thickness: "Fuzzy-Back 68mil or Smooth-Back 60mil", warranty: "10–15 Year Waterproofing", tags: ["Classic"] },
];

const CATEGORIES = ["All", "Wood Styles", "Stone Styles", "Classic Styles"];

const ACCESSORIES = [
  {
    category: "Adhesives",
    items: [
      { name: "Valordek VD 0295 Contact Adhesive", img: "https://www.valordek.com/application/files/4215/1733/6454/AF_0295.jpg", desc: "Provides extraordinary bond strength to ensure PVC flooring won't lift once down.", specs: ["Quick Dry Time", "Used on Plywood Substrate", "Coverage: 400–500 sq ft / pail", "Compatible with All Valordek Products"], packaging: "2 US Gal (7.6L) / 5 US Gal (18.9L)" },
      { name: "DuraPro AF 0220 Contact Adhesive (Winter Grade)", img: "https://www.valordek.com/application/files/7217/4286/0423/VD0220.png", desc: "Solvent-based winter grade adhesive. Denser formula — easier to work with in cold months.", specs: ["Quick Dry Time", "Coverage: 350–400 sq ft / pail", "Fuzzy-Back Products Only"], packaging: "2 US Gal (3.8L) / 5 US Gal (18.9L)" },
      { name: "Sarnacol 2170 R Contact Adhesive", img: "https://www.valordek.com/application/files/3517/4286/0798/Sika_2170R.jpg", desc: "Specific formula solvent-based adhesive for 3-ply Smooth-Back product only.", specs: ["Quick Dry Time", "Coverage: 400–500 sq ft / pail", "Smooth-Back Products Only"], packaging: "2 US Gal (3.8L) / 5 US Gal (18.9L)" },
      { name: "DuraPro AF 3275 Latex Adhesive", img: "https://www.valordek.com/application/files/5017/4349/1843/IMG_1854.jpg", desc: "Water-based adhesive. Only needs to be applied to the plywood substrate.", specs: ["Quick Dry Time", "Coverage: 350–400 sq ft / pail", "Fuzzy-Back Products Only"], packaging: "5 US Gal (18.9L)" },
    ]
  },
  {
    category: "Sealant",
    items: [
      { name: "MasterSeal NP 1 Polyurethane Sealant", img: "https://www.valordek.com/application/files/3415/1733/6451/MasterSeal_NP1.jpg", desc: "Weather-resistant BASF sealant that stays flexible to keep joints watertight even with movement.", specs: ["Durable & Flexible", "Suitable for All Climates", "Colours: Limestone / Tan", "All Valordek Products"], packaging: "300ml Tubes / 12 per Case" },
    ]
  },
  {
    category: "Drainage & Trim",
    items: [
      { name: "PVC Coated Scupper", img: "https://www.valordek.com/application/files/9217/4286/2180/PVC_Coated_Scupper_Drain.png", desc: "Designed for through-wall drainage. PVC coating ensures long-lasting waterproof protection.", specs: ["Weldable PVC Coated Surface", "Dimensions: 4\" × 4\" × 18\"", "4\" Exit Drainage Opening"], packaging: "Sold Individually / Optional Front Cap" },
      { name: "PVC Coated Aluminum Deck Drain", img: "https://www.valordek.com/application/files/3615/1579/4290/accessory5.jpg", desc: "Highest-standard drain allowing smooth water flow off the balcony surface.", specs: ["Weldable PVC Coated Flange", "8½\" Flange × 4¼\" Hole × 2¼\" Exit Pipe"], packaging: "Sold Individually" },
      { name: "PVC Coated Copper Overflow", img: "https://www.valordek.com/application/files/9215/1733/6458/Roof_Drain_Overflow.jpg", desc: "Emergency drainage overflow protection.", specs: ["Weldable PVC Coated Flange", "2\" Outflow × 12\" Straight Exit Pipe"], packaging: "Sold Individually" },
      { name: "WDD1 Deck Drain", img: "https://www.valordek.com/application/files/5615/1733/6459/WDD1_Deck_Drain.jpg", desc: "Developed for all roofing membranes. Sleek epoxy-coated finish with polyurethane sealant.", specs: ["8\" Flange × 6\" Hole × 2\" Exit Pipe", "Aluminum / Epoxy Finish"], packaging: "Sold Individually" },
      { name: "PVC Coated Flashing", img: "https://www.valordek.com/application/files/8315/1733/6453/PVC_Coated_Flashing.jpg", desc: "Keeps the vinyl membrane from separating over time, giving a permanent waterproof edge finish.", specs: ["24 Gauge Drip Edge PVC Coated", "2\" × 2\" × 96\"", "Colours: Grey / Beige"], packaging: "Sold Individually" },
      { name: "PVC Clip & Drip Flashing", img: "https://www.valordek.com/application/files/8915/1733/6457/PVC_Clip_Drip.jpg", desc: "Creates a sleek finish while directing rainwater away from the fascia board to prevent rotting.", specs: ["30 Gauge Drip Flashing", "2\" × 2\" × 96\"", "PVC Clip: Grey / Beige (10' Lengths)"], packaging: "Sold Individually" },
      { name: "Mechanical Fastener (Mini L Trim) & Aluminum Wall Flashing", img: "https://www.valordek.com/application/files/8715/1733/6456/Mechanical_Fastener_Mini_L.jpg", desc: "Fastens membrane in tight areas and creates smooth transitions where subfloor meets wall.", specs: ["Powder Coated Strip", "1\" × 120\"", "Colours: Grey / Beige", "30 Gauge Aluminum Wall Flashing: 2\" × 2\" × 96\""], packaging: "Sold Individually (Screws Included)" },
    ]
  },
  {
    category: "Finishing & Tools",
    items: [
      { name: "Leister Hot Air Welder", img: "https://www.valordek.com/application/files/5115/1579/4288/accessory1.jpg", desc: "Industry-leading hot air welder from the #1 manufacturer of hot air tools for over 65 years.", specs: ["1550W Heating Element", "Triac ST 120V", "Includes 20mm / 40mm Welding Tip"], packaging: "Includes Pressure Arm Roller" },
      { name: "AT1600 VD Heat Welder", img: "https://www.valordek.com/application/files/9817/4286/1881/AT1600_VD_Heat_Gun.png", desc: "Valordek's own hot air heat gun. Permanently bonds two pieces of PVC membrane together.", specs: ["Adjustable Heat Control", "Includes 20mm / 40mm Tip + Pressure Arm Roller"], packaging: "Replacement Elements Available" },
      { name: "Fiber Sanding Disk", img: "https://www.valordek.com/application/files/5015/1733/6455/Fiber_Sanding_Disk.jpg", desc: "Used to smooth surface before laying vinyl membrane for the best adhesion result.", specs: ["7\" × 7/8\"", "Grit: 24", "Compatible with all Angle Grinders"], packaging: "Sold Individually / Per Box" },
      { name: "Planipatch — Deck Patch", img: "https://www.valordek.com/application/files/8815/1579/4287/accessory2.jpg", desc: "Self-curing polymer-modified concrete levelling compound for a smooth substrate.", specs: ["Dry Powder — Mixed with Water", "All Valordek Products"], packaging: "Single Bag: 22lb / 10kg" },
      { name: "Famowood Wood Filler", img: null, desc: "Premixed latex-based compound to fill knot holes, joints, and imperfections in plywood substrate.", specs: ["Ready to Use", "Plywood Substrate", "All Valordek Products"], packaging: "2 US Gal (7.6L)" },
    ]
  },
];

const RESOURCES_TECHNICAL = [
  "Box Scupper Detail", "Deck to Wall Detail", "Deck to Wall", "Door Sill",
  "Existing Wall Finish", "Masonry Wall", "Outside Perimeter Concrete Face Flashing",
  "Outside Perimeter Curb", "Outside Perimeter Drip Flashing",
  "Outside Perimeter Heat Welded PVC Flashing", "Post",
  "Pre-Installed Finishing Strip", "PVC Coated Aluminum Deck Drain",
  "PVC Coated Box Scupper", "PVC Coated Overflow Drain Detail",
  "Removable Trim Board Wall", "Single Gum Shoe Wall",
  "Stucco Cut-Out with Trim Board", "Top Mounted Railing Post on Pedestal",
  "Top Mounted Railing Post", "Typical Termination Bar Detail",
  "WDD-1 Deck Drain", "Welded Seam",
];

const RESOURCES_PRODUCT = [
  { name: "Product Brochure", url: "https://www.valordek.com/download_file/229/202" },
  { name: "Warranty Document", url: "https://www.valordek.com/download_file/109/202" },
  { name: "Cleaning Instructions", url: "https://www.valordek.com/download_file/110/202" },
  { name: "Safety Data Sheet", url: "https://www.valordek.com/download_file/230/202" },
  { name: "MasterSeal NP1 Sealant Sheet", url: "https://www.valordek.com/download_file/129/202" },
  { name: "Sarnacol 2170 R Adhesive Sheet", url: "https://www.valordek.com/download_file/131/202" },
  { name: "DuraPro AF 0295 Adhesive Sheet", url: "https://www.valordek.com/download_file/134/202" },
  { name: "DuraPro AF 0220 Winter Grade Sheet", url: "https://www.valordek.com/download_file/132/202" },
  { name: "DuraPro AF 3275 Latex Sheet", url: "https://www.valordek.com/download_file/133/202" },
  { name: "Planipatch Product Sheet", url: "https://www.valordek.com/download_file/130/202" },
];

// ─── SHARED STYLES ────────────────────────────────────────────────────────────

const S = {
  card: { background: "rgba(255,255,255,0.03)", border: "1.5px solid rgba(255,255,255,0.07)", borderRadius: "12px", padding: "16px" },
  sectionLabel: { fontSize: "10px", fontWeight: 800, color: "#ff6b00", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "12px" },
  divider: { borderTop: "1px solid rgba(255,255,255,0.06)", margin: "16px 0" },
};

function Tag({ label }) {
  return <span style={{ fontSize: "9px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", padding: "2px 7px", borderRadius: "2px", background: "rgba(255,107,0,0.15)", color: "#ff6b00", border: "1px solid rgba(255,107,0,0.25)", whiteSpace: "nowrap" }}>{label}</span>;
}

function SectionHeader({ title, accent }) {
  const [a, b] = title.split(accent || "|||");
  return (
    <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "26px", letterSpacing: "0.06em", marginBottom: "4px" }}>
      {a}<span style={{ color: "#ff6b00" }}>{accent}</span>{b}
    </h2>
  );
}

function OrangeBtn({ href, children, onClick }) {
  const style = { display: "inline-block", background: "linear-gradient(135deg,#ff6b00,#ff9500)", color: "#000", border: "none", borderRadius: "8px", padding: "11px 20px", fontSize: "12px", fontWeight: 800, cursor: "pointer", fontFamily: "'DM Sans',sans-serif", letterSpacing: "0.05em", textDecoration: "none" };
  return href ? <a href={href} target="_blank" rel="noreferrer" style={style}>{children}</a> : <button onClick={onClick} style={style}>{children}</button>;
}

// ─── PRODUCTS ─────────────────────────────────────────────────────────────────

function ProductCard({ product, selected, onSelect }) {
  const [imgErr, setImgErr] = useState(false);
  return (
    <div onClick={() => onSelect(product)} style={{ ...S.card, border: `1.5px solid ${selected ? "#ff6b00" : "rgba(255,255,255,0.08)"}`, background: selected ? "rgba(255,107,0,0.08)" : "rgba(255,255,255,0.03)", cursor: "pointer", position: "relative" }}>
      <div style={{ width: "100%", height: "80px", borderRadius: "8px", marginBottom: "10px", overflow: "hidden", background: product.color, boxShadow: `0 4px 16px ${product.color}44` }}>
        {!imgErr ? <img src={product.swatch} alt={product.name} onError={() => setImgErr(true)} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} /> : <div style={{ width: "100%", height: "100%", background: product.color, backgroundImage: "repeating-linear-gradient(90deg,rgba(255,255,255,0.04) 0,rgba(255,255,255,0.04) 2px,transparent 2px,transparent 12px)" }} />}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "3px", marginBottom: "6px" }}>{product.tags.map(t => <Tag key={t} label={t} />)}</div>
      <div style={{ fontSize: "10px", color: "#ff6b00", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "2px" }}>{product.category}</div>
      <div style={{ fontSize: "15px", fontWeight: 800, color: "#fff", fontFamily: "'Bebas Neue',sans-serif", letterSpacing: "0.04em", marginBottom: "4px" }}>{product.name}</div>
      <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.42)", lineHeight: 1.5, marginBottom: "6px" }}>{product.description}</div>
      <div style={{ fontSize: "10px", color: "rgba(255,255,255,0.28)" }}>{product.thickness}</div>
      <div style={{ fontSize: "10px", color: "rgba(255,107,0,0.7)", fontWeight: 600 }}>✓ {product.warranty}</div>
      {selected && <div style={{ position: "absolute", top: 10, right: 10, width: 20, height: 20, borderRadius: "50%", background: "#ff6b00", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: "#000", fontWeight: 900 }}>✓</div>}
    </div>
  );
}

function Products({ selectedProduct, setSelectedProduct, setActiveTab }) {
  const [category, setCategory] = useState("All");
  const filtered = PRODUCTS.filter(p => category === "All" || p.category === category);
  return (
    <>
      <div style={{ display: "flex", gap: "8px", overflowX: "auto", paddingBottom: "12px", marginBottom: "14px", scrollbarWidth: "none" }}>
        {CATEGORIES.map(cat => (
          <button key={cat} onClick={() => setCategory(cat)} style={{ flexShrink: 0, background: category === cat ? "#ff6b00" : "rgba(255,255,255,0.05)", color: category === cat ? "#000" : "rgba(255,255,255,0.55)", border: `1px solid ${category === cat ? "#ff6b00" : "rgba(255,255,255,0.08)"}`, borderRadius: "6px", padding: "6px 13px", fontSize: "11px", fontWeight: 700, cursor: "pointer", fontFamily: "'DM Sans',sans-serif", whiteSpace: "nowrap" }}>{cat}</button>
        ))}
      </div>
      <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.3)", marginBottom: "14px" }}>{filtered.length} colour{filtered.length !== 1 ? "s" : ""} {category !== "All" ? `in ${category}` : "available"}</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
        {filtered.map(p => <ProductCard key={p.id} product={p} selected={selectedProduct?.id === p.id} onSelect={prod => { setSelectedProduct(prod); setActiveTab("visualizer"); }} />)}
      </div>
    </>
  );
}

// ─── VISUALIZER ───────────────────────────────────────────────────────────────

function Visualizer({ selectedProduct }) {
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const fileRef = useRef();

  const handleFile = e => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = ev => { setImage(ev.target.result); setResult(null); setError(null); }; r.readAsDataURL(f); };

  const visualize = async () => {
    if (!image || !selectedProduct) return;
    setLoading(true); setError(null);
    try {
      const base64 = image.split(",")[1];
      const mediaType = image.split(";")[0].split(":")[1];
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model: "claude-sonnet-4-20250514", max_tokens: 1000, system: "You are a deck design assistant for Valordek, a premium waterproof vinyl decking manufacturer. Analyze deck photos and describe how a specific Valordek color would look applied to that deck. Be vivid, specific, and inspiring. 3-4 sentences of visual description, then 2-3 bullet point design tips.", messages: [{ role: "user", content: [{ type: "image", source: { type: "base64", media_type: mediaType, data: base64 } }, { type: "text", text: `Analyze this deck/balcony and describe how Valordek's "${selectedProduct.name}" (${selectedProduct.category} — ${selectedProduct.description}) would look applied here. Be specific about how the color interacts with the visible surroundings, lighting, railings, and architecture.` }] }] })
      });
      const data = await res.json();
      setResult(data.content?.find(b => b.type === "text")?.text || "");
    } catch { setError("Something went wrong. Please try again."); }
    setLoading(false);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <div>
        <SectionHeader title="AI COLOR VISUALIZER" accent="VISUALIZER" />
        <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)", lineHeight: 1.5 }}>Upload a photo of your deck and AI will describe exactly how your chosen color will look.</p>
      </div>
      <div onDrop={e => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (!f) return; const r = new FileReader(); r.onload = ev => { setImage(ev.target.result); setResult(null); }; r.readAsDataURL(f); }} onDragOver={e => e.preventDefault()} onClick={() => !image && fileRef.current.click()} style={{ border: image ? "1.5px solid rgba(255,107,0,0.4)" : "2px dashed rgba(255,255,255,0.12)", borderRadius: "12px", background: image ? "transparent" : "rgba(255,255,255,0.02)", minHeight: image ? "auto" : "160px", display: "flex", alignItems: "center", justifyContent: "center", cursor: image ? "default" : "pointer", overflow: "hidden" }}>
        {image ? (
          <div style={{ width: "100%", position: "relative" }}>
            <img src={image} alt="Your deck" style={{ width: "100%", borderRadius: "10px", display: "block", maxHeight: "280px", objectFit: "cover" }} />
            {selectedProduct && (
              <div style={{ position: "absolute", bottom: 10, left: 10, right: 10, background: "rgba(0,0,0,0.78)", backdropFilter: "blur(8px)", borderRadius: "8px", padding: "8px 12px", display: "flex", alignItems: "center", gap: "8px" }}>
                <div style={{ width: 18, height: 18, borderRadius: "3px", overflow: "hidden", flexShrink: 0, border: "1px solid rgba(255,255,255,0.2)" }}><img src={selectedProduct.swatch} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} onError={e => { e.target.style.display = "none"; }} /></div>
                <span style={{ fontSize: "12px", color: "#fff", fontWeight: 600 }}><span style={{ color: "#ff6b00" }}>{selectedProduct.name}</span></span>
                <button onClick={e => { e.stopPropagation(); fileRef.current.click(); }} style={{ marginLeft: "auto", fontSize: "11px", color: "rgba(255,255,255,0.4)", background: "none", border: "none", cursor: "pointer", textDecoration: "underline" }}>Change</button>
              </div>
            )}
          </div>
        ) : (
          <div style={{ textAlign: "center", padding: "32px 20px" }}>
            <div style={{ fontSize: "36px", marginBottom: "10px" }}>📸</div>
            <div style={{ fontWeight: 700, color: "#fff", marginBottom: "5px", fontSize: "15px" }}>Upload your deck photo</div>
            <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.35)" }}>Tap to browse · JPG or PNG</div>
          </div>
        )}
        <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} style={{ display: "none" }} />
      </div>
      {!selectedProduct && image && <div style={{ textAlign: "center", fontSize: "13px", color: "rgba(255,107,0,0.8)", background: "rgba(255,107,0,0.08)", borderRadius: "8px", padding: "12px", border: "1px solid rgba(255,107,0,0.2)" }}>← Go to Products and select a color first</div>}
      {image && selectedProduct && <button onClick={visualize} disabled={loading} style={{ background: loading ? "rgba(255,107,0,0.4)" : "linear-gradient(135deg,#ff6b00,#ff9500)", color: "#000", border: "none", borderRadius: "10px", padding: "15px", fontSize: "15px", fontWeight: 900, fontFamily: "'Bebas Neue',sans-serif", letterSpacing: "0.1em", cursor: loading ? "not-allowed" : "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>{loading ? <><span style={{ display: "inline-block", animation: "spin 1s linear infinite" }}>⟳</span> ANALYZING...</> : "✦ VISUALIZE WITH AI"}</button>}
      {result && <div style={{ background: "rgba(255,107,0,0.06)", border: "1.5px solid rgba(255,107,0,0.2)", borderRadius: "12px", padding: "18px" }}><div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}><div style={{ width: 8, height: 8, borderRadius: "50%", background: "#ff6b00" }} /><span style={{ fontSize: "10px", fontWeight: 800, color: "#ff6b00", letterSpacing: "0.12em", textTransform: "uppercase" }}>AI Preview — {selectedProduct.name}</span></div><div style={{ fontSize: "14px", color: "rgba(255,255,255,0.82)", lineHeight: 1.75, whiteSpace: "pre-wrap" }}>{result}</div></div>}
      {error && <div style={{ color: "#ff4444", fontSize: "13px", textAlign: "center" }}>{error}</div>}
    </div>
  );
}

// ─── CALCULATOR ───────────────────────────────────────────────────────────────

function Calculator() {
  const [length, setLength] = useState(""); const [width, setWidth] = useState(""); const [unit, setUnit] = useState("ft"); const [result, setResult] = useState(null);
  const calculate = () => {
    let l = parseFloat(length), w = parseFloat(width);
    if (!l || !w || l <= 0 || w <= 0) return;
    if (unit === "m") { l *= 3.28084; w *= 3.28084; }
    if (unit === "in") { l /= 12; w /= 12; }
    const actualSqFt = l * w;
    const overlapL = l + 1, overlapW = w + 1;
    let deckWidth = overlapW, deckLength = overlapL;
    if (overlapL < overlapW) { deckWidth = overlapL; deckLength = overlapW; }
    const numStrips = Math.ceil(deckWidth / 6);
    const stripLength = Math.ceil(deckLength * 10) / 10;
    const totalMaterialSqFt = numStrips * 6 * stripLength;
    const pailsNeeded = Math.ceil(actualSqFt / 400);
    setResult({ actualL: l.toFixed(1), actualW: w.toFixed(1), actualSqFt: actualSqFt.toFixed(1), overlapL: overlapL.toFixed(1), overlapW: overlapW.toFixed(1), numStrips, stripLength: stripLength.toFixed(1), totalMaterialSqFt: totalMaterialSqFt.toFixed(1), pailsNeeded });
  };
  const inp = { background: "rgba(255,255,255,0.06)", border: "1.5px solid rgba(255,255,255,0.12)", borderRadius: "8px", padding: "12px 14px", color: "#fff", fontSize: "16px", fontFamily: "'DM Sans',sans-serif", width: "100%", outline: "none", WebkitAppearance: "none" };
  const lbl = { fontSize: "11px", fontWeight: 700, color: "rgba(255,255,255,0.4)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "6px", display: "block" };
  const row = (label, val, hi, sub) => <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: sub ? "8px 0" : "12px 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}><span style={{ fontSize: sub ? "12px" : "13px", color: sub ? "rgba(255,255,255,0.35)" : "rgba(255,255,255,0.65)" }}>{label}</span><span style={{ fontSize: sub ? "12px" : "14px", fontWeight: 700, color: hi ? "#ff6b00" : "#fff" }}>{val}</span></div>;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <div><SectionHeader title="MATERIAL CALCULATOR" accent="CALCULATOR" /><p style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)", lineHeight: 1.5 }}>Enter your deck dimensions to get exact material quantities.</p></div>
      <div style={{ display: "flex", gap: "8px" }}>{["ft", "m", "in"].map(u => <button key={u} onClick={() => { setUnit(u); setResult(null); }} style={{ flex: 1, background: unit === u ? "#ff6b00" : "rgba(255,255,255,0.05)", color: unit === u ? "#000" : "rgba(255,255,255,0.5)", border: `1px solid ${unit === u ? "#ff6b00" : "rgba(255,255,255,0.08)"}`, borderRadius: "6px", padding: "8px", fontSize: "12px", fontWeight: 700, cursor: "pointer", fontFamily: "'DM Sans',sans-serif" }}>{u === "ft" ? "Feet" : u === "m" ? "Metres" : "Inches"}</button>)}</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
        <div><label style={lbl}>Length ({unit})</label><input type="number" placeholder="e.g. 10" value={length} onChange={e => { setLength(e.target.value); setResult(null); }} style={inp} inputMode="decimal" /></div>
        <div><label style={lbl}>Width ({unit})</label><input type="number" placeholder="e.g. 10" value={width} onChange={e => { setWidth(e.target.value); setResult(null); }} style={inp} inputMode="decimal" /></div>
      </div>
      <button onClick={calculate} style={{ background: "linear-gradient(135deg,#ff6b00,#ff9500)", color: "#000", border: "none", borderRadius: "10px", padding: "15px", fontSize: "15px", fontWeight: 900, fontFamily: "'Bebas Neue',sans-serif", letterSpacing: "0.1em", cursor: "pointer" }}>⟳ CALCULATE MATERIALS</button>
      {result && (
        <div style={{ ...S.card, padding: 0, overflow: "hidden" }}>
          <div style={{ padding: "16px", borderBottom: "1px solid rgba(255,255,255,0.07)", background: "rgba(255,107,0,0.05)" }}>
            <div style={S.sectionLabel}>📐 Deck Dimensions</div>
            {row("Actual deck size", `${result.actualL}′ × ${result.actualW}′`)}
            {row("Actual area", `${result.actualSqFt} sq ft`)}
            {row("With overlaps (6″ each side)", `${result.overlapL}′ × ${result.overlapW}′`, false, true)}
          </div>
          <div style={{ padding: "16px", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
            <div style={S.sectionLabel}>🟫 Vinyl Membrane</div>
            {row("Roll width", "6′ (standard)")}
            {row("Number of strips required", `${result.numStrips} strip${result.numStrips > 1 ? "s" : ""}`, true)}
            {row("Length per strip", `${result.stripLength}′`)}
            {row("Total material area", `${result.totalMaterialSqFt} sq ft`, false, true)}
            <div style={{ marginTop: "10px", padding: "10px 12px", background: "rgba(255,107,0,0.08)", borderRadius: "8px", border: "1px solid rgba(255,107,0,0.2)", fontSize: "12px", color: "rgba(255,255,255,0.6)", lineHeight: 1.5 }}>💡 Order <strong style={{ color: "#fff" }}>{result.numStrips} piece{result.numStrips > 1 ? "s" : ""}</strong> of vinyl membrane, each <strong style={{ color: "#fff" }}>{result.stripLength}′ long × 6′ wide</strong></div>
          </div>
          <div style={{ padding: "16px" }}>
            <div style={S.sectionLabel}>🪣 Adhesive</div>
            {row("Coverage per pail", "400 sq ft")}
            {row("Pails required", `${result.pailsNeeded} pail${result.pailsNeeded > 1 ? "s" : ""}`, true)}
            <div style={{ marginTop: "10px", padding: "10px 12px", background: "rgba(255,107,0,0.08)", borderRadius: "8px", border: "1px solid rgba(255,107,0,0.2)", fontSize: "12px", color: "rgba(255,255,255,0.6)", lineHeight: 1.5 }}>💡 Based on <strong style={{ color: "#fff" }}>{result.actualSqFt} sq ft</strong> actual deck area</div>
          </div>
        </div>
      )}
      <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.25)", lineHeight: 1.6, textAlign: "center" }}>Estimates include standard 6″ overlap allowance. For complex shapes, contact a Valordek dealer for an exact quote.</div>
    </div>
  );
}

// ─── ACCESSORIES ──────────────────────────────────────────────────────────────

function Accessories() {
  const [filter, setFilter] = useState("All");
  const cats = ["All", ...ACCESSORIES.map(a => a.category)];
  const groups = filter === "All" ? ACCESSORIES : ACCESSORIES.filter(a => a.category === filter);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <div>
        <SectionHeader title="INSTALLATION ACCESSORIES" accent="ACCESSORIES" />
        <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)", lineHeight: 1.5 }}>Everything you need to complete your Valordek installation — adhesives, drains, flashing, and tools.</p>
      </div>
      <div style={{ display: "flex", gap: "8px", overflowX: "auto", paddingBottom: "8px", scrollbarWidth: "none" }}>
        {cats.map(c => <button key={c} onClick={() => setFilter(c)} style={{ flexShrink: 0, background: filter === c ? "#ff6b00" : "rgba(255,255,255,0.05)", color: filter === c ? "#000" : "rgba(255,255,255,0.55)", border: `1px solid ${filter === c ? "#ff6b00" : "rgba(255,255,255,0.08)"}`, borderRadius: "6px", padding: "6px 13px", fontSize: "11px", fontWeight: 700, cursor: "pointer", fontFamily: "'DM Sans',sans-serif", whiteSpace: "nowrap" }}>{c}</button>)}
      </div>
      {groups.map(group => (
        <div key={group.category}>
          <div style={{ fontSize: "11px", fontWeight: 800, color: "#ff6b00", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "12px", paddingBottom: "8px", borderBottom: "1px solid rgba(255,107,0,0.15)" }}>{group.category}</div>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {group.items.map(item => (
              <div key={item.name} style={S.card}>
                {item.img && <div style={{ width: "100%", height: "140px", borderRadius: "8px", overflow: "hidden", marginBottom: "12px", background: "rgba(255,255,255,0.05)" }}><img src={item.img} alt={item.name} style={{ width: "100%", height: "100%", objectFit: "contain" }} onError={e => { e.target.parentElement.style.display = "none"; }} /></div>}
                <div style={{ fontSize: "15px", fontWeight: 800, color: "#fff", fontFamily: "'Bebas Neue',sans-serif", letterSpacing: "0.04em", marginBottom: "6px" }}>{item.name}</div>
                <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.55)", lineHeight: 1.6, marginBottom: "10px" }}>{item.desc}</div>
                <div style={{ display: "flex", flexDirection: "column", gap: "4px", marginBottom: "10px" }}>
                  {item.specs.map(s => <div key={s} style={{ fontSize: "11px", color: "rgba(255,255,255,0.4)", display: "flex", gap: "6px" }}><span style={{ color: "#ff6b00", flexShrink: 0 }}>•</span>{s}</div>)}
                </div>
                <div style={{ fontSize: "11px", color: "rgba(255,107,0,0.7)", fontWeight: 600 }}>📦 {item.packaging}</div>
              </div>
            ))}
          </div>
        </div>
      ))}
      <div style={{ ...S.card, background: "rgba(255,107,0,0.06)", border: "1.5px solid rgba(255,107,0,0.2)", textAlign: "center" }}>
        <div style={{ fontSize: "14px", fontWeight: 700, color: "#fff", marginBottom: "6px" }}>Not sure what you need?</div>
        <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.4)", marginBottom: "14px" }}>Call us at 1-888-400-6155 or message on WhatsApp — we'll walk you through exactly what your project requires.</div>
        <OrangeBtn href="https://www.valordek.com/contact">CONTACT US →</OrangeBtn>
      </div>
    </div>
  );
}

// ─── ABOUT ────────────────────────────────────────────────────────────────────

function About() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <div>
        <SectionHeader title="ABOUT VALORDEK" accent="VALORDEK" />
        <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)", lineHeight: 1.5 }}>Built by installers. Not designed in a boardroom.</p>
      </div>

      <div style={{ ...S.card, background: "linear-gradient(135deg,rgba(255,107,0,0.1),rgba(255,107,0,0.03))", border: "1.5px solid rgba(255,107,0,0.2)" }}>
        <div style={{ fontSize: "22px", fontFamily: "'Bebas Neue',sans-serif", letterSpacing: "0.06em", marginBottom: "10px" }}>Striving to be something different</div>
        <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.6)", lineHeight: 1.7 }}>As a family-owned and operated business, Valordek wasn't built on buying power — it was built on years of installation work and direct customer feedback.</div>
      </div>

      {[
        { year: "1998", title: "Where It Started", body: "Founded as Canadian Siding and Sundecks Ltd. — a three-person crew working out of a 600 sq ft garage in Surrey, BC. Installing siding, soffit, and sundecks every day, in the rain, watching how materials performed over time." },
        { year: "2007", title: "All Seasons Waterproofing", body: "Decking and waterproofing became the full focus. Incorporated as All Seasons Waterproofing and moved into a warehouse. Grew from a small crew into a wholesale operation serving the Lower Mainland." },
        { year: "2015", title: "R&D Begins", body: "After years of watching other manufacturers' products crack, fade, and fail in Canadian conditions, they started building their own. Three years of research, development, and certification followed." },
        { year: "2018", title: "Valordek Launches", body: "After working with CCMC and Intertek to certify PVC formulations rated for -40°C to 80°C, Valordek launched with 11 colours across three style lines." },
      ].map(e => (
        <div key={e.year} style={{ display: "flex", gap: "14px" }}>
          <div style={{ flexShrink: 0, width: 44, height: 44, borderRadius: "8px", background: "rgba(255,107,0,0.15)", border: "1px solid rgba(255,107,0,0.3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", fontWeight: 900, color: "#ff6b00", letterSpacing: "0.05em", textAlign: "center", lineHeight: 1.2 }}>{e.year}</div>
          <div><div style={{ fontSize: "14px", fontWeight: 700, color: "#fff", marginBottom: "4px" }}>{e.title}</div><div style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)", lineHeight: 1.65 }}>{e.body}</div></div>
        </div>
      ))}

      <div style={S.card}>
        <div style={S.sectionLabel}>Today</div>
        <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.6)", lineHeight: 1.7, marginBottom: "14px" }}>Valordek operates out of an 8,100 sq ft warehouse in Surrey, BC — every product, accessory, and adhesive in stock. No backorders. 19 authorized dealers across Western Canada. When you call, you get Evan or Sukh — people who have personally installed vinyl decking on hundreds of projects.</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
          {[["25+", "Years Experience"], ["19", "Authorized Dealers"], ["4.7★", "Google Rating"], ["11", "Colours Available"]].map(([val, lbl]) => (
            <div key={lbl} style={{ background: "rgba(255,107,0,0.07)", borderRadius: "8px", padding: "12px", textAlign: "center" }}>
              <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: "26px", color: "#ff6b00", letterSpacing: "0.04em" }}>{val}</div>
              <div style={{ fontSize: "10px", color: "rgba(255,255,255,0.4)", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase" }}>{lbl}</div>
            </div>
          ))}
        </div>
      </div>

      <OrangeBtn href="https://www.valordek.com/our-story">READ FULL STORY →</OrangeBtn>
    </div>
  );
}

// ─── WARRANTY ─────────────────────────────────────────────────────────────────

function Warranty() {
  const [open, setOpen] = useState(null);
  const faqs = [
    { q: "What's covered?", a: "Manufacturing defects that cause leaks, and the waterproofing integrity of the vinyl membrane itself." },
    { q: "What's NOT covered?", a: "Improper installation, abuse, or misuse. Natural fading, discoloration, or wear over time. Issues from improper sub-structure preparation. Sealant failure (sealants require annual inspection). Installation workmanship — Valordek warrants only the vinyl product itself." },
    { q: "What maintenance is required?", a: "Sealant areas require annual inspection. Regular cleaning and maintenance. Membrane must be installed using only Valordek-approved adhesives per manufacturer specifications." },
    { q: "How do I make a claim?", a: "Submit in writing to Valordek, 17514 55B Avenue, Surrey, BC V3S 7G6. Include your name, address, telephone number, and a brief description of the problem. Your installer should have a warranty registration form from time of installation." },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <div>
        <SectionHeader title="WARRANTY" accent="WARRANTY" />
        <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)", lineHeight: 1.5 }}>Valordek stands behind every vinyl decking membrane we manufacture.</p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {[
          { series: "Fuzzy-Back 68mil", label: "Premium Series", waterproof: "10 Years", appearance: "5 Years", color: "#ff6b00" },
          { series: "Smooth-Back 60mil", label: "Ultra Series", waterproof: "15 Years", appearance: "5 Years", color: "#ffaa00" },
        ].map(w => (
          <div key={w.series} style={{ ...S.card, borderColor: `${w.color}44` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px" }}>
              <div><div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: "18px", letterSpacing: "0.06em", color: "#fff" }}>{w.series}</div><div style={{ fontSize: "11px", color: "rgba(255,255,255,0.4)" }}>{w.label}</div></div>
              <div style={{ background: `${w.color}22`, border: `1px solid ${w.color}55`, borderRadius: "6px", padding: "4px 10px", fontSize: "11px", fontWeight: 800, color: w.color }}>{w.waterproof}</div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
              {[["Waterproofing", w.waterproof], ["Appearance", w.appearance]].map(([lbl, val]) => (
                <div key={lbl} style={{ background: "rgba(255,255,255,0.04)", borderRadius: "6px", padding: "10px", textAlign: "center" }}>
                  <div style={{ fontSize: "18px", fontFamily: "'Bebas Neue',sans-serif", color: w.color }}>{val}</div>
                  <div style={{ fontSize: "10px", color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: "0.06em" }}>{lbl}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div style={{ ...S.card, background: "rgba(255,200,0,0.06)", border: "1px solid rgba(255,200,0,0.2)", fontSize: "12px", color: "rgba(255,255,255,0.55)", lineHeight: 1.6 }}>
        ⚠️ Warranties are only valid when the product has been installed by a certified installer using Valordek-approved adhesives and system components.
      </div>

      <div>
        <div style={{ ...S.sectionLabel, marginBottom: "10px" }}>Common Questions</div>
        {faqs.map((f, i) => (
          <div key={i} style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
            <button onClick={() => setOpen(open === i ? null : i)} style={{ width: "100%", background: "none", border: "none", padding: "14px 0", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", textAlign: "left", gap: "12px" }}>
              <span style={{ fontSize: "13px", fontWeight: 700, color: "#fff" }}>{f.q}</span>
              <span style={{ color: "#ff6b00", fontSize: "16px", flexShrink: 0, transform: open === i ? "rotate(45deg)" : "none", transition: "transform 0.2s" }}>+</span>
            </button>
            {open === i && <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.55)", lineHeight: 1.7, paddingBottom: "14px" }}>{f.a}</div>}
          </div>
        ))}
      </div>

      <OrangeBtn href="https://www.valordek.com/warranty">FULL WARRANTY DETAILS →</OrangeBtn>
    </div>
  );
}

// ─── RESOURCES ────────────────────────────────────────────────────────────────

function Resources() {
  const [tab, setTab] = useState("product");
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <div>
        <SectionHeader title="TECHNICAL RESOURCES" accent="RESOURCES" />
        <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)", lineHeight: 1.5 }}>Technical drawings, product sheets, and installation specs for contractors, architects, and DIYers.</p>
      </div>
      <div style={{ display: "flex", gap: "8px" }}>
        {[["product", "📄 Product Info"], ["technical", "📐 Technical Drawings"]].map(([id, lbl]) => (
          <button key={id} onClick={() => setTab(id)} style={{ flex: 1, background: tab === id ? "#ff6b00" : "rgba(255,255,255,0.05)", color: tab === id ? "#000" : "rgba(255,255,255,0.55)", border: `1px solid ${tab === id ? "#ff6b00" : "rgba(255,255,255,0.08)"}`, borderRadius: "6px", padding: "8px", fontSize: "11px", fontWeight: 700, cursor: "pointer", fontFamily: "'DM Sans',sans-serif" }}>{lbl}</button>
        ))}
      </div>

      {tab === "product" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {RESOURCES_PRODUCT.map(r => (
            <a key={r.name} href={r.url} target="_blank" rel="noreferrer" style={{ ...S.card, display: "flex", alignItems: "center", justifyContent: "space-between", textDecoration: "none", gap: "12px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ fontSize: "20px" }}>📄</span>
                <span style={{ fontSize: "13px", fontWeight: 600, color: "#fff" }}>{r.name}</span>
              </div>
              <span style={{ color: "#ff6b00", fontSize: "16px", flexShrink: 0 }}>↓</span>
            </a>
          ))}
        </div>
      )}

      {tab === "technical" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.35)", marginBottom: "4px" }}>23 technical drawings available. Download from the Valordek website.</div>
          {RESOURCES_TECHNICAL.map(name => (
            <div key={name} style={{ ...S.card, display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ fontSize: "18px" }}>📐</span>
              <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.75)" }}>{name}</span>
            </div>
          ))}
          <OrangeBtn href="https://www.valordek.com/resources">DOWNLOAD ALL DRAWINGS →</OrangeBtn>
        </div>
      )}
    </div>
  );
}

// ─── CONTACT ─────────────────────────────────────────────────────────────────

function Contact() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <div>
        <SectionHeader title="GET IN TOUCH" accent="IN TOUCH" />
        <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)", lineHeight: 1.5 }}>Ready to spend more time enjoying your deck than maintaining it? Let's talk vinyl.</p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {[
          { icon: "📞", label: "Phone", value: "1-888-400-6155", href: "tel:18884006155" },
          { icon: "💬", label: "WhatsApp", value: "Message us on WhatsApp", href: "https://wa.me/16045760754" },
          { icon: "✉️", label: "Email", value: "info@valordek.com", href: "mailto:info@valordek.com" },
          { icon: "📍", label: "Address", value: "17514 55B Avenue, Surrey, BC V3S 7G6", href: "https://goo.gl/maps/iU2c94mr79y" },
        ].map(c => (
          <a key={c.label} href={c.href} target="_blank" rel="noreferrer" style={{ ...S.card, display: "flex", alignItems: "center", gap: "14px", textDecoration: "none" }}>
            <div style={{ width: 40, height: 40, borderRadius: "8px", background: "rgba(255,107,0,0.12)", border: "1px solid rgba(255,107,0,0.25)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px", flexShrink: 0 }}>{c.icon}</div>
            <div><div style={{ fontSize: "10px", color: "#ff6b00", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "2px" }}>{c.label}</div><div style={{ fontSize: "13px", color: "#fff", fontWeight: 600 }}>{c.value}</div></div>
            <span style={{ marginLeft: "auto", color: "#ff6b00" }}>→</span>
          </a>
        ))}
      </div>

      <div style={{ display: "flex", gap: "10px" }}>
        <OrangeBtn href="https://www.valordek.com/find-a-dealer">🔍 FIND A DEALER</OrangeBtn>
        <a href="https://www.valordek.com/become-a-dealer" target="_blank" rel="noreferrer" style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", padding: "11px 16px", fontSize: "12px", fontWeight: 800, color: "#fff", textDecoration: "none", letterSpacing: "0.05em" }}>BECOME A DEALER</a>
      </div>

      <div style={S.card}>
        <div style={S.sectionLabel}>Follow Us</div>
        <div style={{ display: "flex", gap: "10px" }}>
          {[{ name: "Instagram", icon: "📸", url: "https://www.instagram.com/valordek/" }, { name: "Facebook", icon: "👍", url: "https://www.facebook.com/valordek" }].map(s => (
            <a key={s.name} href={s.url} target="_blank" rel="noreferrer" style={{ flex: 1, background: "rgba(255,107,0,0.08)", border: "1px solid rgba(255,107,0,0.2)", borderRadius: "8px", padding: "12px", textAlign: "center", textDecoration: "none" }}>
              <div style={{ fontSize: "22px", marginBottom: "4px" }}>{s.icon}</div>
              <div style={{ fontSize: "11px", fontWeight: 700, color: "#ff6b00" }}>@valordek</div>
              <div style={{ fontSize: "10px", color: "rgba(255,255,255,0.35)" }}>{s.name}</div>
            </a>
          ))}
        </div>
      </div>

      <div style={{ ...S.card, fontSize: "12px", color: "rgba(255,255,255,0.35)", lineHeight: 1.6, textAlign: "center" }}>
        A division of <strong style={{ color: "rgba(255,255,255,0.5)" }}>All Seasons Waterproofing</strong><br />Surrey, BC · Serving Western Canada & Pacific Northwest USA
      </div>
    </div>
  );
}

// ─── APP SHELL ────────────────────────────────────────────────────────────────

const TABS = [
  { id: "products", label: "Products", icon: "🗂" },
  { id: "visualizer", label: "Visualizer", icon: "🎨" },
  { id: "calculator", label: "Calculator", icon: "📐" },
  { id: "accessories", label: "Accessories", icon: "🔧" },
  { id: "about", label: "About", icon: "🏢" },
  { id: "warranty", label: "Warranty", icon: "✅" },
  { id: "resources", label: "Resources", icon: "📄" },
  { id: "contact", label: "Contact", icon: "📞" },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("products");
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <div style={{ minHeight: "100vh", background: "#0d0d0d", fontFamily: "'DM Sans',sans-serif", color: "#fff" }}>

      {/* Header */}
      <header style={{ borderBottom: "1px solid rgba(255,255,255,0.06)", padding: "0 20px", display: "flex", alignItems: "center", justifyContent: "space-between", height: "56px", position: "sticky", top: 0, background: "rgba(13,13,13,0.95)", backdropFilter: "blur(12px)", zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center" }}>
          <img
            src="https://www.valordek.com/application/themes/valordek/images/valordek-logo.svg"
            alt="Valordek"
            style={{ height: "28px", width: "auto", filter: "brightness(0) invert(1)" }}
            onError={e => {
              e.target.style.display = "none";
              e.target.nextSibling.style.display = "flex";
            }}
          />
          <div style={{ display: "none", alignItems: "center", gap: "8px" }}>
            <div style={{ width: 28, height: 28, background: "#ff6b00", borderRadius: "5px", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Bebas Neue',sans-serif", fontSize: "16px", color: "#000" }}>V</div>
            <span style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: "21px", letterSpacing: "0.12em" }}>VALOR<span style={{ color: "#ff6b00" }}>DEK</span></span>
          </div>
        </div>
        {selectedProduct && (
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <div style={{ width: 18, height: 18, borderRadius: "3px", overflow: "hidden", border: "1px solid rgba(255,255,255,0.15)" }}><img src={selectedProduct.swatch} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} onError={e => e.target.style.display = "none"} /></div>
            <span style={{ color: "#ff6b00", fontWeight: 700, fontSize: "11px" }}>{selectedProduct.name}</span>
          </div>
        )}
      </header>

      {/* Hero */}
      {activeTab === "products" && (
        <div style={{ background: "linear-gradient(135deg,#111 0%,#1a0a00 60%,#111 100%)", padding: "28px 20px 22px", borderBottom: "1px solid rgba(255,107,0,0.12)" }}>
          <div style={{ fontSize: "10px", color: "#ff6b00", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "8px" }}>Waterproof Vinyl Decking · North America</div>
          <h1 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: "38px", letterSpacing: "0.04em", lineHeight: 1.05, marginBottom: "10px" }}>BUILD YOUR <span style={{ color: "#ff6b00" }}>PERFECT</span> DECK</h1>
          <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>{["Factory-Direct", "10–15 Yr Warranty", "UV Stabilized PVC"].map(f => <div key={f} style={{ display: "flex", alignItems: "center", gap: "5px", fontSize: "11px", color: "rgba(255,255,255,0.45)" }}><span style={{ color: "#ff6b00" }}>✓</span>{f}</div>)}</div>
        </div>
      )}

      {/* Tab scroll bar */}
      <div style={{ display: "flex", overflowX: "auto", borderBottom: "1px solid rgba(255,255,255,0.06)", background: "#0d0d0d", position: "sticky", top: "56px", zIndex: 90, scrollbarWidth: "none" }}>
        {TABS.map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{ flexShrink: 0, background: "none", border: "none", borderBottom: activeTab === tab.id ? "2.5px solid #ff6b00" : "2.5px solid transparent", color: activeTab === tab.id ? "#ff6b00" : "rgba(255,255,255,0.38)", padding: "12px 16px", fontSize: "11px", fontWeight: 700, cursor: "pointer", fontFamily: "'DM Sans',sans-serif", letterSpacing: "0.04em", whiteSpace: "nowrap", transition: "all 0.2s" }}>
            <span style={{ marginRight: "5px" }}>{tab.icon}</span>{tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
        {activeTab === "products" && <Products selectedProduct={selectedProduct} setSelectedProduct={setSelectedProduct} setActiveTab={setActiveTab} />}
        {activeTab === "visualizer" && (
          <>
            <Visualizer selectedProduct={selectedProduct} />
            <div style={{ marginTop: "24px", ...S.card, background: "rgba(255,107,0,0.06)", border: "1.5px solid rgba(255,107,0,0.18)", textAlign: "center" }}>
              <div style={{ fontSize: "14px", fontWeight: 700, color: "#fff", marginBottom: "5px" }}>Ready to order?</div>
              <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.4)", marginBottom: "14px" }}>Factory-direct pricing. Find a certified dealer near you.</div>
              <OrangeBtn href="https://www.valordek.com/find-a-dealer">FIND A DEALER →</OrangeBtn>
            </div>
          </>
        )}
        {activeTab === "calculator" && <Calculator />}
        {activeTab === "accessories" && <Accessories />}
        {activeTab === "about" && <About />}
        {activeTab === "warranty" && <Warranty />}
        {activeTab === "resources" && <Resources />}
        {activeTab === "contact" && <Contact />}
      </div>
      <div style={{ height: "40px" }} />
    </div>
  );
}
