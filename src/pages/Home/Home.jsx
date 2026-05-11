import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div
      className="bg-dark text-light"
      style={{
        fontFamily: "'Crimson Pro', Georgia, serif",
        minHeight: "100vh",
        background: "#0a0a0f",
      }}
    >
      {/* HERO */}
      <section
        className="position-relative d-flex flex-column justify-content-center align-items-center text-center overflow-hidden"
        style={{ minHeight: "90vh", padding: "5rem 1rem" }}
      >
        {/* üst film şeridi */}
        <div
          className="position-absolute top-0 start-0 w-100"
          style={{
            height: "18px",
            background:
              "repeating-linear-gradient(90deg, #1a1a1a 0px, #1a1a1a 20px, #b8902a 20px, #b8902a 36px, #1a1a1a 36px, #1a1a1a 56px)",
            opacity: 0.5,
          }}
        />

        <div className="container">
          <p
            className="mb-3 text-uppercase"
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              letterSpacing: "0.35em",
              fontSize: "13px",
              color: "#b8902a",
            }}
          >
            — Sinema Arşivi —
          </p>

          <h1
            className="fw-bold mb-4"
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(60px, 10vw, 110px)",
              letterSpacing: "0.04em",
              lineHeight: 0.95,
              color: "#f0e8d8",
            }}
          >
            Full Film <br />
            <span style={{ color: "#b8902a" }}>İzle</span>
          </h1>

          <p
            className="mx-auto mb-5"
            style={{
              maxWidth: "600px",
              fontSize: "20px",
              color: "#b8b0a0",
              lineHeight: 1.8,
              fontStyle: "italic",
            }}
          >
            Klasiklerden günümüze, tarihin en iyi filmlerini keşfedin.
          </p>

          <div className="d-flex flex-wrap justify-content-center gap-3">
            <Link
              to="/movies"
              className="btn px-4 py-3"
              style={{
                background: "#b8902a",
                color: "#0a0a0f",
                borderRadius: "0",
                fontFamily: "'Bebas Neue', sans-serif",
                letterSpacing: "0.12em",
                fontSize: "18px",
              }}
            >
              Tüm Filmler
            </Link>

            <Link
              to="/watchlist"
              className="btn btn-outline-light px-4 py-3"
              style={{
                borderRadius: "0",
                fontFamily: "'Bebas Neue', sans-serif",
                letterSpacing: "0.12em",
                fontSize: "18px",
              }}
            >
              Watchlist
            </Link>
          </div>
        </div>

        {/* alt film şeridi */}
        <div
          className="position-absolute bottom-0 start-0 w-100"
          style={{
            height: "18px",
            background:
              "repeating-linear-gradient(90deg, #1a1a1a 0px, #1a1a1a 20px, #b8902a 20px, #b8902a 36px, #1a1a1a 36px, #1a1a1a 56px)",
            opacity: 0.5,
          }}
        />
      </section>

      {/* Başlık */}
      <div className="container py-5">
        <div className="d-flex align-items-center gap-3 mb-5">
          <div
            className="flex-grow-1"
            style={{
              height: "1px",
              background: "rgba(184,144,42,0.25)",
            }}
          />

          <span
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              letterSpacing: "0.25em",
              fontSize: "14px",
              color: "#b8902a",
              whiteSpace: "nowrap",
            }}
          >
            DÖNEME GÖRE KEŞFET
          </span>

          <div
            className="flex-grow-1"
            style={{
              height: "1px",
              background: "rgba(184,144,42,0.25)",
            }}
          />
        </div>

        {/* ERA CARDS */}
        <div className="row g-4 justify-content-center">
          {[
            {
              range: "1950-2000",
              label: "Altın Çağ & Yeni Hollywood",
              desc: "Sinema tarihinin en dönüştürücü yarı yüzyılından şaheserler.",
            },
            {
              range: "2000-2023",
              label: "Dijital Çağ & Bağımsız Film",
              desc: "Modern sinema dilini şekillendiren yapımlar ve yönetmenler.",
            },
          ].map(({ range, label, desc }) => (
            <div className="col-md-6" key={range}>
              <Link
                to={`/year/${range}`}
                className="text-decoration-none"
              >
                <div
                  className="h-100 p-4 border"
                  style={{
                    background: "#111118",
                    borderColor: "rgba(184,144,42,0.2)",
                    transition: "0.3s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "#18181f";
                    e.currentTarget.style.transform = "translateY(-4px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "#111118";
                    e.currentTarget.style.transform = "translateY(0px)";
                  }}
                >
                  <h2
                    style={{
                      fontFamily: "'Bebas Neue', sans-serif",
                      fontSize: "52px",
                      color: "#b8902a",
                      lineHeight: 1,
                    }}
                  >
                    {range}
                  </h2>

                  <p
                    className="mb-3"
                    style={{
                      color: "#8b7f7f",
                      fontStyle: "italic",
                    }}
                  >
                    {label}
                  </p>

                  <p
                    style={{
                      color: "#b8b0a0",
                      lineHeight: 1.7,
                      fontSize: "15px",
                    }}
                  >
                    {desc}
                  </p>

                  <div
                    className="mt-4"
                    style={{
                      fontSize: "24px",
                      color: "#b8902a",
                    }}
                  >
                    →
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;