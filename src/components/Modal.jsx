const Modal = ({ movie, onClose }) => {
  if (!movie) return null;

  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center p-3"
      style={{
        background: "rgba(0,0,0,0.82)",
        backdropFilter: "blur(6px)",
        zIndex: 9999,
      }}
    >
      <div
        className="position-relative overflow-hidden"
        style={{
          width: "100%",
          maxWidth: "900px",
          background: "#111118",
          border: "1px solid rgba(184,144,42,0.18)",
          color: "#f0e8d8",
          boxShadow: "0 0 40px rgba(0,0,0,0.6)",
          fontFamily: "'Crimson Pro', serif",
        }}
      >
        <div className="row g-0">
          {/* POSTER */}
          <div className="col-md-5 position-relative">
            <img
              src={
                movie.Poster !== "N/A"
                  ? movie.Poster
                  : "https://via.placeholder.com/400x600"
              }
              alt={movie.Title}
              className="w-100 h-100"
              style={{
                objectFit: "cover",
                minHeight: "500px",
              }}
            />

            {/* overlay */}
            <div
              className="position-absolute top-0 start-0 w-100 h-100"
              style={{
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.85), rgba(0,0,0,0.1))",
              }}
            />
          </div>

          {/* CONTENT */}
          <div className="col-md-7 position-relative">
            {/* close */}
            <button
              onClick={onClose}
              className="btn position-absolute top-0 end-0 m-3 shadow-none"
              style={{
                background: "transparent",
                color: "#f0e8d8",
                border: "1px solid rgba(184,144,42,0.25)",
                borderRadius: "0",
                width: "42px",
                height: "42px",
              }}
            >
              ✕
            </button>

            <div className="p-4 p-lg-5 d-flex flex-column h-100">
              <p
                style={{
                  color: "#b8902a",
                  fontSize: "13px",
                  letterSpacing: "0.25em",
                  fontFamily: "'Bebas Neue', sans-serif",
                  marginBottom: "1rem",
                }}
              >
                — QUICK VIEW —
              </p>

              <h2
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "clamp(40px, 6vw, 70px)",
                  lineHeight: 0.95,
                  letterSpacing: "0.04em",
                  marginBottom: "1.5rem",
                }}
              >
                {movie.Title}
              </h2>

              {/* badges */}
              <div className="d-flex flex-wrap gap-3 mb-4">
                <div
                  className="px-3 py-2"
                  style={{
                    background: "#0a0a0f",
                    border: "1px solid rgba(184,144,42,0.2)",
                    color: "#b8902a",
                    fontFamily: "'Bebas Neue', sans-serif",
                    letterSpacing: "0.08em",
                  }}
                >
                  🎬 {movie.Year}
                </div>

                {movie.Type && (
                  <div
                    className="px-3 py-2"
                    style={{
                      background: "#0a0a0f",
                      border: "1px solid rgba(184,144,42,0.2)",
                      color: "#b8902a",
                      fontFamily: "'Bebas Neue', sans-serif",
                      letterSpacing: "0.08em",
                    }}
                  >
                    {movie.Type.toUpperCase()}
                  </div>
                )}
              </div>

              <p
                style={{
                  color: "#a89f90",
                  lineHeight: 1.9,
                  fontSize: "17px",
                }}
              >
                Bu filmi detaylı görüntülemek için “Details” səhifəsinə keçid
                edə bilərsən.
              </p>

              {/* button */}
              <div className="mt-auto pt-4">
                <button
                  onClick={onClose}
                  className="btn w-100 py-3"
                  style={{
                    background: "#b8902a",
                    color: "#0a0a0f",
                    borderRadius: "0",
                    fontFamily: "'Bebas Neue', sans-serif",
                    letterSpacing: "0.1em",
                    fontSize: "18px",
                  }}
                >
                  CLOSE
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;