const Modal = ({ movie, onClose }) => {
  if (!movie) return null;

  return (
    <div className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-75 d-flex justify-content-center align-items-center">
      <div className="bg-white p-3 rounded" style={{ width: "350px" }}>
        <img
          src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300"}
          className="w-100 mb-3"
          style={{ height: "300px", objectFit: "cover" }}
        />

        <h5>{movie.Title}</h5>
        <p className="text-muted">{movie.Year}</p>

        <button className="btn btn-dark w-100" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
};

export default Modal;