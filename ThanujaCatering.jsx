import { useState, useEffect, useRef } from "react";

// ─── CONSTANTS ────────────────────────────────────────────────────────────────
const BUSINESS = {
  name: "Thanuja Catering",
  owner: "Mr. Sanapala Ramesh",
  phone: "9000111222",
  email: "tanujadec.2013@gmail.com",
  address: "#39-21-72/1, Kalinga Nagar, Madhavadhara, Visakhapatnam – 530007, India",
  whatsapp: "919000111222",
};

const MENU_ITEMS = {
  veg: [
    { id: 1, name: "Paneer Butter Masala", desc: "Rich creamy tomato-based curry with soft paneer cubes", price: 180, emoji: "🧀", category: "veg" },
    { id: 2, name: "Dal Makhani", desc: "Slow-cooked black lentils in buttery tomato gravy", price: 120, emoji: "🫘", category: "veg" },
    { id: 3, name: "Veg Biryani", desc: "Fragrant basmati rice with seasonal vegetables & spices", price: 160, emoji: "🍚", category: "veg" },
    { id: 4, name: "Palak Paneer", desc: "Cottage cheese cubes in smooth spinach gravy", price: 170, emoji: "🥬", category: "veg" },
    { id: 5, name: "Aloo Gobi", desc: "Classic potato & cauliflower dry sabzi", price: 100, emoji: "🥔", category: "veg" },
    { id: 6, name: "Mix Veg Curry", desc: "Seasonal vegetables in aromatic spiced gravy", price: 130, emoji: "🥗", category: "veg" },
  ],
  nonveg: [
    { id: 7, name: "Chicken Biryani", desc: "Aromatic long-grain rice with spiced chicken pieces", price: 250, emoji: "🍗", category: "nonveg" },
    { id: 8, name: "Mutton Curry", desc: "Slow-cooked tender mutton in rich masala gravy", price: 320, emoji: "🍖", category: "nonveg" },
    { id: 9, name: "Prawn Masala", desc: "Juicy prawns tossed in coastal spice blend", price: 350, emoji: "🦐", category: "nonveg" },
    { id: 10, name: "Fish Fry", desc: "Crispy shallow-fried fish with lemon & chutneys", price: 280, emoji: "🐟", category: "nonveg" },
    { id: 11, name: "Egg Curry", desc: "Boiled eggs simmered in tangy onion-tomato gravy", price: 150, emoji: "🥚", category: "nonveg" },
    { id: 12, name: "Chicken 65", desc: "Spicy deep-fried chicken starter with curry leaves", price: 220, emoji: "🍳", category: "nonveg" },
  ],
  packages: [
    { id: 13, name: "Wedding Grand Package", desc: "Full wedding feast – 25 items, rice, breads, sweets & desserts for 100 guests", price: 45000, emoji: "💍", category: "packages" },
    { id: 14, name: "Birthday Delight", desc: "Customized birthday spread with cake, snacks & main course for 50 guests", price: 15000, emoji: "🎂", category: "packages" },
    { id: 15, name: "Corporate Lunch Box", desc: "Hygienic packed meals with rice, curry, dal, salad & sweet", price: 120, emoji: "📦", category: "packages" },
    { id: 16, name: "Mini Tiffin Pack", desc: "Idli/Dosa/Puri with chutney & sambar – perfect for events", price: 80, emoji: "🥘", category: "packages" },
  ],
  eventmeals: [
    { id: 17, name: "Housewarming Thali", desc: "Traditional south Indian thali with all trimmings", price: 350, emoji: "🏠", category: "eventmeals" },
    { id: 18, name: "Festival Feast", desc: "Special seasonal menu prepared for festivals & pujas", price: 500, emoji: "🪔", category: "eventmeals" },
    { id: 19, name: "Outdoor BBQ Platter", desc: "Grilled meats, tikkas & kebabs for outdoor events", price: 600, emoji: "🔥", category: "eventmeals" },
    { id: 20, name: "Sweets & Desserts Platter", desc: "Assorted Indian sweets – laddu, halwa, kheer, gulab jamun", price: 200, emoji: "🍮", category: "eventmeals" },
  ],
};

const SERVICES = [
  { icon: "💍", title: "Wedding Catering", desc: "Grand feasts that honour your special day with authentic flavours, elegant presentation, and flawless service for hundreds of guests." },
  { icon: "🎂", title: "Birthday Parties", desc: "Fun, festive menus tailored for every age group – from kid-friendly snacks to gourmet platters for adult celebrations." },
  { icon: "🏢", title: "Corporate Events", desc: "Professional buffets and packed meals designed for conferences, seminars, and office gatherings with punctual delivery." },
  { icon: "🏠", title: "Housewarming Functions", desc: "Traditional homely flavours served in true South Indian hospitality style for your griha pravesam ceremonies." },
  { icon: "🌿", title: "Outdoor Catering", desc: "Full outdoor setup with tents, serving equipment, live cooking stations, and experienced catering staff at your venue." },
  { icon: "👨‍🍳", title: "Cooking Services", desc: "Professional chefs available for in-home cooking, daily meal service, and customised recipe preparation." },
];

const TESTIMONIALS = [
  { name: "Priya Lakshmi", event: "Wedding – 2023", rating: 5, text: "Thanuja Catering made our wedding unforgettable! Every dish was perfect and the service was exceptional. Ramesh garu is so professional." },
  { name: "Venkat Rao", event: "Corporate Lunch", rating: 5, text: "We order corporate lunches regularly. Always on time, hygienic, and delicious. Highly recommend for office events." },
  { name: "Sneha Reddy", event: "Birthday Party", rating: 5, text: "The birthday spread was amazing! Kids loved it and adults were equally impressed. Beautiful presentation and authentic taste." },
  { name: "Suresh Kumar", event: "Housewarming", rating: 5, text: "Traditional South Indian flavours done perfectly. The thali was exactly what we wanted. Will definitely book again!" },
];

const GALLERY_ITEMS = [
  { emoji: "🍽️", label: "Wedding Feast" },
  { emoji: "🥘", label: "Biryani Setup" },
  { emoji: "🍛", label: "Thali Spread" },
  { emoji: "🎉", label: "Birthday Buffet" },
  { emoji: "🔥", label: "Live Station" },
  { emoji: "🍮", label: "Dessert Table" },
  { emoji: "🥗", label: "Fresh Salads" },
  { emoji: "🍗", label: "Non-Veg Special" },
  { emoji: "🪔", label: "Festival Meal" },
];

const BOOKED_DATES = ["2025-07-15", "2025-07-20", "2025-07-25", "2025-08-05", "2025-08-12"];

// ─── STYLES ───────────────────────────────────────────────────────────────────
const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;900&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,400&family=Jost:wght@300;400;500;600&display=swap');
  
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  
  :root {
    --gold: #D4AF37;
    --gold-light: #F0D060;
    --gold-dark: #A0841A;
    --red: #C0392B;
    --red-light: #E74C3C;
    --dark: #0A0806;
    --dark2: #120E09;
    --dark3: #1A1410;
    --dark4: #221C14;
    --cream: #F5EDD6;
    --cream2: #EDE0C4;
    --text: #E8D5B0;
    --text-muted: #A89070;
    --glass: rgba(255,255,255,0.04);
    --glass-border: rgba(212,175,55,0.2);
    --font-display: 'Playfair Display', serif;
    --font-body: 'Jost', sans-serif;
    --font-accent: 'Cormorant Garamond', serif;
  }

  html { scroll-behavior: smooth; }

  body {
    background: var(--dark);
    color: var(--text);
    font-family: var(--font-body);
    overflow-x: hidden;
  }

  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: var(--dark2); }
  ::-webkit-scrollbar-thumb { background: var(--gold-dark); border-radius: 3px; }

  .glass {
    background: var(--glass);
    border: 1px solid var(--glass-border);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
  }

  .gold-text {
    background: linear-gradient(135deg, var(--gold-light), var(--gold), var(--gold-dark));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .btn-gold {
    background: linear-gradient(135deg, var(--gold-dark), var(--gold), var(--gold-light));
    color: var(--dark);
    font-family: var(--font-body);
    font-weight: 600;
    font-size: 0.85rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    padding: 12px 28px;
    border: none;
    border-radius: 2px;
    cursor: pointer;
    transition: all 0.3s ease;
    position: relative;
    overflow: hidden;
  }
  .btn-gold::after {
    content: '';
    position: absolute;
    inset: 0;
    background: rgba(255,255,255,0.2);
    transform: translateX(-100%);
    transition: transform 0.3s ease;
  }
  .btn-gold:hover::after { transform: translateX(0); }
  .btn-gold:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(212,175,55,0.35); }

  .btn-outline {
    background: transparent;
    color: var(--gold);
    font-family: var(--font-body);
    font-weight: 500;
    font-size: 0.85rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    padding: 11px 27px;
    border: 1px solid var(--gold);
    border-radius: 2px;
    cursor: pointer;
    transition: all 0.3s ease;
  }
  .btn-outline:hover {
    background: var(--gold);
    color: var(--dark);
    transform: translateY(-2px);
  }

  .section-label {
    font-family: var(--font-body);
    font-size: 0.72rem;
    font-weight: 500;
    letter-spacing: 0.3em;
    text-transform: uppercase;
    color: var(--gold);
    margin-bottom: 12px;
  }

  .section-title {
    font-family: var(--font-display);
    font-size: clamp(2rem, 4vw, 3.2rem);
    font-weight: 700;
    line-height: 1.15;
    color: var(--cream);
  }

  input, select, textarea {
    background: rgba(255,255,255,0.05);
    border: 1px solid rgba(212,175,55,0.25);
    color: var(--text);
    font-family: var(--font-body);
    font-size: 0.9rem;
    padding: 12px 16px;
    border-radius: 2px;
    width: 100%;
    outline: none;
    transition: border-color 0.3s;
  }
  input::placeholder, textarea::placeholder { color: var(--text-muted); }
  input:focus, select:focus, textarea:focus { border-color: var(--gold); }
  select option { background: var(--dark3); color: var(--text); }

  label {
    font-size: 0.8rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--text-muted);
    display: block;
    margin-bottom: 6px;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  @keyframes shimmer {
    0% { background-position: -200% center; }
    100% { background-position: 200% center; }
  }
  @keyframes pulse-gold {
    0%, 100% { box-shadow: 0 0 0 0 rgba(212,175,55,0.4); }
    50% { box-shadow: 0 0 0 12px rgba(212,175,55,0); }
  }
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-10px); }
  }
  @keyframes loadBar {
    0% { width: 0%; }
    100% { width: 100%; }
  }

  .animate-fadeUp { animation: fadeUp 0.7s ease forwards; }
  .animate-fadeIn { animation: fadeIn 0.5s ease forwards; }

  @media (max-width: 768px) {
    .hide-mobile { display: none !important; }
  }
