import { useState, useEffect, useRef } from "react";

// ─── Data ────────────────────────────────────────────────────────────────────

const LANGUAGES = [
  { code: "en", label: "English", native: "English", flag: "🇬🇧" },
  { code: "kn", label: "Kannada", native: "ಕನ್ನಡ", flag: "🇮🇳" },
  { code: "tu", label: "Tulu", native: "ತುಳು", flag: "🌊" },
];

const TRANSLATIONS = {
  en: {
    tagline: "Turn E-Waste Into Rewards",
    subtitle: "Drop off, earn points, redeem at local shops & ration stores",
    searchPlaceholder: "Search e-waste items...",
    addedItems: "Items to Submit",
    noItems: "No items added yet",
    submitBtn: "Submit & Earn Rewards",
    rewardTitle: "🎉 Congratulations!",
    rewardSubtitle: "Your e-waste helps the planet",
    pointsEarned: "Points Earned",
    redeemAt: "Redeem At",
    shop1: "Local Kirana Shops",
    shop2: "Ration / PDS Stores",
    shop3: "Partner Supermarkets",
    receiptId: "Receipt ID",
    date: "Date",
    newSubmission: "New Submission",
    qty: "Qty",
    pts: "pts",
    total: "Total",
    categories: ["All", "Phones", "Computers", "Appliances", "Batteries", "Cables"],
    removeItem: "Remove",
  },
  kn: {
    tagline: "ಇ-ತ್ಯಾಜ್ಯವನ್ನು ಬಹುಮಾನವಾಗಿ ಪರಿವರ್ತಿಸಿ",
    subtitle: "ಸಲ್ಲಿಸಿ, ಅಂಕಗಳನ್ನು ಗಳಿಸಿ, ಸ್ಥಳೀಯ ಅಂಗಡಿಗಳಲ್ಲಿ ರಿಡೀಮ್ ಮಾಡಿ",
    searchPlaceholder: "ಇ-ತ್ಯಾಜ್ಯ ಹುಡುಕಿ...",
    addedItems: "ಸಲ್ಲಿಸಬೇಕಾದ ವಸ್ತುಗಳು",
    noItems: "ಯಾವುದೇ ವಸ್ತುಗಳನ್ನು ಸೇರಿಸಲಾಗಿಲ್ಲ",
    submitBtn: "ಸಲ್ಲಿಸಿ ಮತ್ತು ಬಹುಮಾನ ಗಳಿಸಿ",
    rewardTitle: "🎉 ಅಭಿನಂದನೆಗಳು!",
    rewardSubtitle: "ನಿಮ್ಮ ಇ-ತ್ಯಾಜ್ಯ ಗ್ರಹಕ್ಕೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ",
    pointsEarned: "ಗಳಿಸಿದ ಅಂಕಗಳು",
    redeemAt: "ರಿಡೀಮ್ ಮಾಡಿ",
    shop1: "ಸ್ಥಳೀಯ ಕಿರಾಣಿ ಅಂಗಡಿಗಳು",
    shop2: "ರೇಷನ್ / PDS ಅಂಗಡಿಗಳು",
    shop3: "ಪಾಲುದಾರ ಸೂಪರ್ ಮಾರ್ಕೆಟ್",
    receiptId: "ರಸೀದಿ ID",
    date: "ದಿನಾಂಕ",
    newSubmission: "ಹೊಸ ಸಲ್ಲಿಕೆ",
    qty: "ಸಂಖ್ಯೆ",
    pts: "ಅಂಕ",
    total: "ಒಟ್ಟು",
    categories: ["ಎಲ್ಲಾ", "ಫೋನ್", "ಕಂಪ್ಯೂಟರ್", "ಉಪಕರಣ", "ಬ್ಯಾಟರಿ", "ಕೇಬಲ್"],
    removeItem: "ತೆಗೆ",
  },
  tu: {
    tagline: "ಇ-ತ್ಯಾಜ್ಯೊನು ಬಹುಮಾನೊ ಆದ್ ಮಲ್ಪುಲೆ",
    subtitle: "ಕೊರಿಯೆ, ಅಂಕೊ ಗಳಿಕೆ, ಊರುದ ಅಂಗಡಿಡ್ ರಿಡೀಮ್ ಮಲ್ಪುಲೆ",
    searchPlaceholder: "ಇ-ತ್ಯಾಜ್ಯ ತೂಪುಲೆ...",
    addedItems: "ಕೊರಿಯೆರೆ ವಸ್ತು",
    noItems: "ಯಾನೊವೇ ವಸ್ತು ಸೇರ್ತಿಜ್ಜಿ",
    submitBtn: "ಕೊರಿಯೆ ಬೊಕ್ಕ ಬಹುಮಾನ ಗಳಿಕೆ",
    rewardTitle: "🎉 ಅಭಿನಂದನೆ!",
    rewardSubtitle: "ನಿಕ್ಕ್ ಇ-ತ್ಯಾಜ್ಯ ಭೂಮಿಗ್ ಸಹಾಯ ಮಲ್ಪುಂಡು",
    pointsEarned: "ಗಳಿಕೆ ಅಂಕ",
    redeemAt: "ರಿಡೀಮ್ ಮಲ್ಪುಲೆ",
    shop1: "ಊರುದ ಕಿರಾಣಿ ಅಂಗಡಿ",
    shop2: "ರೇಷನ್ ಅಂಗಡಿ",
    shop3: "ಪಾಲ್ದಾರ ಸೂಪರ್ ಮಾರ್ಟ್",
    receiptId: "ರಸೀದಿ ID",
    date: "ದಿನ",
    newSubmission: "ಪೊಸ ಕೊರ್ಪು",
    qty: "ಎಣ್ಣ್",
    pts: "ಅಂಕ",
    total: "ಒಟ್ಟು",
    categories: ["ಎಲ್ಲ", "ಫೋನ್", "ಕಂಪ್ಯೂಟರ್", "ಉಪಕರಣ", "ಬ್ಯಾಟರಿ", "ಕೇಬಲ್"],
    removeItem: "ತೆಗ",
  },
};

