import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div style={{ fontFamily: "'Crimson Pro', Georgia, serif", background: "#0a0a0f", color: "#e8e0d0", minHeight: "100vh" }}>
      
      {/* Hero */}
      <section style={{ position: "relative", minHeight: "85vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "5rem 2rem 4rem", overflow: "hidden" }}>
        
        {/* Film şeridi - üst */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "18px", background: "repeating-linear-gradient(90deg, #1a1a1a 0px, #1a1a1a 20px, #b8902a 20px, #b8902a 36px, #1a1a1a 36px, #1a1a1a 56px)", opacity: 0.5 }} />
        
        <p style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.35em", fontSize: "13px", color: "#b8902a", marginBottom: "1.2rem" }}>
          — Sinema Arşivi —
        </p>

        <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(56px, 10vw, 96px)", letterSpacing: "0.04em", lineHeight: 0.95, color: "#f0e8d8", marginBottom: "1.4rem" }}>
          Full Film<br />
          <span style={{ color: "#b8902a" }}>İzle</span>
        </h1>

        <p style={{ fontSize: "19px", fontWeight: 300, fontStyle: "italic", color: "#a09080", maxWidth: "480px", lineHeight: 1.6, marginBottom: "2.5rem" }}>
          Klasiklerden günümüze, tarihin en iyi filmlerini keşfedin.
        </p>

        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", justifyContent: "center" }}>
          <Link to="/movies" style={{ background: "#b8902a", color: "#0a0a0f", padding: "13px 36px", fontFamily: "'Bebas Neue', sans-serif", fontSize: "17px", letterSpacing: "0.15em", textDecoration: "none", display: "inline-block" }}>
            Tüm Filmler
          </Link>
          <Link to="/watchlist" style={{ background: "transparent", color: "#e8e0d0", border: "1px solid rgba(232,224,208,0.35)", padding: "13px 36px", fontFamily: "'Bebas Neue', sans-serif", fontSize: "17px", letterSpacing: "0.15em", textDecoration: "none", display: "inline-block" }}>
            Watchlist
          </Link>
        </div>

        {/* Film şeridi - alt */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "18px", background: "repeating-linear-gradient(90deg, #1a1a1a 0px, #1a1a1a 20px, #b8902a 20px, #b8902a 36px, #1a1a1a 36px, #1a1a1a 56px)", opacity: 0.5 }} />
      </section>

      {/* Dönem Ayırıcı */}
      <div style={{ display: "flex", alignItems: "center", gap: "16px", padding: "3rem 2rem 1.5rem", maxWidth: "700px", margin: "0 auto" }}>
        <div style={{ flex: 1, height: "1px", background: "rgba(184,144,42,0.25)" }} />
        <span style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.25em", fontSize: "12px", color: "#b8902a", whiteSpace: "nowrap" }}>
          Döneme Göre Keşfet
        </span>
        <div style={{ flex: 1, height: "1px", background: "rgba(184,144,42,0.25)" }} />
      </div>

      {/* Era Kartları */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "1px", background: "rgba(184,144,42,0.15)", maxWidth: "800px", margin: "0 auto 4rem" }}>
        {[
          { range: "1950-2000", label: "Altın Çağ & Yeni Hollywood", desc: "Sinema tarihinin en dönüştürücü yarı yüzyılından şaheserler." },
          { range: "2000-2023", label: "Dijital Çağ & Bağımsız Film", desc: "Modern sinema dilini şekillendiren yapımlar ve yönetmenler." },
        ].map(({ range, label, desc }) => (
          <Link key={range} to={`/year/${range}`} style={{ background: "#111118", padding: "2.5rem 2rem", textDecoration: "none", display: "block", transition: "background 0.2s" }}
            onMouseEnter={e => e.currentTarget.style.background = "#18181f"}
            onMouseLeave={e => e.currentTarget.style.background = "#111118"}>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "46px", color: "#b8902a", lineHeight: 1, marginBottom: "6px" }}>{range}</div>
            <div style={{ fontSize: "13px", fontStyle: "italic", color: "#6a6060", marginBottom: "1rem" }}>{label}</div>
            <div style={{ fontSize: "15px", color: "#a09080", lineHeight: 1.6, fontWeight: 300 }}>{desc}</div>
            <div style={{ marginTop: "1.2rem", fontSize: "22px", color: "#b8902a" }}>→</div>
          </Link>
        ))}
      </div>

  
    </div>
  );
};

export default Home;