`;

// ─── LOADING SCREEN ───────────────────────────────────────────────────────────
function LoadingScreen({ onDone }) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let p = 0;
    const timer = setInterval(() => {
      p += Math.random() * 18;
      if (p >= 100) { p = 100; clearInterval(timer); setTimeout(onDone, 500); }
      setProgress(Math.min(p, 100));
    }, 120);
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{
      position: "fixed", inset: 0, background: "var(--dark)", zIndex: 9999,
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      gap: 32,
    }}>
      <div style={{ fontSize: 72, animation: "float 2s ease-in-out infinite" }}>🍽️</div>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontFamily: "var(--font-display)", fontSize: "2rem", color: "var(--cream)", marginBottom: 4 }}>
          Thanuja Catering
        </div>
        <div style={{ fontFamily: "var(--font-body)", fontSize: "0.75rem", letterSpacing: "0.3em", color: "var(--gold)", textTransform: "uppercase" }}>
          Preparing your experience…
        </div>
      </div>
      <div style={{ width: 260, height: 2, background: "rgba(212,175,55,0.15)", borderRadius: 2, overflow: "hidden" }}>
        <div style={{
          height: "100%", width: `${progress}%`,
          background: "linear-gradient(90deg, var(--gold-dark), var(--gold), var(--gold-light))",
          transition: "width 0.15s ease",
          borderRadius: 2,
        }} />
      </div>
      <div style={{ display: "flex", gap: 16, fontSize: 24 }}>
        {["🧅","🌶️","🧄","🫙","🥘"].map((e, i) => (
          <span key={i} style={{ animation: `float 1.5s ease-in-out ${i * 0.2}s infinite` }}>{e}</span>
        ))}
      </div>
    </div>
  );
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
function Navbar({ activePage, setPage, cartCount }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navLinks = [
    { id: "home", label: "Home" }, { id: "about", label: "About" },
    { id: "services", label: "Services" }, { id: "menu", label: "Order Food" },
    { id: "booking", label: "Book Event" }, { id: "ai", label: "AI Menu" },
    { id: "gallery", label: "Gallery" }, { id: "contact", label: "Contact" },
  ];

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
      background: scrolled ? "rgba(10,8,6,0.95)" : "transparent",
      borderBottom: scrolled ? "1px solid rgba(212,175,55,0.15)" : "1px solid transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      transition: "all 0.4s ease",
      padding: "0 5%",
    }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", height: 70, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {/* Logo */}
        <div onClick={() => setPage("home")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 28 }}>🍽️</span>
          <div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", color: "var(--cream)", lineHeight: 1 }}>Thanuja</div>
            <div style={{ fontFamily: "var(--font-body)", fontSize: "0.6rem", letterSpacing: "0.25em", color: "var(--gold)", textTransform: "uppercase" }}>Catering</div>
          </div>
        </div>

        {/* Desktop Links */}
        <div className="hide-mobile" style={{ display: "flex", gap: 28, alignItems: "center" }}>
          {navLinks.map(l => (
            <button key={l.id} onClick={() => setPage(l.id)} style={{
              background: "none", border: "none", cursor: "pointer",
              fontFamily: "var(--font-body)", fontSize: "0.78rem", letterSpacing: "0.08em",
              color: activePage === l.id ? "var(--gold)" : "var(--text-muted)",
              textTransform: "uppercase", transition: "color 0.3s",
              padding: "4px 0", borderBottom: activePage === l.id ? "1px solid var(--gold)" : "1px solid transparent",
            }}>{l.label}</button>
          ))}
        </div>

        {/* Cart + Admin */}
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <button onClick={() => setPage("cart")} style={{
            background: "rgba(212,175,55,0.1)", border: "1px solid rgba(212,175,55,0.3)",
            borderRadius: 2, color: "var(--gold)", padding: "8px 14px", cursor: "pointer",
            fontFamily: "var(--font-body)", fontSize: "0.8rem", display: "flex", alignItems: "center", gap: 6,
          }}>
            🛒 {cartCount > 0 && <span style={{
              background: "var(--red)", color: "#fff", borderRadius: "50%",
              width: 18, height: 18, display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "0.65rem", fontWeight: 700,
            }}>{cartCount}</span>}
          </button>
          <button onClick={() => setPage("admin")} className="btn-outline" style={{ padding: "7px 14px", fontSize: "0.72rem" }}>Admin</button>
          {/* Mobile menu */}
          <button onClick={() => setMobileOpen(!mobileOpen)} style={{
            display: "none", background: "none", border: "none", color: "var(--gold)", fontSize: 22, cursor: "pointer",
            "@media(maxWidth:768px)": { display: "block" }
          }} className="show-mobile-only">☰</button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div style={{
          background: "rgba(10,8,6,0.98)", borderTop: "1px solid rgba(212,175,55,0.15)",
          padding: "20px 5%",
        }}>
          {navLinks.map(l => (
            <button key={l.id} onClick={() => { setPage(l.id); setMobileOpen(false); }} style={{
              display: "block", width: "100%", background: "none", border: "none",
              cursor: "pointer", fontFamily: "var(--font-body)", fontSize: "0.9rem",
              color: activePage === l.id ? "var(--gold)" : "var(--text)",
              textAlign: "left", padding: "12px 0", borderBottom: "1px solid rgba(212,175,55,0.08)",
            }}>{l.label}</button>
          ))}
        </div>
      )}
    </nav>
  );
}

// ─── HOME PAGE ────────────────────────────────────────────────────────────────
function HomePage({ setPage }) {
  return (
    <div>
      {/* Hero */}
      <section style={{
        minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
        position: "relative", overflow: "hidden",
        background: "radial-gradient(ellipse at 20% 50%, rgba(192,57,43,0.15) 0%, transparent 60%), radial-gradient(ellipse at 80% 50%, rgba(212,175,55,0.1) 0%, transparent 60%), var(--dark2)",
      }}>
        {/* Background pattern */}
        <div style={{
          position: "absolute", inset: 0, opacity: 0.03,
          backgroundImage: "repeating-linear-gradient(45deg, var(--gold) 0, var(--gold) 1px, transparent 0, transparent 50%)",
          backgroundSize: "20px 20px",
        }} />
        {/* Floating emojis bg */}
        {["🌶️","🧅","🥘","🍗","🌿","🧄","🍛","🔥"].map((e, i) => (
          <div key={i} style={{
            position: "absolute", fontSize: `${24 + (i % 3) * 12}px`, opacity: 0.06,
            left: `${(i * 13.7) % 90}%`, top: `${(i * 17.3) % 85}%`,
            animation: `float ${3 + i * 0.5}s ease-in-out ${i * 0.3}s infinite`,
          }}>{e}</div>
        ))}

        <div style={{ textAlign: "center", padding: "140px 5% 80px", maxWidth: 900, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <div className="section-label" style={{ animation: "fadeUp 0.6s ease forwards" }}>Welcome to</div>
          <h1 style={{
            fontFamily: "var(--font-display)", fontSize: "clamp(2.5rem, 8vw, 5.5rem)",
            fontWeight: 900, lineHeight: 1.05, color: "var(--cream)", marginBottom: 16,
            animation: "fadeUp 0.7s 0.1s ease both",
          }}>
            Delicious Food for<br />
            <span className="gold-text">Every Occasion</span>
          </h1>
          <p style={{
            fontFamily: "var(--font-accent)", fontSize: "clamp(1rem, 2vw, 1.3rem)",
            fontStyle: "italic", color: "var(--text-muted)", maxWidth: 600, margin: "0 auto 40px",
            lineHeight: 1.7, animation: "fadeUp 0.7s 0.2s ease both",
          }}>
            Thanuja Catering brings authentic South Indian flavours and professional culinary service to your weddings, events, and celebrations in Visakhapatnam.
          </p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", animation: "fadeUp 0.7s 0.3s ease both" }}>
            <button onClick={() => setPage("menu")} className="btn-gold">🍽️ View Menu</button>
            <button onClick={() => setPage("menu")} className="btn-outline">🛒 Order Food</button>
            <button onClick={() => setPage("booking")} className="btn-outline" style={{ borderColor: "var(--red-light)", color: "var(--red-light)" }}>📅 Book Catering</button>
          </div>
          {/* Stats */}
          <div style={{
            display: "flex", gap: 40, justifyContent: "center", marginTop: 70, flexWrap: "wrap",
            animation: "fadeUp 0.7s 0.4s ease both",
          }}>
            {[["500+","Events Catered"],["10+","Years Experience"],["50+","Menu Items"],["1000+","Happy Clients"]].map(([n, l]) => (
              <div key={l} style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "2.2rem", color: "var(--gold)", fontWeight: 700 }}>{n}</div>
                <div style={{ fontSize: "0.75rem", letterSpacing: "0.15em", color: "var(--text-muted)", textTransform: "uppercase" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{ position: "absolute", bottom: 30, left: "50%", transform: "translateX(-50%)", animation: "float 2s ease-in-out infinite" }}>
          <div style={{ width: 24, height: 38, border: "2px solid rgba(212,175,55,0.4)", borderRadius: 12, display: "flex", justifyContent: "center", paddingTop: 6 }}>
            <div style={{ width: 4, height: 8, background: "var(--gold)", borderRadius: 2, animation: "float 1.5s ease-in-out infinite" }} />
          </div>
        </div>
      </section>

      {/* Featured Dishes */}
      <section style={{ padding: "100px 5%", background: "var(--dark2)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div className="section-label">Our Specialties</div>
            <h2 className="section-title">Featured <span className="gold-text">Dishes</span></h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24 }}>
            {[...MENU_ITEMS.veg.slice(0,3), ...MENU_ITEMS.nonveg.slice(0,3)].map(item => (
              <FoodCard key={item.id} item={item} onAdd={() => {}} compact />
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 48 }}>
            <button onClick={() => setPage("menu")} className="btn-gold">Explore Full Menu →</button>
          </div>
        </div>
      </section>

      {/* Catering Highlights */}
      <section style={{ padding: "100px 5%", background: "var(--dark3)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
          <div>
            <div className="section-label">Why Choose Us</div>
            <h2 className="section-title" style={{ marginBottom: 24 }}>Authentic Taste.<br /><span className="gold-text">Impeccable Service.</span></h2>
            <p style={{ color: "var(--text-muted)", lineHeight: 1.8, marginBottom: 32, fontFamily: "var(--font-accent)", fontSize: "1.05rem", fontStyle: "italic" }}>
              With over a decade of culinary excellence, Thanuja Catering has become Visakhapatnam's trusted name for events of all scales — from intimate family gatherings to grand wedding celebrations.
            </p>
            {[["🏆","Award-Winning Recipes","Traditional recipes perfected over generations"],
              ["🧼","Strict Hygiene Standards","FSSAI compliant kitchen with daily sanitisation"],
              ["⏰","On-Time Delivery","We respect your schedule and always arrive early"],
              ["👨‍🍳","Expert Chefs","Trained culinary team with deep South Indian expertise"],
            ].map(([icon, title, desc]) => (
              <div key={title} style={{ display: "flex", gap: 16, marginBottom: 24 }}>
                <div style={{ fontSize: 28, flexShrink: 0, marginTop: 2 }}>{icon}</div>
                <div>
                  <div style={{ fontFamily: "var(--font-body)", fontWeight: 600, color: "var(--cream)", marginBottom: 4 }}>{title}</div>
                  <div style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>{desc}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {SERVICES.slice(0,4).map((s, i) => (
              <div key={i} className="glass" style={{
                padding: 28, borderRadius: 4, textAlign: "center",
                transition: "all 0.3s ease", cursor: "default",
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(212,175,55,0.5)"; e.currentTarget.style.transform = "translateY(-4px)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--glass-border)"; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                <div style={{ fontSize: 36, marginBottom: 12 }}>{s.icon}</div>
                <div style={{ fontFamily: "var(--font-body)", fontWeight: 600, fontSize: "0.85rem", color: "var(--cream)" }}>{s.title}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: "100px 5%", background: "var(--dark2)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div className="section-label">Testimonials</div>
            <h2 className="section-title">What Our <span className="gold-text">Clients Say</span></h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24 }}>
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="glass" style={{ padding: 32, borderRadius: 4, position: "relative" }}>
                <div style={{ color: "var(--gold)", fontSize: "3rem", lineHeight: 1, fontFamily: "serif", position: "absolute", top: 16, right: 20, opacity: 0.3 }}>"</div>
                <div style={{ color: "var(--gold)", marginBottom: 12 }}>{"★".repeat(t.rating)}</div>
                <p style={{ fontFamily: "var(--font-accent)", fontStyle: "italic", color: "var(--text)", lineHeight: 1.7, marginBottom: 20, fontSize: "1.05rem" }}>"{t.text}"</p>
                <div>
                  <div style={{ fontWeight: 600, color: "var(--cream)" }}>{t.name}</div>
                  <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>{t.event}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ─── FOOD CARD ─────────────────────────────────────────────────────────────────
function FoodCard({ item, onAdd, compact }) {
  const [added, setAdded] = useState(false);
  const handleAdd = () => {
    onAdd(item);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };
  return (
    <div className="glass" style={{
      borderRadius: 4, overflow: "hidden", transition: "all 0.3s ease",
      display: "flex", flexDirection: "column",
    }}
    onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.borderColor = "rgba(212,175,55,0.4)"; }}
    onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = "var(--glass-border)"; }}
    >
      <div style={{
        height: compact ? 120 : 160, background: "radial-gradient(circle at 50% 50%, rgba(212,175,55,0.1), rgba(10,8,6,0.5))",
        display: "flex", alignItems: "center", justifyContent: "center", fontSize: compact ? 52 : 68,
        borderBottom: "1px solid var(--glass-border)",
      }}>{item.emoji}</div>
      <div style={{ padding: compact ? "16px 20px" : "20px 24px", flex: 1, display: "flex", flexDirection: "column" }}>
        <h3 style={{ fontFamily: "var(--font-display)", fontSize: compact ? "1rem" : "1.15rem", color: "var(--cream)", marginBottom: 6 }}>{item.name}</h3>
        <p style={{ color: "var(--text-muted)", fontSize: "0.82rem", lineHeight: 1.6, flex: 1, marginBottom: 16 }}>{item.desc}</p>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem", color: "var(--gold)", fontWeight: 700 }}>
            ₹{item.price.toLocaleString()}
          </span>
          <button onClick={handleAdd} className="btn-gold" style={{
            padding: "8px 16px", fontSize: "0.75rem",
            background: added ? "linear-gradient(135deg, #2d8a4e, #3aad62)" : undefined,
          }}>
            {added ? "✓ Added" : "+ Add"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── MENU PAGE ────────────────────────────────────────────────────────────────
function MenuPage({ cart, setCart }) {
  const [activeTab, setActiveTab] = useState("veg");

  const addToCart = (item) => {
    setCart(prev => {
      const existing = prev.find(c => c.id === item.id);
      if (existing) return prev.map(c => c.id === item.id ? { ...c, qty: c.qty + 1 } : c);
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const tabs = [
    { id: "veg", label: "🥗 Veg Menu" },
    { id: "nonveg", label: "🍗 Non-Veg" },
    { id: "packages", label: "📦 Packages" },
    { id: "eventmeals", label: "🎉 Event Meals" },
  ];

  return (
    <div style={{ paddingTop: 90, minHeight: "100vh", background: "var(--dark2)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "60px 5%" }}>
        <div style={{ textAlign: "center", marginBottom: 50 }}>
          <div className="section-label">Order Online</div>
          <h1 className="section-title">Our <span className="gold-text">Menu</span></h1>
          <p style={{ color: "var(--text-muted)", marginTop: 12, fontFamily: "var(--font-accent)", fontStyle: "italic" }}>
            Freshly prepared with love and authentic spices
          </p>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 8, marginBottom: 40, flexWrap: "wrap", justifyContent: "center" }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setActiveTab(t.id)} style={{
              background: activeTab === t.id ? "linear-gradient(135deg, var(--gold-dark), var(--gold))" : "rgba(255,255,255,0.05)",
              color: activeTab === t.id ? "var(--dark)" : "var(--text-muted)",
              border: "1px solid " + (activeTab === t.id ? "var(--gold)" : "rgba(212,175,55,0.2)"),
              borderRadius: 2, padding: "10px 22px", cursor: "pointer",
              fontFamily: "var(--font-body)", fontSize: "0.85rem", fontWeight: 600,
              transition: "all 0.3s",
            }}>{t.label}</button>
          ))}
        </div>

        {/* Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 24 }}>
          {MENU_ITEMS[activeTab].map(item => (
            <FoodCard key={item.id} item={item} onAdd={addToCart} />
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── CART PAGE ────────────────────────────────────────────────────────────────
function CartPage({ cart, setCart, setPage }) {
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", address: "", notes: "" });
  const [showCheckout, setShowCheckout] = useState(false);

  const updateQty = (id, delta) => {
    setCart(prev => prev.map(c => c.id === id ? { ...c, qty: Math.max(0, c.qty + delta) } : c).filter(c => c.qty > 0));
  };
  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);

  const placeOrder = () => {
    if (!form.name || !form.phone || !form.address) return;
    const order = { ...form, items: cart, total, timestamp: new Date().toISOString(), id: Date.now() };
    const existing = JSON.parse(localStorage.getItem("tc_orders") || "[]");
    localStorage.setItem("tc_orders", JSON.stringify([...existing, order]));
    setOrderPlaced(true);
    setCart([]);
  };

  if (orderPlaced) return (
    <div style={{ paddingTop: 90, minHeight: "100vh", background: "var(--dark2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div className="glass" style={{ padding: 60, borderRadius: 4, textAlign: "center", maxWidth: 480 }}>
        <div style={{ fontSize: 72, marginBottom: 20 }}>🎉</div>
        <h2 style={{ fontFamily: "var(--font-display)", color: "var(--gold)", fontSize: "2rem", marginBottom: 12 }}>Order Placed!</h2>
        <p style={{ color: "var(--text-muted)", marginBottom: 12 }}>Thank you for your order. We'll contact you shortly.</p>
        <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", marginBottom: 32 }}>📞 {BUSINESS.phone}</p>
        <button onClick={() => setPage("home")} className="btn-gold">Back to Home</button>
      </div>
    </div>
  );

  return (
    <div style={{ paddingTop: 90, minHeight: "100vh", background: "var(--dark2)" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "60px 5%" }}>
        <h1 className="section-title" style={{ marginBottom: 40 }}>Your <span className="gold-text">Cart</span></h1>
        {cart.length === 0 ? (
          <div style={{ textAlign: "center", padding: 80 }}>
            <div style={{ fontSize: 64, marginBottom: 20 }}>🛒</div>
            <p style={{ color: "var(--text-muted)", marginBottom: 32 }}>Your cart is empty</p>
            <button onClick={() => setPage("menu")} className="btn-gold">Browse Menu</button>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 32, alignItems: "start" }}>
            <div>
              {cart.map(item => (
                <div key={item.id} className="glass" style={{ padding: "20px 24px", borderRadius: 4, marginBottom: 12, display: "flex", alignItems: "center", gap: 16 }}>
                  <div style={{ fontSize: 40 }}>{item.emoji}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: "var(--font-body)", fontWeight: 600, color: "var(--cream)" }}>{item.name}</div>
                    <div style={{ color: "var(--gold)", fontSize: "0.9rem" }}>₹{item.price} each</div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <button onClick={() => updateQty(item.id, -1)} style={{ width: 32, height: 32, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(212,175,55,0.3)", color: "var(--gold)", borderRadius: 2, cursor: "pointer", fontSize: "1.1rem" }}>-</button>
                    <span style={{ fontWeight: 700, minWidth: 20, textAlign: "center" }}>{item.qty}</span>
                    <button onClick={() => updateQty(item.id, 1)} style={{ width: 32, height: 32, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(212,175,55,0.3)", color: "var(--gold)", borderRadius: 2, cursor: "pointer", fontSize: "1.1rem" }}>+</button>
                  </div>
                  <div style={{ fontFamily: "var(--font-display)", color: "var(--gold)", fontWeight: 700, minWidth: 80, textAlign: "right" }}>₹{(item.price * item.qty).toLocaleString()}</div>
                </div>
              ))}
            </div>

            <div>
              {/* Order Summary */}
              <div className="glass" style={{ padding: 28, borderRadius: 4, marginBottom: 20 }}>
                <h3 style={{ fontFamily: "var(--font-display)", color: "var(--cream)", marginBottom: 20 }}>Order Summary</h3>
                <div style={{ borderTop: "1px solid rgba(212,175,55,0.2)", paddingTop: 16, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontWeight: 600, fontSize: "1.1rem" }}>Total</span>
                  <span style={{ fontFamily: "var(--font-display)", fontSize: "1.6rem", color: "var(--gold)", fontWeight: 700 }}>₹{total.toLocaleString()}</span>
                </div>
              </div>

              {/* Checkout form */}
              {!showCheckout ? (
                <button onClick={() => setShowCheckout(true)} className="btn-gold" style={{ width: "100%", padding: 16, fontSize: "0.9rem" }}>Proceed to Checkout →</button>
              ) : (
                <div className="glass" style={{ padding: 24, borderRadius: 4 }}>
                  <h3 style={{ fontFamily: "var(--font-display)", color: "var(--cream)", marginBottom: 20 }}>Delivery Details</h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                    <div><label>Your Name</label><input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Full Name" /></div>
                    <div><label>Phone</label><input value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} placeholder="Mobile Number" /></div>
                    <div><label>Delivery Address</label><textarea rows={2} value={form.address} onChange={e => setForm({...form, address: e.target.value})} placeholder="Full delivery address" style={{ resize: "vertical" }} /></div>
                    <div><label>Notes</label><textarea rows={2} value={form.notes} onChange={e => setForm({...form, notes: e.target.value})} placeholder="Special instructions..." style={{ resize: "vertical" }} /></div>
                    <button onClick={placeOrder} className="btn-gold" style={{ padding: 14, fontSize: "0.9rem" }}>🎉 Place Order</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── ABOUT PAGE ───────────────────────────────────────────────────────────────
function AboutPage() {
  return (
    <div style={{ paddingTop: 90, minHeight: "100vh", background: "var(--dark2)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "80px 5%" }}>
        <div style={{ textAlign: "center", marginBottom: 70 }}>
          <div className="section-label">Our Story</div>
          <h1 className="section-title">The Heart Behind <span className="gold-text">Thanuja Catering</span></h1>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 70, alignItems: "center", marginBottom: 80 }}>
          <div>
            <div className="glass" style={{ padding: 40, borderRadius: 4, textAlign: "center" }}>
              <div style={{ fontSize: 80, marginBottom: 20 }}>👨‍🍳</div>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.8rem", color: "var(--cream)", marginBottom: 8 }}>Mr. Sanapala Ramesh</h2>
              <p style={{ color: "var(--gold)", letterSpacing: "0.1em", fontSize: "0.85rem", textTransform: "uppercase", marginBottom: 20 }}>Founder & Head Chef</p>
              <p style={{ color: "var(--text-muted)", lineHeight: 1.8, fontFamily: "var(--font-accent)", fontStyle: "italic" }}>
                "Cooking is not just a profession for me — it is a way of expressing love, culture, and care through every dish I prepare."
              </p>
              <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 10, textAlign: "left" }}>
                <div style={{ display: "flex", gap: 10, alignItems: "center", color: "var(--text-muted)", fontSize: "0.88rem" }}>
                  <span>📞</span> {BUSINESS.phone}
                </div>
                <div style={{ display: "flex", gap: 10, alignItems: "center", color: "var(--text-muted)", fontSize: "0.88rem" }}>
                  <span>✉️</span> {BUSINESS.email}
                </div>
              </div>
            </div>
          </div>
          <div>
            <p style={{ color: "var(--text)", lineHeight: 1.9, marginBottom: 24, fontFamily: "var(--font-accent)", fontSize: "1.1rem" }}>
              Thanuja Catering was founded with a simple yet powerful vision: to bring the warmth of home-cooked food to every celebration, no matter the scale.
            </p>
            <p style={{ color: "var(--text-muted)", lineHeight: 1.9, marginBottom: 24 }}>
              What started as a small kitchen in Kalinga Nagar, Visakhapatnam, has grown into one of the city's most trusted catering services. With over a decade of experience, we have served at hundreds of weddings, corporate events, and family celebrations across the region.
            </p>
            <p style={{ color: "var(--text-muted)", lineHeight: 1.9, marginBottom: 32 }}>
              Our recipes are rooted in authentic Andhra and Telugu traditions, passed down through generations. We believe that great food begins with the finest ingredients, careful preparation, and genuine care for our clients.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {[["🧼","Hygiene First","FSSAI certified kitchen"],["🌿","Fresh Ingredients","Daily sourced vegetables"],["⭐","Premium Quality","No compromise on taste"],["🤝","Personal Care","Every event is special"]].map(([icon, title, sub]) => (
                <div key={title} className="glass" style={{ padding: 20, borderRadius: 4 }}>
                  <div style={{ fontSize: 28, marginBottom: 8 }}>{icon}</div>
                  <div style={{ fontWeight: 600, color: "var(--cream)", fontSize: "0.9rem", marginBottom: 4 }}>{title}</div>
                  <div style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>{sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── SERVICES PAGE ────────────────────────────────────────────────────────────
function ServicesPage({ setPage }) {
  return (
    <div style={{ paddingTop: 90, minHeight: "100vh", background: "var(--dark2)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 5%" }}>
        <div style={{ textAlign: "center", marginBottom: 70 }}>
          <div className="section-label">What We Offer</div>
          <h1 className="section-title">Our <span className="gold-text">Services</span></h1>
          <p style={{ color: "var(--text-muted)", marginTop: 12, maxWidth: 500, margin: "12px auto 0", fontFamily: "var(--font-accent)", fontStyle: "italic", fontSize: "1.1rem" }}>
            Professional catering and cooking services tailored to every occasion
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 28 }}>
          {SERVICES.map((s, i) => (
            <div key={i} className="glass" style={{
              padding: 40, borderRadius: 4,
              transition: "all 0.35s ease", cursor: "default",
              borderLeft: "3px solid transparent",
            }}
            onMouseEnter={e => { e.currentTarget.style.borderLeftColor = "var(--gold)"; e.currentTarget.style.transform = "translateX(6px)"; e.currentTarget.style.background = "rgba(255,255,255,0.06)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderLeftColor = "transparent"; e.currentTarget.style.transform = "translateX(0)"; e.currentTarget.style.background = "var(--glass)"; }}
            >
              <div style={{ fontSize: 52, marginBottom: 20 }}>{s.icon}</div>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", color: "var(--cream)", marginBottom: 12 }}>{s.title}</h3>
              <p style={{ color: "var(--text-muted)", lineHeight: 1.8 }}>{s.desc}</p>
              <button onClick={() => setPage("booking")} style={{
                marginTop: 24, background: "none", border: "none", color: "var(--gold)",
                fontFamily: "var(--font-body)", fontSize: "0.82rem", letterSpacing: "0.1em",
                textTransform: "uppercase", cursor: "pointer", display: "flex", alignItems: "center", gap: 6,
              }}>Book Now →</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── BOOKING PAGE ─────────────────────────────────────────────────────────────
function BookingPage() {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [selectedDate, setSelectedDate] = useState(null);
  const [booked, setBooked] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", eventType: "", guests: "", menu: "veg", message: "" });

  const monthNames = ["January","February","March","April","May","June","July","August","September","October","November","December"];

  const getDaysInMonth = (m, y) => new Date(y, m + 1, 0).getDate();
  const getFirstDay = (m, y) => new Date(y, m, 1).getDay();

  const days = getDaysInMonth(currentMonth, currentYear);
  const firstDay = getFirstDay(currentMonth, currentYear);

  const formatDate = (d) => `${currentYear}-${String(currentMonth + 1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
  const isBooked = (d) => BOOKED_DATES.includes(formatDate(d));
  const isPast = (d) => new Date(formatDate(d)) < new Date(today.toDateString());

  const submitBooking = () => {
    if (!form.name || !form.phone || !form.email || !form.eventType || !selectedDate) return;
    const booking = { ...form, date: selectedDate, timestamp: new Date().toISOString(), id: Date.now() };
    const existing = JSON.parse(localStorage.getItem("tc_bookings") || "[]");
    localStorage.setItem("tc_bookings", JSON.stringify([...existing, booking]));
    setBooked(true);
  };

  if (booked) return (
    <div style={{ paddingTop: 90, minHeight: "100vh", background: "var(--dark2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div className="glass" style={{ padding: 60, borderRadius: 4, textAlign: "center", maxWidth: 480 }}>
        <div style={{ fontSize: 72, marginBottom: 20 }}>📅</div>
        <h2 style={{ fontFamily: "var(--font-display)", color: "var(--gold)", fontSize: "2rem", marginBottom: 12 }}>Booking Confirmed!</h2>
        <p style={{ color: "var(--text-muted)", marginBottom: 8 }}>We've received your booking for <strong style={{ color: "var(--cream)" }}>{selectedDate}</strong></p>
        <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", marginBottom: 32 }}>Our team will contact you within 24 hours to confirm details.</p>
        <p style={{ color: "var(--gold)", fontSize: "0.9rem" }}>📞 {BUSINESS.phone}</p>
      </div>
    </div>
  );

  return (
    <div style={{ paddingTop: 90, minHeight: "100vh", background: "var(--dark2)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "80px 5%" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div className="section-label">Schedule Your Event</div>
          <h1 className="section-title">Book <span className="gold-text">Catering</span></h1>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
          {/* Calendar */}
          <div className="glass" style={{ padding: 32, borderRadius: 4 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
              <button onClick={() => { if (currentMonth === 0) { setCurrentMonth(11); setCurrentYear(y => y-1); } else setCurrentMonth(m => m-1); }} style={{ background: "none", border: "1px solid rgba(212,175,55,0.3)", color: "var(--gold)", width: 36, height: 36, borderRadius: 2, cursor: "pointer" }}>‹</button>
              <h3 style={{ fontFamily: "var(--font-display)", color: "var(--cream)" }}>{monthNames[currentMonth]} {currentYear}</h3>
              <button onClick={() => { if (currentMonth === 11) { setCurrentMonth(0); setCurrentYear(y => y+1); } else setCurrentMonth(m => m+1); }} style={{ background: "none", border: "1px solid rgba(212,175,55,0.3)", color: "var(--gold)", width: 36, height: 36, borderRadius: 2, cursor: "pointer" }}>›</button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4, textAlign: "center" }}>
              {["Su","Mo","Tu","We","Th","Fr","Sa"].map(d => (
                <div key={d} style={{ padding: "8px 4px", fontSize: "0.72rem", color: "var(--text-muted)", letterSpacing: "0.05em" }}>{d}</div>
              ))}
              {Array(firstDay).fill(null).map((_, i) => <div key={`e${i}`} />)}
              {Array(days).fill(null).map((_, i) => {
                const d = i + 1;
                const dateStr = formatDate(d);
                const booked_ = isBooked(d);
                const past = isPast(d);
                const selected = selectedDate === dateStr;
                return (
                  <button key={d} disabled={booked_ || past} onClick={() => setSelectedDate(dateStr)} style={{
                    padding: "8px 4px", borderRadius: 2, fontSize: "0.85rem", cursor: booked_ || past ? "not-allowed" : "pointer",
                    background: selected ? "var(--gold)" : booked_ ? "rgba(192,57,43,0.3)" : "transparent",
                    color: selected ? "var(--dark)" : booked_ ? "var(--red-light)" : past ? "var(--text-muted)" : "var(--text)",
                    border: "1px solid " + (selected ? "var(--gold)" : booked_ ? "rgba(192,57,43,0.4)" : "transparent"),
                    fontWeight: selected ? 700 : 400,
                    opacity: past ? 0.4 : 1,
                    transition: "all 0.2s",
                  }}>{d}</button>
                );
              })}
            </div>
            <div style={{ marginTop: 20, display: "flex", gap: 20, fontSize: "0.75rem", color: "var(--text-muted)" }}>
              <span><span style={{ color: "var(--gold)" }}>■</span> Selected</span>
              <span><span style={{ color: "var(--red-light)" }}>■</span> Booked</span>
              <span><span style={{ color: "var(--text-muted)" }}>■</span> Available</span>
            </div>
            {selectedDate && <div style={{ marginTop: 16, color: "var(--gold)", fontWeight: 600, fontSize: "0.9rem" }}>✓ Selected: {selectedDate}</div>}
          </div>

          {/* Booking Form */}
          <div className="glass" style={{ padding: 32, borderRadius: 4 }}>
            <h3 style={{ fontFamily: "var(--font-display)", color: "var(--cream)", marginBottom: 24 }}>Event Details</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div><label>Full Name</label><input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Your full name" /></div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div><label>Phone</label><input value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} placeholder="Mobile number" /></div>
                <div><label>Email</label><input value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="Email address" /></div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div>
                  <label>Event Type</label>
                  <select value={form.eventType} onChange={e => setForm({...form, eventType: e.target.value})}>
                    <option value="">Select event</option>
                    <option>Wedding</option><option>Birthday Party</option>
                    <option>Corporate Event</option><option>Housewarming</option>
                    <option>Outdoor Event</option><option>Other</option>
                  </select>
                </div>
                <div><label>No. of Guests</label><input type="number" value={form.guests} onChange={e => setForm({...form, guests: e.target.value})} placeholder="Expected guests" /></div>
              </div>
              <div>
                <label>Menu Preference</label>
                <select value={form.menu} onChange={e => setForm({...form, menu: e.target.value})}>
                  <option value="veg">Pure Veg</option>
                  <option value="nonveg">Non-Veg</option>
                  <option value="both">Both Veg & Non-Veg</option>
                  <option value="custom">Custom Menu</option>
                </select>
              </div>
              <div><label>Message / Special Requirements</label><textarea rows={3} value={form.message} onChange={e => setForm({...form, message: e.target.value})} placeholder="Any special requirements or notes..." style={{ resize: "vertical" }} /></div>
              {!selectedDate && <p style={{ color: "var(--red-light)", fontSize: "0.82rem" }}>⚠️ Please select a date from the calendar</p>}
              <button onClick={submitBooking} className="btn-gold" style={{ padding: 14, fontSize: "0.9rem", marginTop: 4 }}>📅 Confirm Booking</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── AI RECOMMENDATION PAGE ───────────────────────────────────────────────────
function AIMenuPage() {
  const [prefs, setPrefs] = useState({ eventType: "", guests: "", preference: "veg", budget: "" });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const generateMenu = async () => {
    if (!prefs.eventType || !prefs.guests || !prefs.budget) return;
    setLoading(true);
    setResult(null);
    try {
      const prompt = `You are an expert catering consultant for Thanuja Catering in Visakhapatnam, India.
      
A customer is planning a ${prefs.eventType} for ${prefs.guests} guests with a budget of ₹${prefs.budget} and prefers ${prefs.preference} food.

Generate a detailed catering menu recommendation in JSON format with this exact structure:
{
  "packageName": "Name for this package",
  "perHeadCost": number,
  "totalEstimate": number,
  "menuItems": {
    "starters": ["item1", "item2", "item3"],
    "mainCourse": ["item1", "item2", "item3", "item4"],
    "rice": ["item1", "item2"],
    "breads": ["item1", "item2"],
    "desserts": ["item1", "item2", "item3"],
    "beverages": ["item1", "item2"]
  },
  "highlights": ["highlight1", "highlight2", "highlight3"],
  "tip": "one practical tip for this event"
}

Return ONLY valid JSON, no markdown, no explanation.`;

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ role: "user", content: prompt }],
        }),
      });
      const data = await response.json();
      const text = data.content.map(i => i.text || "").join("");
      const clean = text.replace(/```json|```/g, "").trim();
      setResult(JSON.parse(clean));
    } catch (e) {
      setResult({ error: true });
    }
    setLoading(false);
  };

  return (
    <div style={{ paddingTop: 90, minHeight: "100vh", background: "var(--dark2)" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "80px 5%" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div className="section-label">Powered by AI</div>
          <h1 className="section-title">AI Menu <span className="gold-text">Recommender</span></h1>
          <p style={{ color: "var(--text-muted)", marginTop: 12, fontFamily: "var(--font-accent)", fontStyle: "italic" }}>
            Tell us about your event and our AI will craft the perfect menu
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "400px 1fr", gap: 40, alignItems: "start" }}>
          {/* Input Form */}
          <div className="glass" style={{ padding: 32, borderRadius: 4 }}>
            <h3 style={{ fontFamily: "var(--font-display)", color: "var(--cream)", marginBottom: 24 }}>Your Preferences</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <div>
                <label>Event Type</label>
                <select value={prefs.eventType} onChange={e => setPrefs({...prefs, eventType: e.target.value})}>
                  <option value="">Select event type</option>
                  <option>Wedding</option><option>Birthday Party</option>
                  <option>Corporate Event</option><option>Housewarming</option>
                  <option>Outdoor Party</option><option>Festival Celebration</option>
                </select>
              </div>
              <div>
                <label>Number of Guests</label>
                <input type="number" value={prefs.guests} onChange={e => setPrefs({...prefs, guests: e.target.value})} placeholder="e.g. 100" />
              </div>
              <div>
                <label>Food Preference</label>
                <select value={prefs.preference} onChange={e => setPrefs({...prefs, preference: e.target.value})}>
                  <option value="veg">Pure Vegetarian</option>
                  <option value="non-veg">Non-Vegetarian</option>
                  <option value="both veg and non-veg">Both Veg & Non-Veg</option>
                </select>
              </div>
              <div>
                <label>Total Budget (₹)</label>
                <input type="number" value={prefs.budget} onChange={e => setPrefs({...prefs, budget: e.target.value})} placeholder="e.g. 50000" />
              </div>
              <button onClick={generateMenu} disabled={loading} className="btn-gold" style={{ padding: 14, fontSize: "0.9rem" }}>
                {loading ? "🤖 Generating…" : "✨ Generate AI Menu"}
              </button>
            </div>
          </div>

          {/* Results */}
          <div>
            {!result && !loading && (
              <div className="glass" style={{ padding: 60, borderRadius: 4, textAlign: "center" }}>
                <div style={{ fontSize: 64, marginBottom: 20 }}>🤖</div>
                <p style={{ color: "var(--text-muted)", fontFamily: "var(--font-accent)", fontStyle: "italic", fontSize: "1.1rem" }}>
                  Fill in your event details and let our AI create the perfect menu for you
                </p>
              </div>
            )}
            {loading && (
              <div className="glass" style={{ padding: 60, borderRadius: 4, textAlign: "center" }}>
                <div style={{ fontSize: 52, animation: "spin 2s linear infinite", display: "inline-block" }}>⚙️</div>
                <p style={{ color: "var(--gold)", marginTop: 20 }}>Our AI chef is crafting your menu…</p>
              </div>
            )}
            {result && !result.error && (
              <div className="glass" style={{ padding: 32, borderRadius: 4, animation: "fadeUp 0.5s ease" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
                  <div>
                    <h2 style={{ fontFamily: "var(--font-display)", color: "var(--cream)", fontSize: "1.6rem" }}>{result.packageName}</h2>
                    <p style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>AI-curated for {prefs.eventType} · {prefs.guests} guests</p>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontFamily: "var(--font-display)", fontSize: "2rem", color: "var(--gold)", fontWeight: 700 }}>₹{result.totalEstimate?.toLocaleString()}</div>
                    <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>₹{result.perHeadCost}/head</div>
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 24 }}>
                  {Object.entries(result.menuItems || {}).map(([cat, items]) => (
                    <div key={cat}>
                      <h4 style={{ color: "var(--gold)", fontSize: "0.78rem", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 8 }}>
                        {cat.replace(/([A-Z])/g, " $1").trim()}
                      </h4>
                      {items.map(item => (
                        <div key={item} style={{ color: "var(--text)", fontSize: "0.88rem", padding: "3px 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                          • {item}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>

                {result.highlights && (
                  <div style={{ borderTop: "1px solid rgba(212,175,55,0.2)", paddingTop: 20, marginBottom: 16 }}>
                    <h4 style={{ color: "var(--gold)", fontSize: "0.78rem", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12 }}>Package Highlights</h4>
                    {result.highlights.map((h, i) => (
                      <div key={i} style={{ display: "flex", gap: 10, color: "var(--text)", fontSize: "0.88rem", marginBottom: 6 }}>
                        <span style={{ color: "var(--gold)" }}>✦</span> {h}
                      </div>
                    ))}
                  </div>
                )}

                {result.tip && (
                  <div style={{ background: "rgba(212,175,55,0.08)", border: "1px solid rgba(212,175,55,0.2)", borderRadius: 2, padding: 16, marginBottom: 20 }}>
                    <span style={{ color: "var(--gold)", fontWeight: 600, fontSize: "0.82rem" }}>💡 Pro Tip: </span>
                    <span style={{ color: "var(--text-muted)", fontSize: "0.88rem" }}>{result.tip}</span>
                  </div>
                )}

                <a href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(`Hello Thanuja Catering! I used your AI Menu Recommender and I'm interested in the "${result.packageName}" package for my ${prefs.eventType} with ${prefs.guests} guests. Can we discuss?`)}`} target="_blank" rel="noopener noreferrer" className="btn-gold" style={{ display: "inline-flex", alignItems: "center", gap: 8, textDecoration: "none" }}>
                  📲 Enquire on WhatsApp
                </a>
              </div>
            )}
            {result?.error && (
              <div className="glass" style={{ padding: 40, borderRadius: 4, textAlign: "center" }}>
                <p style={{ color: "var(--red-light)" }}>Something went wrong. Please try again.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── GALLERY PAGE ─────────────────────────────────────────────────────────────
function GalleryPage() {
  return (
    <div style={{ paddingTop: 90, minHeight: "100vh", background: "var(--dark2)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 5%" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div className="section-label">Our Work</div>
          <h1 className="section-title">Photo <span className="gold-text">Gallery</span></h1>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
          {GALLERY_ITEMS.map((g, i) => (
            <div key={i} className="glass" style={{
              aspectRatio: i % 5 === 0 ? "16/9" : "4/3",
              borderRadius: 4, display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center", gap: 12,
              cursor: "pointer", transition: "all 0.35s ease",
              background: `radial-gradient(circle at ${30 + i * 8}% ${40 + i * 6}%, rgba(212,175,55,0.08), rgba(192,57,43,0.05), transparent)`,
              gridColumn: i % 5 === 0 ? "span 2" : undefined,
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.02)"; e.currentTarget.style.borderColor = "rgba(212,175,55,0.4)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.borderColor = "var(--glass-border)"; }}
            >
              <div style={{ fontSize: i % 5 === 0 ? 72 : 56 }}>{g.emoji}</div>
              <div style={{ fontFamily: "var(--font-body)", fontSize: "0.85rem", color: "var(--text-muted)", letterSpacing: "0.08em" }}>{g.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── CONTACT PAGE ─────────────────────────────────────────────────────────────
function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = () => {
    if (!form.name || !form.message) return;
    setSent(true);
    setForm({ name: "", phone: "", email: "", message: "" });
  };

  return (
    <div style={{ paddingTop: 90, minHeight: "100vh", background: "var(--dark2)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "80px 5%" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div className="section-label">Get In Touch</div>
          <h1 className="section-title">Contact <span className="gold-text">Us</span></h1>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 50 }}>
          {/* Info */}
          <div>
            <div style={{ display: "flex", flexDirection: "column", gap: 24, marginBottom: 40 }}>
              {[
                ["📞", "Phone", BUSINESS.phone, `tel:${BUSINESS.phone}`],
                ["✉️", "Email", BUSINESS.email, `mailto:${BUSINESS.email}`],
                ["📍", "Address", BUSINESS.address, null],
              ].map(([icon, label, value, href]) => (
                <div key={label} className="glass" style={{ padding: 24, borderRadius: 4, display: "flex", gap: 16 }}>
                  <div style={{ fontSize: 32 }}>{icon}</div>
                  <div>
                    <div style={{ fontSize: "0.75rem", letterSpacing: "0.15em", color: "var(--text-muted)", textTransform: "uppercase", marginBottom: 4 }}>{label}</div>
                    {href ? (
                      <a href={href} style={{ color: "var(--cream)", textDecoration: "none", fontSize: "0.95rem" }}>{value}</a>
                    ) : (
                      <div style={{ color: "var(--cream)", fontSize: "0.95rem", lineHeight: 1.6 }}>{value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Map placeholder */}
            <div className="glass" style={{
              height: 220, borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center",
              flexDirection: "column", gap: 12,
              background: "radial-gradient(circle, rgba(212,175,55,0.06), transparent)",
            }}>
              <div style={{ fontSize: 52 }}>🗺️</div>
              <div style={{ color: "var(--text-muted)", fontSize: "0.85rem", textAlign: "center", padding: "0 20px" }}>
                Kalinga Nagar, Madhavadhara<br />Visakhapatnam – 530007, India
              </div>
              <a href="https://maps.google.com/?q=Kalinga+Nagar+Madhavadhara+Visakhapatnam" target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ fontSize: "0.75rem", padding: "8px 16px" }}>
                Open in Maps
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="glass" style={{ padding: 36, borderRadius: 4 }}>
            <h3 style={{ fontFamily: "var(--font-display)", color: "var(--cream)", marginBottom: 24 }}>Send a Message</h3>
            {sent ? (
              <div style={{ textAlign: "center", padding: 40 }}>
                <div style={{ fontSize: 52, marginBottom: 16 }}>✅</div>
                <p style={{ color: "var(--gold)", fontFamily: "var(--font-display)", fontSize: "1.3rem" }}>Message Sent!</p>
                <p style={{ color: "var(--text-muted)", marginTop: 8 }}>We'll get back to you soon.</p>
                <button onClick={() => setSent(false)} className="btn-outline" style={{ marginTop: 20 }}>Send Another</button>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div><label>Name</label><input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Your name" /></div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <div><label>Phone</label><input value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} placeholder="Mobile" /></div>
                  <div><label>Email</label><input value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="Email" /></div>
                </div>
                <div><label>Message</label><textarea rows={5} value={form.message} onChange={e => setForm({...form, message: e.target.value})} placeholder="How can we help you?" style={{ resize: "vertical" }} /></div>
                <button onClick={handleSubmit} className="btn-gold" style={{ padding: 14 }}>Send Message →</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── ADMIN PAGE ───────────────────────────────────────────────────────────────
function AdminPage() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [loginForm, setLoginForm] = useState({ user: "", pass: "" });
  const [activeTab, setActiveTab] = useState("dashboard");
  const [orders, setOrders] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loginError, setLoginError] = useState("");

  useEffect(() => {
    if (loggedIn) {
      setOrders(JSON.parse(localStorage.getItem("tc_orders") || "[]"));
      setBookings(JSON.parse(localStorage.getItem("tc_bookings") || "[]"));
    }
  }, [loggedIn]);

  const handleLogin = () => {
    if (loginForm.user === "admin" && loginForm.pass === "thanuja2024") {
      setLoggedIn(true); setLoginError("");
    } else {
      setLoginError("Invalid credentials. (admin / thanuja2024)");
    }
  };

  if (!loggedIn) return (
    <div style={{ paddingTop: 90, minHeight: "100vh", background: "var(--dark2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div className="glass" style={{ padding: 50, borderRadius: 4, width: "100%", maxWidth: 400 }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🔐</div>
          <h2 style={{ fontFamily: "var(--font-display)", color: "var(--cream)" }}>Admin Login</h2>
          <p style={{ color: "var(--text-muted)", fontSize: "0.82rem", marginTop: 6 }}>Thanuja Catering Dashboard</p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div><label>Username</label><input value={loginForm.user} onChange={e => setLoginForm({...loginForm, user: e.target.value})} placeholder="admin" /></div>
          <div><label>Password</label><input type="password" value={loginForm.pass} onChange={e => setLoginForm({...loginForm, pass: e.target.value})} placeholder="••••••••" onKeyDown={e => e.key === "Enter" && handleLogin()} /></div>
          {loginError && <p style={{ color: "var(--red-light)", fontSize: "0.82rem" }}>{loginError}</p>}
          <button onClick={handleLogin} className="btn-gold" style={{ padding: 14 }}>Login →</button>
        </div>
      </div>
    </div>
  );

  const totalRevenue = orders.reduce((s, o) => s + (o.total || 0), 0);
  const tabs = ["dashboard","orders","bookings","menu"];

  return (
    <div style={{ paddingTop: 90, minHeight: "100vh", background: "var(--dark2)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "60px 5%" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 40, flexWrap: "wrap", gap: 16 }}>
          <div>
            <div className="section-label">Admin Panel</div>
            <h1 className="section-title">Dashboard</h1>
          </div>
          <button onClick={() => setLoggedIn(false)} className="btn-outline" style={{ padding: "8px 18px", fontSize: "0.78rem" }}>Logout</button>
        </div>

        {/* Tab Nav */}
        <div style={{ display: "flex", gap: 8, marginBottom: 36, borderBottom: "1px solid rgba(212,175,55,0.15)", paddingBottom: 0 }}>
          {tabs.map(t => (
            <button key={t} onClick={() => setActiveTab(t)} style={{
              background: "none", border: "none", cursor: "pointer",
              fontFamily: "var(--font-body)", fontSize: "0.85rem", letterSpacing: "0.06em",
              color: activeTab === t ? "var(--gold)" : "var(--text-muted)",
              textTransform: "capitalize", padding: "10px 20px",
              borderBottom: activeTab === t ? "2px solid var(--gold)" : "2px solid transparent",
              transition: "all 0.2s", fontWeight: activeTab === t ? 600 : 400,
            }}>{t}</button>
          ))}
        </div>

        {activeTab === "dashboard" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 20, marginBottom: 40 }}>
              {[
                ["📦", "Total Orders", orders.length, "var(--gold)"],
                ["📅", "Total Bookings", bookings.length, "#4CAF50"],
                ["💰", "Total Revenue", `₹${totalRevenue.toLocaleString()}`, "var(--red-light)"],
                ["🍽️", "Menu Items", Object.values(MENU_ITEMS).flat().length, "var(--gold-light)"],
              ].map(([icon, label, value, color]) => (
                <div key={label} className="glass" style={{ padding: 28, borderRadius: 4, textAlign: "center" }}>
                  <div style={{ fontSize: 36, marginBottom: 8 }}>{icon}</div>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: "2rem", color, fontWeight: 700 }}>{value}</div>
                  <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em" }}>{label}</div>
                </div>
              ))}
            </div>
            <div className="glass" style={{ padding: 28, borderRadius: 4 }}>
              <h3 style={{ fontFamily: "var(--font-display)", color: "var(--cream)", marginBottom: 16 }}>Quick Overview</h3>
              <p style={{ color: "var(--text-muted)", lineHeight: 1.8 }}>
                Welcome back, Admin! You have <strong style={{color:"var(--gold)"}}>{orders.length}</strong> food orders and <strong style={{color:"var(--gold)"}}>{bookings.length}</strong> catering bookings in your system.
                {totalRevenue > 0 && ` Total revenue tracked: ₹${totalRevenue.toLocaleString()}.`}
              </p>
            </div>
          </div>
        )}

        {activeTab === "orders" && (
          <div>
            <h3 style={{ fontFamily: "var(--font-display)", color: "var(--cream)", marginBottom: 24 }}>Food Orders ({orders.length})</h3>
            {orders.length === 0 ? (
              <div className="glass" style={{ padding: 60, borderRadius: 4, textAlign: "center" }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>📦</div>
                <p style={{ color: "var(--text-muted)" }}>No orders yet</p>
              </div>
            ) : orders.map((o, i) => (
              <div key={i} className="glass" style={{ padding: 24, borderRadius: 4, marginBottom: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
                  <div>
                    <div style={{ fontWeight: 600, color: "var(--cream)" }}>{o.name}</div>
                    <div style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>📞 {o.phone} · {o.address?.substring(0,40)}…</div>
                    <div style={{ color: "var(--text-muted)", fontSize: "0.8rem", marginTop: 4 }}>{new Date(o.timestamp).toLocaleString()}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontFamily: "var(--font-display)", color: "var(--gold)", fontSize: "1.4rem", fontWeight: 700 }}>₹{o.total?.toLocaleString()}</div>
                    <div style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>{o.items?.length} item(s)</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "bookings" && (
          <div>
            <h3 style={{ fontFamily: "var(--font-display)", color: "var(--cream)", marginBottom: 24 }}>Catering Bookings ({bookings.length})</h3>
            {bookings.length === 0 ? (
              <div className="glass" style={{ padding: 60, borderRadius: 4, textAlign: "center" }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>📅</div>
                <p style={{ color: "var(--text-muted)" }}>No bookings yet</p>
              </div>
            ) : bookings.map((b, i) => (
              <div key={i} className="glass" style={{ padding: 24, borderRadius: 4, marginBottom: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
                  <div>
                    <div style={{ fontWeight: 600, color: "var(--cream)" }}>{b.name} · {b.eventType}</div>
                    <div style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>📅 {b.date} · 👥 {b.guests} guests · 🍽️ {b.menu}</div>
                    <div style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>📞 {b.phone} · ✉️ {b.email}</div>
                    {b.message && <div style={{ color: "var(--text-muted)", fontSize: "0.82rem", marginTop: 4, fontStyle: "italic" }}>"{b.message}"</div>}
                  </div>
                  <div style={{ background: "rgba(76,175,80,0.15)", border: "1px solid rgba(76,175,80,0.3)", borderRadius: 2, padding: "6px 14px", height: "fit-content" }}>
                    <span style={{ color: "#4CAF50", fontSize: "0.8rem", fontWeight: 600 }}>Pending</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "menu" && (
          <div>
            <h3 style={{ fontFamily: "var(--font-display)", color: "var(--cream)", marginBottom: 24 }}>Menu Items ({Object.values(MENU_ITEMS).flat().length})</h3>
            {Object.entries(MENU_ITEMS).map(([cat, items]) => (
              <div key={cat} style={{ marginBottom: 32 }}>
                <h4 style={{ color: "var(--gold)", textTransform: "capitalize", letterSpacing: "0.1em", fontSize: "0.85rem", marginBottom: 12 }}>
                  {cat.toUpperCase()}
                </h4>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 12 }}>
                  {items.map(item => (
                    <div key={item.id} className="glass" style={{ padding: "14px 18px", borderRadius: 4, display: "flex", alignItems: "center", gap: 12 }}>
                      <div style={{ fontSize: 28 }}>{item.emoji}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 600, color: "var(--cream)", fontSize: "0.88rem" }}>{item.name}</div>
                        <div style={{ color: "var(--gold)", fontSize: "0.82rem" }}>₹{item.price}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer({ setPage }) {
  return (
    <footer style={{ background: "var(--dark)", borderTop: "1px solid rgba(212,175,55,0.12)", padding: "60px 5% 24px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 48, marginBottom: 48 }}>
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <span style={{ fontSize: 32 }}>🍽️</span>
              <div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem", color: "var(--cream)" }}>Thanuja Catering</div>
                <div style={{ fontSize: "0.65rem", letterSpacing: "0.2em", color: "var(--gold)", textTransform: "uppercase" }}>Authentic Flavours</div>
              </div>
            </div>
            <p style={{ color: "var(--text-muted)", fontSize: "0.88rem", lineHeight: 1.8, marginBottom: 20 }}>
              Professional catering services for all occasions. Serving Visakhapatnam with authentic South Indian flavours since 2013.
            </p>
            <div style={{ display: "flex", gap: 12 }}>
              {["📘","📸","📱","🐦"].map((icon, i) => (
                <div key={i} style={{ width: 36, height: 36, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(212,175,55,0.2)", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: 16 }}>{icon}</div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ color: "var(--cream)", fontFamily: "var(--font-body)", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", fontSize: "0.8rem", marginBottom: 20 }}>Quick Links</h4>
            {[["home","Home"],["about","About Us"],["services","Services"],["menu","Order Food"],["booking","Book Event"],["gallery","Gallery"],["contact","Contact"]].map(([page, label]) => (
              <div key={page} onClick={() => setPage(page)} style={{ color: "var(--text-muted)", fontSize: "0.88rem", marginBottom: 10, cursor: "pointer", transition: "color 0.2s" }}
              onMouseEnter={e => e.target.style.color = "var(--gold)"}
              onMouseLeave={e => e.target.style.color = "var(--text-muted)"}
              >{label}</div>
            ))}
          </div>

          {/* Services */}
          <div>
            <h4 style={{ color: "var(--cream)", fontFamily: "var(--font-body)", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", fontSize: "0.8rem", marginBottom: 20 }}>Services</h4>
            {SERVICES.map(s => (
              <div key={s.title} style={{ color: "var(--text-muted)", fontSize: "0.88rem", marginBottom: 10 }}>{s.icon} {s.title}</div>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ color: "var(--cream)", fontFamily: "var(--font-body)", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", fontSize: "0.8rem", marginBottom: 20 }}>Contact</h4>
            <div style={{ color: "var(--text-muted)", fontSize: "0.88rem", lineHeight: 1.8 }}>
              <div style={{ marginBottom: 10 }}>📞 <a href={`tel:${BUSINESS.phone}`} style={{ color: "var(--text-muted)", textDecoration: "none" }}>{BUSINESS.phone}</a></div>
              <div style={{ marginBottom: 10 }}>✉️ <a href={`mailto:${BUSINESS.email}`} style={{ color: "var(--text-muted)", textDecoration: "none" }}>{BUSINESS.email}</a></div>
              <div>📍 {BUSINESS.address}</div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: "1px solid rgba(212,175,55,0.1)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <div style={{ color: "var(--text-muted)", fontSize: "0.82rem" }}>
            © {new Date().getFullYear()} Thanuja Catering. All Rights Reserved. | Owner: {BUSINESS.owner}
          </div>
          <div style={{ color: "var(--text-muted)", fontSize: "0.78rem" }}>
            Crafted with ❤️ in Visakhapatnam
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── WHATSAPP BUTTON ──────────────────────────────────────────────────────────
function WhatsAppButton() {
  const msg = encodeURIComponent("Hello Thanuja Catering, I want to order food or book catering services.");
  return (
    <a href={`https://wa.me/${BUSINESS.whatsapp}?text=${msg}`} target="_blank" rel="noopener noreferrer" style={{
      position: "fixed", bottom: 28, right: 28, zIndex: 999,
      width: 58, height: 58, borderRadius: "50%",
      background: "linear-gradient(135deg, #25D366, #128C7E)",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: 28, textDecoration: "none",
      boxShadow: "0 4px 20px rgba(37,211,102,0.4)",
      animation: "pulse-gold 2.5s infinite",
      transition: "transform 0.3s",
    }}
    onMouseEnter={e => e.currentTarget.style.transform = "scale(1.1)"}
    onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
    title="Chat on WhatsApp">
      💬
    </a>
  );
}

// ─── APP ROOT ─────────────────────────────────────────────────────────────────
export default function App() {
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState("home");
  const [cart, setCart] = useState([]);

  const setPageAndScroll = (p) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderPage = () => {
    switch(page) {
      case "home": return <HomePage setPage={setPageAndScroll} />;
      case "about": return <AboutPage />;
      case "services": return <ServicesPage setPage={setPageAndScroll} />;
      case "menu": return <MenuPage cart={cart} setCart={setCart} />;
      case "cart": return <CartPage cart={cart} setCart={setCart} setPage={setPageAndScroll} />;
      case "booking": return <BookingPage />;
      case "ai": return <AIMenuPage />;
      case "gallery": return <GalleryPage />;
      case "contact": return <ContactPage />;
      case "admin": return <AdminPage />;
      default: return <HomePage setPage={setPageAndScroll} />;
    }
  };

  return (
    <>
      <style>{globalStyles}</style>
      {loading && <LoadingScreen onDone={() => setLoading(false)} />}
      <div style={{ opacity: loading ? 0 : 1, transition: "opacity 0.5s ease" }}>
        <Navbar activePage={page} setPage={setPageAndScroll} cartCount={cart.reduce((s, c) => s + c.qty, 0)} />
        <main>
          {renderPage()}
        </main>
        {page !== "admin" && <Footer setPage={setPageAndScroll} />}
        <WhatsAppButton />
      </div>
    </>
  );
}