const E_WASTE_ITEMS = [
  { id: 1, name: "Smartphone", category: "Phones", icon: "📱", points: 50 },
  { id: 2, name: "Feature Phone", category: "Phones", icon: "📞", points: 20 },
  { id: 3, name: "Tablet", category: "Phones", icon: "📟", points: 60 },
  { id: 4, name: "Laptop", category: "Computers", icon: "💻", points: 120 },
  { id: 5, name: "Desktop PC", category: "Computers", icon: "🖥️", points: 150 },
  { id: 6, name: "Keyboard", category: "Computers", icon: "⌨️", points: 15 },
  { id: 7, name: "Mouse", category: "Computers", icon: "🖱️", points: 10 },
  { id: 8, name: "Monitor", category: "Computers", icon: "🖥️", points: 80 },
  { id: 9, name: "Television", category: "Appliances", icon: "📺", points: 200 },
  { id: 10, name: "Refrigerator", category: "Appliances", icon: "🧊", points: 300 },
  { id: 11, name: "Washing Machine", category: "Appliances", icon: "🫧", points: 250 },
  { id: 12, name: "Microwave", category: "Appliances", icon: "🍲", points: 100 },
  { id: 13, name: "AA Batteries", category: "Batteries", icon: "🔋", points: 5 },
  { id: 14, name: "Lithium Battery Pack", category: "Batteries", icon: "⚡", points: 30 },
  { id: 15, name: "Car Battery", category: "Batteries", icon: "🚗", points: 80 },
  { id: 16, name: "USB Cable", category: "Cables", icon: "🔌", points: 3 },
  { id: 17, name: "Power Cable", category: "Cables", icon: "🔋", points: 5 },
  { id: 18, name: "Charger", category: "Cables", icon: "🔌", points: 8 },
  { id: 19, name: "Earphones", category: "Cables", icon: "🎧", points: 12 },
  { id: 20, name: "Router / Modem", category: "Computers", icon: "📡", points: 35 },
  { id: 21, name: "Printer", category: "Appliances", icon: "🖨️", points: 70 },
  { id: 22, name: "Camera", category: "Phones", icon: "📷", points: 45 },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────
function generateReceiptId() {
  return "EW-" + Math.random().toString(36).substring(2, 8).toUpperCase();
}

// ─── Components ──────────────────────────────────────────────────────────────

function LanguageSelect({ onSelect }) {
  const [hovered, setHovered] = useState(null);

  return (
    <div style={styles.langScreen}>
      <div style={styles.langBg} />
      <div style={styles.langContent}>
        <div style={styles.logoMark}>♻️</div>
        <h1 style={styles.langTitle}>EcoDrops</h1>
        <p style={styles.langHint}>Choose your language / ಭಾಷೆ ಆಯ್ಕೆ / ಭಾಷೆ ಪರ್ತಿ</p>
        <div style={styles.langCards}>
          {LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              style={{
                ...styles.langCard,
                ...(hovered === lang.code ? styles.langCardHover : {}),
              }}
              onMouseEnter={() => setHovered(lang.code)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => onSelect(lang.code)}
            >
              <span style={styles.langFlag}>{lang.flag}</span>
              <span style={styles.langNative}>{lang.native}</span>
              <span style={styles.langLabel}>{lang.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function Receipt({ items, totalPoints, lang, onReset }) {
  const t = TRANSLATIONS[lang];
  const [visible, setVisible] = useState(false);
  const [countedPoints, setCountedPoints] = useState(0);
  const receiptId = useRef(generateReceiptId());
  const today = new Date().toLocaleDateString("en-IN");

  useEffect(() => {
    setTimeout(() => setVisible(true), 100);
    let start = 0;
    const step = Math.ceil(totalPoints / 60);
    const interval = setInterval(() => {
      start += step;
      if (start >= totalPoints) { setCountedPoints(totalPoints); clearInterval(interval); }
      else setCountedPoints(start);
    }, 16);
    return () => clearInterval(interval);
  }, [totalPoints]);

  const shops = [
    { icon: "🏪", name: t.shop1 },
    { icon: "🏬", name: t.shop2 },
    { icon: "🛒", name: t.shop3 },
  ];

  return (
    <div style={styles.receiptOverlay}>
      <div style={{ ...styles.receiptPaper, ...(visible ? styles.receiptPaperVisible : {}) }}>
        {/* Confetti dots */}
        {visible && [...Array(18)].map((_, i) => (
          <div key={i} style={{
            ...styles.confettiDot,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 40}%`,
            backgroundColor: ["#4ade80","#facc15","#60a5fa","#f472b6","#fb923c"][i % 5],
            animationDelay: `${i * 0.08}s`,
          }} />
        ))}

        <div style={styles.receiptHeader}>
          <div style={styles.receiptLogo}>♻️ EcoDrops</div>
          <h2 style={styles.receiptCongrats}>{t.rewardTitle}</h2>
          <p style={styles.receiptSub}>{t.rewardSubtitle}</p>
        </div>

        <div style={styles.receiptDivider} />

        <div style={styles.receiptMeta}>
          <span>{t.receiptId}: <b>{receiptId.current}</b></span>
          <span>{t.date}: <b>{today}</b></span>
        </div>

        <div style={styles.receiptItems}>
          {items.map((it) => (
            <div key={it.id} style={styles.receiptRow}>
              <span>{it.icon} {it.name} × {it.qty}</span>
              <span style={styles.receiptPts}>{it.points * it.qty} {t.pts}</span>
            </div>
          ))}
        </div>

        <div style={styles.receiptDivider} />

        <div style={styles.pointsBubble}>
          <div style={styles.pointsNum}>{countedPoints}</div>
          <div style={styles.pointsLabel}>{t.pointsEarned}</div>
        </div>

        <p style={{ ...styles.receiptSub, marginTop: 12 }}>{t.redeemAt}:</p>
        <div style={styles.shopList}>
          {shops.map((s, i) => (
            <div key={i} style={styles.shopItem}>
              <span style={styles.shopIcon}>{s.icon}</span>
              <span>{s.name}</span>
            </div>
          ))}
        </div>

        <div style={styles.receiptTear} />

        <button style={styles.newBtn} onClick={onReset}>{t.newSubmission}</button>
      </div>
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState(null);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState(0);
  const [cart, setCart] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  if (!lang) return <LanguageSelect onSelect={setLang} />;

  const t = TRANSLATIONS[lang];
  const catLabels = t.categories;

  const filtered = E_WASTE_ITEMS.filter((item) => {
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = activeCategory === 0 || item.category === ["All","Phones","Computers","Appliances","Batteries","Cables"][activeCategory];
    return matchSearch && matchCat;
  });

  const addToCart = (item) => {
    setCart((prev) => {
      const exists = prev.find((c) => c.id === item.id);
      if (exists) return prev.map((c) => c.id === item.id ? { ...c, qty: c.qty + 1 } : c);
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const removeFromCart = (id) => setCart((prev) => prev.filter((c) => c.id !== id));

  const totalPoints = cart.reduce((sum, c) => sum + c.points * c.qty, 0);

  const handleSubmit = () => {
    if (cart.length === 0) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setCart([]);
    setSearch("");
    setSubmitted(false);
    setLang(null);
  };

  if (submitted) {
    return <Receipt items={cart} totalPoints={totalPoints} lang={lang} onReset={handleReset} />;
  }

  return (
    <div style={styles.app}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerLeft}>
          <span style={{ fontSize: 28 }}>♻️</span>
          <div>
            <div style={styles.headerTitle}>EcoDrops</div>
            <div style={styles.headerSub}>{t.tagline}</div>
          </div>
        </div>
        <button style={styles.langBtn} onClick={() => setLang(null)}>
          {LANGUAGES.find((l) => l.code === lang)?.flag} {LANGUAGES.find((l) => l.code === lang)?.native}
        </button>
      </header>

      <div style={styles.body}>
        {/* Left: Search + Items */}
        <div style={styles.leftPanel}>
          <p style={styles.bodySubtitle}>{t.subtitle}</p>

          <input
            style={styles.searchInput}
            placeholder={t.searchPlaceholder}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div style={styles.categories}>
            {catLabels.map((cat, i) => (
              <button
                key={i}
                style={{ ...styles.catBtn, ...(activeCategory === i ? styles.catBtnActive : {}) }}
                onClick={() => setActiveCategory(i)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div style={styles.itemGrid}>
            {filtered.map((item) => (
              <div key={item.id} style={styles.itemCard} onClick={() => addToCart(item)}>
                <span style={styles.itemIcon}>{item.icon}</span>
                <span style={styles.itemName}>{item.name}</span>
                <span style={styles.itemPoints}>+{item.points} {t.pts}</span>
                <div style={styles.addBtn}>+</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Cart */}
        <div style={styles.cartPanel}>
          <h3 style={styles.cartTitle}>{t.addedItems}</h3>
          {cart.length === 0 ? (
            <div style={styles.emptyCart}>
              <span style={{ fontSize: 40 }}>📦</span>
              <p style={{ color: "#888", marginTop: 8, fontSize: 13 }}>{t.noItems}</p>
            </div>
          ) : (
            <>
              <div style={styles.cartItems}>
                {cart.map((c) => (
                  <div key={c.id} style={styles.cartItem}>
                    <span style={{ fontSize: 20 }}>{c.icon}</span>
                    <div style={styles.cartItemInfo}>
                      <span style={styles.cartItemName}>{c.name}</span>
                      <span style={styles.cartItemMeta}>{t.qty}: {c.qty} • {c.points * c.qty} {t.pts}</span>
                    </div>
                    <button style={styles.removeBtn} onClick={() => removeFromCart(c.id)}>✕</button>
                  </div>
                ))}
              </div>
              <div style={styles.cartTotal}>
                <span>{t.total}</span>
                <span style={styles.cartTotalPts}>🏆 {totalPoints} {t.pts}</span>
              </div>
              <button style={styles.submitBtn} onClick={handleSubmit}>
                {t.submitBtn} →
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Styles ──────────────────────────────────────────────────────────────────

const styles = {
  // Language Screen
  langScreen: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #0a3d2e 0%, #0d5c40 50%, #1a7a55 100%)",
    position: "relative",
    overflow: "hidden",
    fontFamily: "'Georgia', serif",
  },
  langBg: {
    position: "absolute", inset: 0,
    backgroundImage: "radial-gradient(circle at 20% 80%, rgba(74,222,128,0.12) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(250,204,21,0.1) 0%, transparent 50%)",
  },
  langContent: {
    textAlign: "center", position: "relative", zIndex: 1, padding: "2rem",
  },
  logoMark: { fontSize: 64, lineHeight: 1, marginBottom: 12, filter: "drop-shadow(0 0 30px rgba(74,222,128,0.6))" },
  langTitle: { color: "#fff", fontSize: "3.5rem", fontWeight: 700, margin: "0 0 8px", letterSpacing: "-1px" },
  langHint: { color: "rgba(255,255,255,0.55)", fontSize: 14, margin: "0 0 40px" },
  langCards: { display: "flex", gap: 20, justifyContent: "center", flexWrap: "wrap" },
  langCard: {
    background: "rgba(255,255,255,0.07)", border: "1.5px solid rgba(255,255,255,0.15)",
    borderRadius: 20, padding: "2rem 2.5rem", cursor: "pointer", color: "#fff",
    display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
    transition: "all 0.25s ease", backdropFilter: "blur(10px)",
    minWidth: 160,
  },
  langCardHover: {
    background: "rgba(74,222,128,0.18)", border: "1.5px solid rgba(74,222,128,0.5)",
    transform: "translateY(-6px)", boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
  },
  langFlag: { fontSize: 36 },
  langNative: { fontSize: 28, fontWeight: 700 },
  langLabel: { fontSize: 13, color: "rgba(255,255,255,0.6)" },

  // App
  app: {
    minHeight: "100vh",
    background: "#f0faf4",
    fontFamily: "'Georgia', serif",
    display: "flex",
    flexDirection: "column",
  },
  header: {
    background: "linear-gradient(135deg, #0a3d2e, #0d5c40)",
    padding: "1rem 1.5rem",
    display: "flex", alignItems: "center", justifyContent: "space-between",
    boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
  },
  headerLeft: { display: "flex", alignItems: "center", gap: 12 },
  headerTitle: { color: "#fff", fontSize: 22, fontWeight: 700, letterSpacing: "-0.5px" },
  headerSub: { color: "rgba(255,255,255,0.6)", fontSize: 12 },
  langBtn: {
    background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.25)",
    color: "#fff", padding: "6px 14px", borderRadius: 20, cursor: "pointer", fontSize: 13,
  },
  body: {
    display: "flex", gap: 0, flex: 1,
    maxWidth: 1200, margin: "0 auto", width: "100%", padding: "1.5rem",
    boxSizing: "border-box", alignItems: "flex-start", flexWrap: "wrap",
  },
  bodySubtitle: { color: "#555", fontSize: 13, margin: "0 0 16px", fontStyle: "italic" },

  // Left
  leftPanel: { flex: 2, minWidth: 300, paddingRight: "1.5rem" },
  searchInput: {
    width: "100%", padding: "12px 16px", borderRadius: 12,
    border: "2px solid #c6e8d4", fontSize: 15, outline: "none",
    boxSizing: "border-box", background: "#fff", color: "#222",
    fontFamily: "inherit",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
  },
  categories: { display: "flex", gap: 8, marginTop: 12, marginBottom: 16, flexWrap: "wrap" },
  catBtn: {
    padding: "6px 14px", borderRadius: 20, border: "1.5px solid #c6e8d4",
    background: "#fff", cursor: "pointer", fontSize: 13, color: "#444",
    transition: "all 0.2s",
  },
  catBtnActive: { background: "#0d5c40", color: "#fff", borderColor: "#0d5c40" },
  itemGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(130px, 1fr))",
    gap: 12,
  },
  itemCard: {
    background: "#fff", borderRadius: 14, padding: "14px 10px",
    display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
    cursor: "pointer", border: "1.5px solid #dff0e7",
    transition: "all 0.2s", boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
    position: "relative",
  },
  itemIcon: { fontSize: 28 },
  itemName: { fontSize: 12, color: "#333", textAlign: "center", fontWeight: 600 },
  itemPoints: { fontSize: 11, color: "#0d5c40", fontWeight: 700 },
  addBtn: {
    position: "absolute", top: 8, right: 8, width: 20, height: 20,
    background: "#0d5c40", color: "#fff", borderRadius: "50%",
    display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700,
  },

  // Cart
  cartPanel: {
    flex: 1, minWidth: 240, background: "#fff", borderRadius: 18,
    padding: "1.25rem", boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
    border: "1.5px solid #dff0e7", position: "sticky", top: 16,
    maxHeight: "calc(100vh - 100px)", overflowY: "auto",
  },
  cartTitle: { margin: "0 0 12px", color: "#0a3d2e", fontSize: 16, fontWeight: 700 },
  emptyCart: { textAlign: "center", padding: "2rem 0", color: "#aaa" },
  cartItems: { display: "flex", flexDirection: "column", gap: 8 },
  cartItem: {
    display: "flex", alignItems: "center", gap: 10,
    background: "#f8fdf9", borderRadius: 10, padding: "8px 10px",
    border: "1px solid #e0f0e8",
  },
  cartItemInfo: { flex: 1, display: "flex", flexDirection: "column" },
  cartItemName: { fontSize: 13, fontWeight: 600, color: "#222" },
  cartItemMeta: { fontSize: 11, color: "#0d5c40" },
  removeBtn: {
    background: "none", border: "none", color: "#e55", cursor: "pointer", fontSize: 14, padding: 2,
  },
  cartTotal: {
    display: "flex", justifyContent: "space-between", alignItems: "center",
    marginTop: 16, padding: "10px 0", borderTop: "2px dashed #c6e8d4",
    fontWeight: 700, fontSize: 14,
  },
  cartTotalPts: { color: "#0a3d2e", fontSize: 18 },
  submitBtn: {
    width: "100%", marginTop: 12, padding: "14px", background: "linear-gradient(135deg, #0a3d2e, #1a7a55)",
    color: "#fff", border: "none", borderRadius: 12, fontSize: 14, fontWeight: 700,
    cursor: "pointer", letterSpacing: "0.3px", boxShadow: "0 4px 15px rgba(13,92,64,0.4)",
  },

  // Receipt
  receiptOverlay: {
    minHeight: "100vh", background: "linear-gradient(135deg, #0a3d2e, #0d5c40)",
    display: "flex", alignItems: "center", justifyContent: "center",
    padding: "2rem", fontFamily: "'Georgia', serif",
  },
  receiptPaper: {
    background: "#fffef9", borderRadius: 8, padding: "2rem",
    maxWidth: 400, width: "100%", position: "relative", overflow: "hidden",
    boxShadow: "0 30px 80px rgba(0,0,0,0.5)",
    transform: "scale(0.5) translateY(60px)", opacity: 0,
    transition: "all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)",
  },
  receiptPaperVisible: { transform: "scale(1) translateY(0)", opacity: 1 },
  confettiDot: {
    position: "absolute", width: 8, height: 8, borderRadius: 2,
    animation: "confettiFall 2s ease-out forwards",
  },
  receiptHeader: { textAlign: "center" },
  receiptLogo: { fontSize: 14, color: "#0d5c40", fontWeight: 700, letterSpacing: 2, textTransform: "uppercase" },
  receiptCongrats: { fontSize: 26, margin: "8px 0 4px", color: "#0a3d2e" },
  receiptSub: { color: "#666", fontSize: 13, margin: 0 },
  receiptDivider: {
    border: "none", borderTop: "2px dashed #ccc",
    margin: "16px 0",
  },
  receiptMeta: { display: "flex", justifyContent: "space-between", fontSize: 12, color: "#888" },
  receiptItems: { marginTop: 12, display: "flex", flexDirection: "column", gap: 6 },
  receiptRow: { display: "flex", justifyContent: "space-between", fontSize: 13, color: "#333" },
  receiptPts: { color: "#0d5c40", fontWeight: 700 },
  pointsBubble: {
    background: "linear-gradient(135deg, #0a3d2e, #1a7a55)",
    borderRadius: 16, padding: "20px", textAlign: "center", margin: "16px 0 8px",
    boxShadow: "0 8px 24px rgba(13,92,64,0.3)",
  },
  pointsNum: { fontSize: 52, fontWeight: 900, color: "#4ade80", lineHeight: 1 },
  pointsLabel: { color: "rgba(255,255,255,0.75)", fontSize: 13, marginTop: 4 },
  shopList: { display: "flex", flexDirection: "column", gap: 8, marginTop: 8 },
  shopItem: {
    display: "flex", alignItems: "center", gap: 10,
    background: "#f4fdf7", borderRadius: 10, padding: "10px 14px",
    border: "1px solid #dff0e7", fontSize: 13, color: "#333",
  },
  shopIcon: { fontSize: 20 },
  receiptTear: { margin: "20px -2rem 16px", height: 20, background: "linear-gradient(135deg, #0a3d2e, #1a7a55)", clipPath: "polygon(0 50%, 4% 0, 8% 50%, 12% 0, 16% 50%, 20% 0, 24% 50%, 28% 0, 32% 50%, 36% 0, 40% 50%, 44% 0, 48% 50%, 52% 0, 56% 50%, 60% 0, 64% 50%, 68% 0, 72% 50%, 76% 0, 80% 50%, 84% 0, 88% 50%, 92% 0, 96% 50%, 100% 0, 100% 100%, 0 100%)" },
  newBtn: {
    width: "100%", padding: 12, background: "transparent",
    border: "2px solid #0d5c40", borderRadius: 10, color: "#0d5c40",
    fontSize: 14, fontWeight: 700, cursor: "pointer",
  },
};

// Inject keyframe animation
const style = document.createElement("style");
style.textContent = `
@keyframes confettiFall {
  0% { transform: translateY(-20px) rotate(0deg); opacity: 1; }
  100% { transform: translateY(120px) rotate(360deg); opacity: 0; }
}
.itemCard:hover { transform: translateY(-3px); box-shadow: 0 8px 20px rgba(0,0,0,0.1) !important; border-color: #0d5c40 !important; }
`;
document.head.appendChild(style);
