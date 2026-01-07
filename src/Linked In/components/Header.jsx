import React from "react";

export const Header = () => {
  return (
    <header className="bg-white border-bottom shadow-sm sticky-top">
      <div className="container">
        <div className="d-flex align-items-center justify-content-between py-2">
          <div className="d-flex align-items-center">
            <span className="fw-bold fs-5 text-dark d-none d-md-block">
              Aarohan Shakya
            </span>
          </div>
          <div className="d-flex gap-2">
            <button className="btn btn-outline-primary btn-sm px-3">
              Open to
            </button>
            <button className="btn btn-primary btn-sm px-3">Add section</button>
            <button className="btn btn-outline-primary btn-sm px-3">
              More
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
