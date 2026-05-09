const Loader = () => {
  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ height: "80vh" }}
    >
      <div className="text-center">
        <div
          className="spinner-border text-danger"
          style={{ width: "4rem", height: "4rem" }}
          role="status"
        ></div>

        <h4 className="text-danger mt-3 fw-bold">
          Loading Movies...
        </h4>
      </div>
    </div>
  );
};

export default Loader;